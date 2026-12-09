/*
 * gercek_deadlock.c - GERÇEK thread'ler ve mutex'lerle deadlock demosu
 *
 * Simülatörden farklı olarak burada işletim sisteminin gerçek thread'leri
 * (POSIX pthreads) gerçek mutex'lerde kilitlenir.
 *
 * N thread ve N kilit vardır. Thread i önce Ki, sonra K(i+1 mod N) kilidini
 * alır (Yemek Yiyen Filozoflar). Hepsi ilk kilidini aldığında herkes bir
 * sonrakini bekler: döngüsel bekleme -> DEADLOCK.
 *
 * Bir GÖZETLEYİCİ (watchdog) thread, her 200 ms'de bir "kim hangi kilidi
 * tutuyor / kim hangi kilidi bekliyor" tablosundan wait-for graph kurar ve
 * döngü arar.
 *
 * Modlar:
 *   raw    : pthread_mutex_lock ile gerçekten kilitlenir. Gözetleyici
 *            deadlock'u tespit eder ve raporlar; bloklanmış bir
 *            pthread_mutex_lock güvenli şekilde iptal edilemediği için
 *            programı sonlandırır. (Tespit)
 *   cozum  : Kilitler, gözetleyicinin kesebilmesi için trylock döngüsüyle
 *            beklenir. Döngü bulununca bir KURBAN seçilir; kurban tuttuğu
 *            kilidi bırakır, geri çekilir ve baştan dener. (Tespit + Çözüm)
 *   sirali : Kilitler her zaman küçük numaradan büyüğe alınır. Döngüsel
 *            bekleme koşulu bozulduğu için deadlock hiç oluşmaz. (Önleme)
 *
 * Derleme:  gcc -std=c11 -Wall -pthread demo/gercek_deadlock.c -o bin/gercek_deadlock
 * Çalıştır: ./bin/gercek_deadlock cozum 5
 */
#define _POSIX_C_SOURCE 200809L

#include <pthread.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define MAX_T 16

typedef enum { MODE_RAW, MODE_RESOLVE, MODE_ORDERED } Mode;

static Mode mode = MODE_RESOLVE;
static int n_threads = 5;

static pthread_mutex_t locks[MAX_T];
static pthread_mutex_t meta = PTHREAD_MUTEX_INITIALIZER;  /* tablo kilidi  */
static pthread_mutex_t out_mx = PTHREAD_MUTEX_INITIALIZER; /* ekran kilidi */

/* Gözetleyicinin okuduğu tablo (meta kilidi ile korunur) */
static int owner[MAX_T];       /* owner[k] = Kk'yi tutan thread, yoksa -1 */
static int waiting_for[MAX_T]; /* waiting_for[t] = T'nin beklediği kilit  */
static int abort_flag[MAX_T];  /* gözetleyici "geri çekil" dedi mi        */
static int done_count = 0;
static int deadlocks_found = 0, victims_chosen = 0;

static struct timespec t0;

static long now_ms(void) {
    struct timespec t;
    clock_gettime(CLOCK_MONOTONIC, &t);
    return (t.tv_sec - t0.tv_sec) * 1000 + (t.tv_nsec - t0.tv_nsec) / 1000000;
}

static void sleep_ms(long ms) {
    struct timespec ts = {ms / 1000, (ms % 1000) * 1000000L};
    nanosleep(&ts, NULL);
}

static void say(const char *fmt, ...) {
    va_list ap;
    pthread_mutex_lock(&out_mx);
    printf("[%5ld ms] ", now_ms());
    va_start(ap, fmt);
    vprintf(fmt, ap);
    va_end(ap);
    printf("\n");
    fflush(stdout);
    pthread_mutex_unlock(&out_mx);
}

/* ---- Takip edilen kilit işlemleri ---- */

/* 0 = kilit alındı, -1 = gözetleyici geri çekilmemizi istedi */
static int tracked_lock(int t, int k) {
    pthread_mutex_lock(&meta);
    waiting_for[t] = k;
    pthread_mutex_unlock(&meta);

    if (mode == MODE_RAW) {
        pthread_mutex_lock(&locks[k]); /* gerçekten bloklanır */
    } else {
        for (;;) {
            if (pthread_mutex_trylock(&locks[k]) == 0) break;
            pthread_mutex_lock(&meta);
            int ab = abort_flag[t];
            if (ab) {
                waiting_for[t] = -1;
                abort_flag[t] = 0;
            }
            pthread_mutex_unlock(&meta);
            if (ab) return -1;
            sleep_ms(5);
        }
    }

    pthread_mutex_lock(&meta);
    waiting_for[t] = -1;
    owner[k] = t;
    pthread_mutex_unlock(&meta);
    return 0;
}

static void tracked_unlock(int t, int k) {
    (void)t;
    pthread_mutex_lock(&meta);
    owner[k] = -1;
    pthread_mutex_unlock(&meta);
    pthread_mutex_unlock(&locks[k]);
}

/* ---- İşçi thread ---- */

static void *worker(void *arg) {
    int t = (int)(long)arg;
    int a = t, b = (t + 1) % n_threads;

    if (mode == MODE_ORDERED && a > b) { /* önleme: hep küçükten büyüğe */
        int tmp = a;
        a = b;
        b = tmp;
    }

    for (int attempt = 1;; attempt++) {
        tracked_lock(t, a);
        say("T%d  K%d kilidini aldı", t, a);

        sleep_ms(100); /* herkesin ilk kilidini almasına fırsat ver */

        say("T%d  K%d kilidini bekliyor...", t, b);
        if (tracked_lock(t, b) < 0) {
            say("T%d  KURBAN: K%d kilidini bırakıp geri çekiliyor (deneme %d)", t,
                a, attempt);
            tracked_unlock(t, a);
            sleep_ms(150 + 50L * t); /* geri çekilme (backoff) */
            continue;
        }

        say("T%d  K%d + K%d ile kritik bölgede", t, a, b);
        sleep_ms(50);
        tracked_unlock(t, b);
        tracked_unlock(t, a);
        say("T%d  bitti", t);
        break;
    }

    pthread_mutex_lock(&meta);
    done_count++;
    pthread_mutex_unlock(&meta);
    return NULL;
}

/* ---- Gözetleyici (watchdog) thread ---- */

/* Her thread en fazla bir kilidi beklediği için wait-for graph'ta her
   düğümün en fazla bir çıkış kenarı vardır: T -> owner[waiting_for[T]].
   Bu yüzden zinciri izlemek döngü bulmak için yeterlidir. */
static int find_cycle(int cycle[MAX_T]) {
    for (int s = 0; s < n_threads; s++) {
        int x = s, len = 0;
        int seen[MAX_T] = {0};
        while (len <= n_threads) {
            if (waiting_for[x] < 0) break;
            int nx = owner[waiting_for[x]];
            if (nx < 0) break;
            seen[x] = 1;
            cycle[len++] = x;
            x = nx;
            if (x == s) return len; /* başlangıca döndük: döngü */
            if (seen[x]) break;     /* başka bir döngüye girdik */
        }
    }
    return 0;
}

static void *watchdog(void *arg) {
    (void)arg;
    for (;;) {
        sleep_ms(200);
        pthread_mutex_lock(&meta);
        if (done_count == n_threads) {
            pthread_mutex_unlock(&meta);
            break;
        }

        int pending = 0;
        for (int t = 0; t < n_threads; t++) pending |= abort_flag[t];

        int cycle[MAX_T];
        int len = pending ? 0 : find_cycle(cycle);
        if (len > 0) {
            char buf[256];
            int off = 0;
            for (int k = 0; k < len; k++)
                off += snprintf(buf + off, sizeof buf - (size_t)off, "T%d -K%d-> ",
                                cycle[k], waiting_for[cycle[k]]);
            snprintf(buf + off, sizeof buf - (size_t)off, "T%d", cycle[0]);
            deadlocks_found++;
            say("GÖZETLEYİCİ: DEADLOCK! Wait-for döngüsü: %s", buf);

            if (mode == MODE_RAW) {
                say("GÖZETLEYİCİ: Thread'ler pthread_mutex_lock içinde kalıcı "
                    "olarak bloklandı; iptal edilemezler. Süreç sonlandırılıyor.");
                pthread_mutex_unlock(&meta);
                exit(3);
            }

            /* Kurban: döngüdeki en genç (en büyük numaralı) thread */
            int victim = cycle[0];
            for (int k = 1; k < len; k++)
                if (cycle[k] > victim) victim = cycle[k];
            abort_flag[victim] = 1;
            victims_chosen++;
            say("GÖZETLEYİCİ: Kurban T%d seçildi, geri çekilmesi istendi", victim);
        }
        pthread_mutex_unlock(&meta);
    }
    return NULL;
}

int main(int argc, char **argv) {
    if (argc > 1) {
        if (strcmp(argv[1], "raw") == 0) mode = MODE_RAW;
        else if (strcmp(argv[1], "cozum") == 0) mode = MODE_RESOLVE;
        else if (strcmp(argv[1], "sirali") == 0) mode = MODE_ORDERED;
        else {
            fprintf(stderr, "Kullanım: %s [raw|cozum|sirali] [thread sayısı]\n",
                    argv[0]);
            return 2;
        }
    }
    if (argc > 2) n_threads = atoi(argv[2]);
    if (n_threads < 2) n_threads = 2;
    if (n_threads > MAX_T) n_threads = MAX_T;

    clock_gettime(CLOCK_MONOTONIC, &t0);
    for (int k = 0; k < n_threads; k++) {
        pthread_mutex_init(&locks[k], NULL);
        owner[k] = -1;
        waiting_for[k] = -1;
        abort_flag[k] = 0;
    }

    const char *names[] = {"raw (gerçek kilitlenme + tespit)",
                           "cozum (tespit + kurban ile çözüm)",
                           "sirali (kilit sıralaması ile önleme)"};
    printf("=== Gerçek deadlock demosu: %d thread, %d kilit, mod: %s ===\n",
           n_threads, n_threads, names[mode]);

    pthread_t th[MAX_T], wd;
    pthread_create(&wd, NULL, watchdog, NULL);
    for (int t = 0; t < n_threads; t++)
        pthread_create(&th[t], NULL, worker, (void *)(long)t);
    for (int t = 0; t < n_threads; t++) pthread_join(th[t], NULL);
    pthread_join(wd, NULL);

    printf("\n=== Özet: %d thread bitti | tespit edilen deadlock: %d | kurban: %d ===\n",
           done_count, deadlocks_found, victims_chosen);
    return 0;
}
