/*
 * test_algorithms.c - Algoritmaların ders kitabı örnekleriyle doğrulanması
 * Çalıştır: make test
 */
#include <stdio.h>
#include <string.h>

#include "algorithms.h"
#include "scenario.h"
#include "simulator.h"

static int passed = 0, failed = 0;

#define CHECK(cond, msg)                                         \
    do {                                                         \
        if (cond) { passed++; printf("  [GECTI] %s\n", msg); }   \
        else { failed++; printf("  [KALDI] %s  (%s:%d)\n", msg, __FILE__, __LINE__); } \
    } while (0)

/* ---------------- Banker's: Silberschatz örneği ---------------- */
static void test_banker(void) {
    printf("\nBanker's Algorithm (Silberschatz 8.6.3)\n");
    int n = 5, m = 3;
    int avail[MAX_RES] = {3, 3, 2};
    int alloc[MAX_PROC][MAX_RES] = {{0, 1, 0}, {2, 0, 0}, {3, 0, 2}, {2, 1, 1}, {0, 0, 2}};
    int max[MAX_PROC][MAX_RES] = {{7, 5, 3}, {3, 2, 2}, {9, 0, 2}, {2, 2, 2}, {4, 3, 3}};
    int need[MAX_PROC][MAX_RES];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) need[i][j] = max[i][j] - alloc[i][j];

    int seq[MAX_PROC];
    CHECK(banker_is_safe(n, m, avail, alloc, need, seq), "başlangıç durumu güvenli");
    int expected[5] = {1, 3, 4, 0, 2};
    CHECK(memcmp(seq, expected, sizeof expected) == 0, "güvenli sıra <P1, P3, P4, P0, P2>");

    int r1[MAX_RES] = {1, 0, 2};
    CHECK(banker_request(n, m, 1, r1, avail, alloc, need) == BANKER_GRANT,
          "P1'in (1,0,2) isteği verilir");
    CHECK(avail[0] == 2 && avail[1] == 3 && avail[2] == 0, "Available = (2,3,0)");

    int r4[MAX_RES] = {3, 3, 0};
    CHECK(banker_request(n, m, 4, r4, avail, alloc, need) == BANKER_WAIT_AVAIL,
          "P4'ün (3,3,0) isteği bekler: yeterli kaynak yok");

    int r0[MAX_RES] = {0, 2, 0};
    CHECK(banker_request(n, m, 0, r0, avail, alloc, need) == BANKER_WAIT_UNSAFE,
          "P0'ın (0,2,0) isteği bekler: durum güvensiz olur");
    CHECK(avail[1] == 3, "reddedilen istek durumu değiştirmez");

    int big[MAX_RES] = {8, 0, 0};
    CHECK(banker_request(n, m, 0, big, avail, alloc, need) == BANKER_INVALID,
          "Max'ı aşan istek geçersizdir");
}

/* ---------------- Tespit: Silberschatz örneği ---------------- */
static void test_detection(void) {
    printf("\nTespit algoritması (Silberschatz 8.7.2)\n");
    int n = 5, m = 3;
    int avail[MAX_RES] = {0, 0, 0};
    int alloc[MAX_PROC][MAX_RES] = {{0, 1, 0}, {2, 0, 0}, {3, 0, 3}, {2, 1, 1}, {0, 0, 2}};
    int req[MAX_PROC][MAX_RES] = {{0, 0, 0}, {2, 0, 2}, {0, 0, 0}, {1, 0, 0}, {0, 0, 2}};
    int active[MAX_PROC] = {1, 1, 1, 1, 1};
    int dl[MAX_PROC];

    CHECK(detect_deadlock(n, m, avail, alloc, req, active, dl) == 0,
          "deadlock yok (<P0, P2, P3, P1, P4> bitebilir)");

    req[2][2] = 1; /* P2 bir C daha ister */
    int cnt = detect_deadlock(n, m, avail, alloc, req, active, dl);
    CHECK(cnt == 4, "P2 (0,0,1) isteyince 4 süreç deadlock'ta");
    CHECK(!dl[0] && dl[1] && dl[2] && dl[3] && dl[4], "deadlock kümesi {P1, P2, P3, P4}");
}

/* ---------------- Wait-for graph döngüsü ---------------- */
static void test_cycle(void) {
    printf("\nWait-for graph döngü arama\n");
    int wfg[MAX_PROC][MAX_PROC] = {{0}};
    int cyc[MAX_PROC];
    wfg[0][1] = 1;
    wfg[1][2] = 1;
    CHECK(find_cycle(3, wfg, cyc) == 0, "P0->P1->P2 zincirinde döngü yok");
    wfg[2][0] = 1;
    int len = find_cycle(3, wfg, cyc);
    CHECK(len == 3, "P0->P1->P2->P0 döngüsü bulunur (uzunluk 3)");
}

/* ---------------- Uçtan uca senaryolar ---------------- */
static int run(const char *path, Strategy st, SimMetrics *m) {
    static System s;
    char err[256];
    if (!scenario_load(path, &s, err, sizeof err)) {
        printf("  senaryo yüklenemedi: %s\n", err);
        return 0;
    }
    SimConfig cfg;
    sim_default_config(&cfg);
    cfg.strategy = st;
    cfg.verbose = 0;
    sim_run(&s, &cfg, m);
    return 1;
}

static void test_scenarios(void) {
    const char *files[] = {"scenarios/klasik.txt", "scenarios/filozoflar.txt",
                           "scenarios/silberschatz.txt",
                           "scenarios/dongu_ama_deadlock_yok.txt"};
    char msg[160];

    for (int f = 0; f < 4; f++) {
        printf("\nSenaryo: %s\n", files[f]);
        for (int k = 0; k < STRAT_COUNT; k++) {
            SimMetrics m;
            if (!run(files[f], (Strategy)k, &m)) { failed++; continue; }
            snprintf(msg, sizeof msg, "%-9s herkes bitti, zaman aşımı yok, kaynak korunumu OK",
                     strategy_key((Strategy)k));
            CHECK(!m.timed_out && m.aborted == 0 && m.invariant_ok, msg);
            if (k != STRAT_DETECT) {
                snprintf(msg, sizeof msg, "%-9s hiç deadlock oluşmadı", strategy_key((Strategy)k));
                CHECK(m.deadlocks == 0, msg);
            }
        }
    }

    SimMetrics m;
    run("scenarios/klasik.txt", STRAT_DETECT, &m);
    CHECK(m.deadlocks >= 1, "klasik: önlem yokken deadlock oluşur ve tespit edilir");
    run("scenarios/filozoflar.txt", STRAT_DETECT, &m);
    CHECK(m.deadlocks >= 1, "filozoflar: önlem yokken deadlock oluşur");
    run("scenarios/silberschatz.txt", STRAT_DETECT, &m);
    CHECK(m.deadlocks >= 1, "silberschatz: önlem yokken deadlock oluşur");
    run("scenarios/silberschatz.txt", STRAT_BANKER, &m);
    CHECK(m.unsafe_waits >= 1, "silberschatz: Banker güvensiz isteği erteler");
    run("scenarios/dongu_ama_deadlock_yok.txt", STRAT_DETECT, &m);
    CHECK(m.deadlocks == 0, "döngü var ama deadlock yok: yanlış alarm verilmez");
    run("scenarios/klasik.txt", STRAT_WAIT_DIE, &m);
    CHECK(m.deaths >= 1, "klasik: Wait-Die'da genç süreç ölür");
    run("scenarios/klasik.txt", STRAT_WOUND_WAIT, &m);
    CHECK(m.wounds >= 1, "klasik: Wound-Wait'te yaşlı süreç genci yaralar");
}

static void test_dense_long_names(void) {
    printf("\nYoğun iz: 16 süreç, 8 kaynak, uzun Türkçe adlar\n");
    static System s;
    char err[256];
    CHECK(scenario_load("tests/yogun_uzun_adlar.txt", &s, err, sizeof err),
          "senaryo yüklenir");
    int unique = 1;
    for (int i = 0; i < s.n_proc; i++)
        for (int k = i + 1; k < s.n_proc; k++)
            if (strcmp(s.p[i].name, s.p[k].name) == 0) unique = 0;
    CHECK(s.n_proc == 16 && s.n_res == 8 && unique,
          "16 süreç adı kesilmeden ve birbirinden farklı okunur");

    for (int k = 0; k < STRAT_COUNT; k++) {
        SimConfig cfg;
        SimMetrics m;
        char msg[96];
        sim_default_config(&cfg);
        cfg.strategy = (Strategy)k;
        cfg.verbose = 0;
        cfg.trace = tmpfile(); /* iz yazma yolunu da çalıştır */
        sim_run(&s, &cfg, &m);
        if (cfg.trace) fclose(cfg.trace);
        snprintf(msg, sizeof msg, "%-9s taşmadan bitti, kaynak korunumu OK",
                 strategy_key((Strategy)k));
        CHECK(!m.timed_out && m.invariant_ok, msg);
        if (k == STRAT_DETECT)
            CHECK(m.deadlocks >= 1, "detect: 16 süreçlik deadlock tespit edilir");
    }
}

static void test_random(void) {
    printf("\nRastgele senaryolar (200 seed x 4 strateji)\n");
    static System s;
    int bad_prevent = 0, timeouts = 0, broken = 0;
    for (unsigned seed = 1; seed <= 200; seed++)
        for (int k = 0; k < STRAT_COUNT; k++) {
            SimConfig cfg;
            SimMetrics m;
            scenario_random(&s, seed, 6, 3);
            sim_default_config(&cfg);
            cfg.strategy = (Strategy)k;
            cfg.verbose = 0;
            sim_run(&s, &cfg, &m);
            if (k != STRAT_DETECT && m.deadlocks) bad_prevent++;
            if (m.timed_out) timeouts++;
            if (!m.invariant_ok) broken++;
        }
    CHECK(bad_prevent == 0, "Banker/Wait-Die/Wound-Wait hiçbir seed'de deadlock'a girmedi");
    CHECK(timeouts == 0, "hiçbir çalıştırma zaman aşımına uğramadı");
    CHECK(broken == 0, "kaynak korunumu (Available + ΣAlloc = Total) hiç bozulmadı");
}

int main(void) {
    test_banker();
    test_detection();
    test_cycle();
    test_scenarios();
    test_dense_long_names();
    test_random();
    printf("\nSonuç: %d geçti, %d kaldı\n", passed, failed);
    return failed ? 1 : 0;
}
