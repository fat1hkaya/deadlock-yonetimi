/*
 * main.c - Deadlock Yönetim Simülatörü: komut satırı ve etkileşimli menü
 *
 * Kullanım:
 *   deadlock                                  etkileşimli menü
 *   deadlock calistir <senaryo> [seçenekler]  tek strateji ile çalıştır
 *   deadlock karsilastir <senaryo>            4 stratejiyi karşılaştır
 *   deadlock banker <senaryo> [Pi a b c ...]  Banker's güvenlik analizi
 *   deadlock rastgele <seed> [seçenekler]     rastgele senaryo üret ve çalıştır
 *
 * Seçenekler:
 *   -s detect|banker|waitdie|woundwait   strateji (varsayılan: detect)
 *   -k rollback|abort                    kurtarma yöntemi (varsayılan: rollback)
 *   -a N                                 tespit aralığı, tick (varsayılan: 1)
 *   -i dosya.json                        iz dosyası (varsayılan: output/iz.json)
 *   -o klasör                            karsilastir: çıktı klasörü (varsayılan: output)
 *   -p N  -r N                           rastgele: süreç / kaynak sayısı
 *   -q                                   olayları yazma (sadece özet)
 *   -v                                   ayrıntılı (döngü bilgisi dahil)
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
#endif

#include "algorithms.h"
#include "model.h"
#include "scenario.h"
#include "simulator.h"
#include "trace.h"

static const char *BUILTIN[] = {
    "scenarios/klasik.txt",
    "scenarios/filozoflar.txt",
    "scenarios/silberschatz.txt",
    "scenarios/dongu_ama_deadlock_yok.txt",
};
#define N_BUILTIN ((int)(sizeof BUILTIN / sizeof BUILTIN[0]))

/* ------------------------------------------------------------------ */
/* Yazdırma                                                            */
/* ------------------------------------------------------------------ */

static void print_vec(const int *v, int n) {
    for (int j = 0; j < n; j++) printf("%3d", v[j]);
}

static void print_state(const System *s) {
    int need[MAX_PROC][MAX_RES];
    int n = s->n_proc, m = s->n_res;
    sys_compute_need(s, need);

    printf("\nSenaryo: %s\n", s->name);
    printf("Kaynaklar  :");
    for (int j = 0; j < m; j++) printf(" %s=%d", s->res_names[j], s->total[j]);
    printf("\n\n%-8s %-4s | %-*s | %-*s | %-*s | Durum\n", "Surec", "Onc",
           m * 3, "Alloc", m * 3, "Max", m * 3, "Need");
    for (int i = 0; i < n; i++) {
        const Process *p = &s->p[i];
        printf("%-8s %-4d |", p->name, p->priority);
        print_vec(p->alloc, m);
        printf(" |");
        print_vec(p->max, m);
        printf(" |");
        print_vec(need[i], m);
        printf(" | %s\n", state_name(p->state));
    }
    printf("Available:");
    print_vec(s->available, m);
    printf("\n");
}

static void print_metrics(const System *s, const SimConfig *cfg,
                          const SimMetrics *m) {
    printf("\n================ ÖZET ================\n");
    printf("Senaryo            : %s\n", s->name);
    printf("Strateji           : %s\n", strategy_name(cfg->strategy));
    if (cfg->strategy == STRAT_DETECT)
        printf("Kurtarma yöntemi   : %s\n", recovery_name(cfg->recovery));
    printf("Toplam tick        : %d%s\n", m->ticks,
           m->timed_out ? "  (ZAMAN AŞIMI: bazı süreçler bitemedi!)" : "");
    printf("Biten / sonlanan   : %d / %d (toplam %d süreç)\n", m->finished,
           m->aborted, s->n_proc);
    printf("Tespit edilen deadlock: %d\n", m->deadlocks);
    printf("Kurban sayısı      : %d\n", m->victims);
    printf("Geri sarma (toplam): %d\n", m->rollbacks);
    if (cfg->strategy == STRAT_WAIT_DIE) printf("Wait-Die ölümleri  : %d\n", m->deaths);
    if (cfg->strategy == STRAT_WOUND_WAIT) printf("Wound-Wait yaraları: %d\n", m->wounds);
    if (cfg->strategy == STRAT_BANKER)
        printf("Güvensiz diye ertelenen istek: %d\n", m->unsafe_waits);
    printf("Toplam bekleme     : %d tick (ortalama %.2f)\n", m->total_wait,
           s->n_proc ? (double)m->total_wait / s->n_proc : 0.0);
    printf("Kaynak korunumu    : %s\n", m->invariant_ok ? "OK" : "BOZULDU!");
    printf("======================================\n");
}

/* ------------------------------------------------------------------ */
/* Komutlar                                                            */
/* ------------------------------------------------------------------ */

static int run_one(System *s, SimConfig *cfg, const char *trace_path) {
    SimMetrics m;
    FILE *tf = NULL;
    if (trace_path && strcmp(trace_path, "-") != 0) {
        tf = fopen(trace_path, "w");
        if (!tf)
            fprintf(stderr, "Uyarı: iz dosyası açılamadı: %s\n", trace_path);
    }
    cfg->trace = tf;

    printf("\n>>> %s | %s\n", s->name, strategy_name(cfg->strategy));
    int rc = sim_run(s, cfg, &m);
    print_metrics(s, cfg, &m);

    if (tf) {
        fclose(tf);
        printf("İz dosyası yazıldı: %s (visualizer/index.html ile açın)\n",
               trace_path);
    }
    cfg->trace = NULL;
    return rc;
}

static int cmd_compare(System *s, int recovery, const char *outdir) {
    SimMetrics res[STRAT_COUNT];
    char path[512];

    printf("\nKarşılaştırma: %s\n", s->name);
    for (int k = 0; k < STRAT_COUNT; k++) {
        SimConfig cfg;
        sim_default_config(&cfg);
        cfg.strategy = (Strategy)k;
        cfg.recovery = (RecoveryMode)recovery;
        cfg.verbose = 0;
        snprintf(path, sizeof path, "%s/iz_%s.json", outdir, strategy_key(cfg.strategy));
        cfg.trace = fopen(path, "w");
        if (!cfg.trace) fprintf(stderr, "Uyarı: iz dosyası açılamadı: %s\n", path);
        sim_run(s, &cfg, &res[k]);
        if (cfg.trace) fclose(cfg.trace);
    }

    printf("\n%-32s %5s %6s %6s %8s %9s %8s %8s\n", "Strateji", "Tick",
           "Biten", "Sonl.", "Deadlock", "GeriSarma", "Bekleme", "Zamanasimi");
    for (int k = 0; k < STRAT_COUNT; k++) {
        const SimMetrics *m = &res[k];
        printf("%-32s %5d %6d %6d %8d %9d %8d %8s\n", strategy_key((Strategy)k),
               m->ticks, m->finished, m->aborted, m->deadlocks, m->rollbacks,
               m->total_wait, m->timed_out ? "EVET" : "hayir");
    }

    snprintf(path, sizeof path, "%s/karsilastirma.json", outdir);
    FILE *f = fopen(path, "w");
    if (!f) {
        fprintf(stderr, "Uyarı: karşılaştırma dosyası açılamadı: %s\n", path);
        return 0;
    }
    /* Senaryo adı kullanıcıdan gelir (NAME satırı): tırnak ve ters eğik
       çizgi içerebileceği için iz dosyasıyla aynı kaçış kullanılır. */
    fputs("{\n\"type\":\"compare\",\n\"scenario\":", f);
    trace_json_str(f, s->name);
    fputs(",\n\"recovery\":", f);
    trace_json_str(f, recovery_name((RecoveryMode)recovery));
    fputs(",\n\"results\":[", f);
    for (int k = 0; k < STRAT_COUNT; k++) {
        const SimMetrics *m = &res[k];
        fprintf(f, "%s\n {\"strategy\":", k ? "," : "");
        trace_json_str(f, strategy_key((Strategy)k));
        fputs(",\"strategyName\":", f);
        trace_json_str(f, strategy_name((Strategy)k));
        fprintf(f,
                ",\"ticks\":%d,\"finished\":%d,\"aborted\":%d,\"deadlocks\":%d,"
                "\"victims\":%d,\"rollbacks\":%d,\"deaths\":%d,\"wounds\":%d,"
                "\"unsafeWaits\":%d,\"totalWait\":%d,\"timedOut\":%d}",
                m->ticks, m->finished, m->aborted, m->deadlocks, m->victims,
                m->rollbacks, m->deaths, m->wounds, m->unsafe_waits,
                m->total_wait, m->timed_out);
    }
    fprintf(f, "\n]\n}\n");
    fclose(f);
    printf("\nKarşılaştırma dosyası: %s\n", path);
    printf("Her stratejinin izi : %s/iz_<strateji>.json\n", outdir);
    return 0;
}

static int find_proc(const System *s, const char *name) {
    for (int i = 0; i < s->n_proc; i++)
        if (strcmp(s->p[i].name, name) == 0) return i;
    return -1;
}

/* Banker isteğini değerlendirir; verilirse sistemin durumunu günceller */
static void banker_eval(System *s, int i, const int req[MAX_RES]) {
    int n = s->n_proc, m = s->n_res;
    int avail[MAX_RES], alloc[MAX_PROC][MAX_RES], need[MAX_PROC][MAX_RES];
    vec_copy(avail, s->available, m);
    sys_alloc_matrix(s, alloc);
    sys_compute_need(s, need);

    printf("\nİstek: %s ->", s->p[i].name);
    print_vec(req, m);
    BankerResult r = banker_request(n, m, i, req, avail, alloc, need);
    printf("   Sonuç: %s\n", banker_result_name(r));

    if (r == BANKER_GRANT) {
        int seq[MAX_PROC];
        vec_copy(s->available, avail, m);
        vec_copy(s->p[i].alloc, alloc[i], m);
        banker_is_safe(n, m, avail, alloc, need, seq);
        printf("Yeni güvenli sıra: <");
        for (int k = 0; k < n; k++) printf("%s%s", k ? ", " : "", s->p[seq[k]].name);
        printf(">\n");
    }
}

static void banker_analyze(System *s) {
    int need[MAX_PROC][MAX_RES], alloc[MAX_PROC][MAX_RES], seq[MAX_PROC];
    sys_reset(s);
    print_state(s);
    sys_compute_need(s, need);
    sys_alloc_matrix(s, alloc);

    printf("\nGüvenlik algoritması: ");
    if (banker_is_safe(s->n_proc, s->n_res, s->available, alloc, need, seq)) {
        printf("Sistem GÜVENLİ durumda.\nGüvenli sıra: <");
        for (int k = 0; k < s->n_proc; k++)
            printf("%s%s", k ? ", " : "", s->p[seq[k]].name);
        printf(">\n");
    } else {
        printf("Sistem GÜVENSİZ durumda! (deadlock oluşabilir)\n");
    }
}

static int parse_request(const System *s, char **tok, int ntok, int *proc,
                         int req[MAX_RES]) {
    if (ntok < 1 + s->n_res) return 0;
    *proc = find_proc(s, tok[0]);
    if (*proc < 0) return 0;
    for (int j = 0; j < s->n_res; j++) {
        char *end;
        long v = strtol(tok[1 + j], &end, 10);
        if (*end || v < 0) return 0;
        req[j] = (int)v;
    }
    return 1;
}

/* ------------------------------------------------------------------ */
/* Etkileşimli menü                                                    */
/* ------------------------------------------------------------------ */

static void read_line(char *buf, int n) {
    if (!fgets(buf, n, stdin)) {
        buf[0] = '\0';
        return;
    }
    buf[strcspn(buf, "\r\n")] = '\0';
}

static int ask_int(const char *prompt, int def) {
    char buf[64];
    printf("%s [%d]: ", prompt, def);
    read_line(buf, sizeof buf);
    if (!buf[0]) return def;
    return atoi(buf);
}

static int choose_scenario(System *s) {
    char buf[256], err[256];
    printf("\nSenaryolar:\n");
    for (int k = 0; k < N_BUILTIN; k++) printf("  %d) %s\n", k + 1, BUILTIN[k]);
    printf("  %d) Rastgele senaryo\n", N_BUILTIN + 1);
    printf("  veya bir dosya yolu yazın\n");
    printf("Seçim: ");
    read_line(buf, sizeof buf);

    int k = atoi(buf);
    if (k >= 1 && k <= N_BUILTIN) snprintf(buf, sizeof buf, "%s", BUILTIN[k - 1]);
    else if (k == N_BUILTIN + 1) {
        int seed = ask_int("Seed", 42);
        int np = ask_int("Süreç sayısı", 5);
        int nr = ask_int("Kaynak tipi sayısı", 3);
        scenario_random(s, (unsigned)seed, np, nr);
        return 1;
    }
    if (!scenario_load(buf, s, err, sizeof err)) {
        printf("Hata: %s\n", err);
        return 0;
    }
    return 1;
}

static Strategy choose_strategy(void) {
    printf("\nStratejiler:\n");
    for (int k = 0; k < STRAT_COUNT; k++)
        printf("  %d) %s\n", k + 1, strategy_name((Strategy)k));
    int k = ask_int("Seçim", 1);
    if (k < 1 || k > STRAT_COUNT) k = 1;
    return (Strategy)(k - 1);
}

static int interactive(void) {
    static System s;
    char buf[64];

    for (;;) {
        printf("\n========= DEADLOCK YÖNETİM SİMÜLATÖRÜ =========\n");
        printf("  1) Senaryo çalıştır\n");
        printf("  2) Stratejileri karşılaştır\n");
        printf("  3) Banker's güvenlik analizi\n");
        printf("  0) Çıkış\n");
        printf("Seçim: ");
        read_line(buf, sizeof buf);
        if (feof(stdin)) return 0;

        int c = atoi(buf);
        if (buf[0] == '0' || c == 0) return 0;

        if (!choose_scenario(&s)) continue;

        if (c == 1) {
            SimConfig cfg;
            sim_default_config(&cfg);
            cfg.strategy = choose_strategy();
            if (cfg.strategy == STRAT_DETECT) {
                int r = ask_int("Kurtarma: 1) Geri sar (rollback)  2) Sonlandır (abort)", 1);
                cfg.recovery = r == 2 ? RECOVER_ABORT : RECOVER_ROLLBACK;
            }
            run_one(&s, &cfg, "output/iz.json");
        } else if (c == 2) {
            cmd_compare(&s, RECOVER_ROLLBACK, "output");
        } else if (c == 3) {
            banker_analyze(&s);
            for (;;) {
                char line[256];
                char *tok[MAX_RES + 2];
                int nt = 0, proc, req[MAX_RES];
                printf("\nİstek girin (ör: %s", s.p[0].name);
                for (int j = 0; j < s.n_res; j++) printf(" %d", j == 0);
                printf("), boş satır = menü: ");
                read_line(line, sizeof line);
                if (!line[0]) break;
                for (char *t = strtok(line, " \t"); t && nt < MAX_RES + 2;
                     t = strtok(NULL, " \t"))
                    tok[nt++] = t;
                if (!parse_request(&s, tok, nt, &proc, req))
                    printf("Geçersiz giriş.\n");
                else
                    banker_eval(&s, proc, req);
            }
        }
    }
}

/* ------------------------------------------------------------------ */
/* Komut satırı                                                        */
/* ------------------------------------------------------------------ */

static void usage(void) {
    printf("Kullanım:\n"
           "  deadlock                                  etkileşimli menü\n"
           "  deadlock calistir <senaryo> [seçenekler]\n"
           "  deadlock karsilastir <senaryo> [-k rollback|abort] [-o klasör]\n"
           "  deadlock banker <senaryo> [Pi a b c ...]\n"
           "  deadlock rastgele <seed> [-p süreç] [-r kaynak] [seçenekler]\n"
           "Seçenekler:\n"
           "  -s detect|banker|waitdie|woundwait   strateji\n"
           "  -k rollback|abort                    kurtarma yöntemi\n"
           "  -a N                                 tespit aralığı (tick)\n"
           "  -i dosya.json                        iz dosyası ('-' = yazma)\n"
           "  -q / -v                              sessiz / ayrıntılı\n");
}

int main(int argc, char **argv) {
    static System s;
    char err[256];

#ifdef _WIN32
    SetConsoleOutputCP(CP_UTF8);
#endif
    setvbuf(stdout, NULL, _IOLBF, 0);

    if (argc < 2) return interactive();

    const char *cmd = argv[1];
    if (strcmp(cmd, "-h") == 0 || strcmp(cmd, "yardim") == 0) {
        usage();
        return 0;
    }
    if (argc < 3) {
        usage();
        return 2;
    }

    SimConfig cfg;
    sim_default_config(&cfg);
    const char *trace_path = "output/iz.json";
    const char *outdir = "output";
    int np = 5, nr = 3;

    /* Banker komutu kendi argümanlarını kullanır */
    int opt_start = 3;
    if (strcmp(cmd, "banker") != 0) {
        for (int a = opt_start; a < argc; a++) {
            const char *o = argv[a];
            const char *v = a + 1 < argc ? argv[a + 1] : NULL;
            if (strcmp(o, "-q") == 0) cfg.verbose = 0;
            else if (strcmp(o, "-v") == 0) cfg.verbose = 2;
            else if (!v) { fprintf(stderr, "Eksik değer: %s\n", o); return 2; }
            else if (strcmp(o, "-s") == 0) {
                if (!parse_strategy(v, &cfg.strategy)) { fprintf(stderr, "Bilinmeyen strateji: %s\n", v); return 2; }
                a++;
            } else if (strcmp(o, "-k") == 0) {
                if (!parse_recovery(v, &cfg.recovery)) { fprintf(stderr, "Bilinmeyen kurtarma: %s\n", v); return 2; }
                a++;
            } else if (strcmp(o, "-a") == 0) { cfg.detect_interval = atoi(v); a++; }
            else if (strcmp(o, "-i") == 0) { trace_path = v; a++; }
            else if (strcmp(o, "-o") == 0) { outdir = v; a++; }
            else if (strcmp(o, "-p") == 0) { np = atoi(v); a++; }
            else if (strcmp(o, "-r") == 0) { nr = atoi(v); a++; }
            else { fprintf(stderr, "Bilinmeyen seçenek: %s\n", o); return 2; }
        }
    }

    if (strcmp(cmd, "rastgele") == 0) {
        scenario_random(&s, (unsigned)strtoul(argv[2], NULL, 10), np, nr);
        print_state(&s);
        return run_one(&s, &cfg, trace_path);
    }

    if (!scenario_load(argv[2], &s, err, sizeof err)) {
        fprintf(stderr, "Hata: %s\n", err);
        return 1;
    }

    if (strcmp(cmd, "calistir") == 0) return run_one(&s, &cfg, trace_path);
    if (strcmp(cmd, "karsilastir") == 0) return cmd_compare(&s, cfg.recovery, outdir);
    if (strcmp(cmd, "banker") == 0) {
        banker_analyze(&s);
        int a = 3, proc, req[MAX_RES];
        while (a < argc) {
            if (!parse_request(&s, &argv[a], argc - a, &proc, req)) {
                fprintf(stderr, "Geçersiz istek: %s\n", argv[a]);
                return 2;
            }
            banker_eval(&s, proc, req);
            a += 1 + s.n_res;
        }
        return 0;
    }

    usage();
    return 2;
}
