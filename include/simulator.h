/*
 * simulator.h - Zaman adımlı (tick) deadlock simülatörü
 *
 * Her tick'te süreçler sırayla betiklerindeki bir sonraki adımı dener.
 * Bir kaynak isteğinin ne olacağına seçilen STRATEJİ karar verir.
 */
#ifndef SIMULATOR_H
#define SIMULATOR_H

#include <stdio.h>
#include "model.h"

typedef enum {
    STRAT_DETECT,     /* önlem yok; periyodik tespit + kurtarma        */
    STRAT_BANKER,     /* kaçınma: güvensiz istekler bekletilir          */
    STRAT_WAIT_DIE,   /* önleme: yaşlı bekler, genç ölür (geri sarılır)  */
    STRAT_WOUND_WAIT, /* önleme: yaşlı genci yaralar, genç bekler       */
    STRAT_COUNT
} Strategy;

typedef enum {
    RECOVER_ROLLBACK, /* kurbanı baştan başlat (kaynaklarını geri al) */
    RECOVER_ABORT     /* kurbanı tamamen sonlandır                    */
} RecoveryMode;

typedef struct {
    Strategy strategy;
    RecoveryMode recovery;
    int detect_interval; /* kaç tick'te bir tespit çalışsın (>=1)   */
    int max_ticks;       /* sonsuz döngü koruması                    */
    int verbose;         /* olayları ekrana yaz                      */
    FILE *trace;         /* NULL değilse JSON iz dosyası             */
} SimConfig;

typedef struct {
    int ticks;
    int finished;
    int aborted;
    int deadlocks;      /* tespit edilen deadlock sayısı               */
    int victims;        /* kurtarmada seçilen kurban sayısı            */
    int rollbacks;      /* toplam geri sarma (her sebepten)            */
    int deaths;         /* Wait-Die: ölen genç süreç sayısı            */
    int wounds;         /* Wound-Wait: yaralanan süreç sayısı          */
    int unsafe_waits;   /* Banker: güvensiz olduğu için bekletme sayısı */
    int total_wait;     /* tüm süreçlerin toplam bekleme tick'i        */
    int timed_out;      /* max_ticks aşıldı mı                          */
    int invariant_ok;   /* kaynak korunumu hiç bozulmadı mı            */
} SimMetrics;

void sim_default_config(SimConfig *cfg);
int sim_run(System *s, const SimConfig *cfg, SimMetrics *out);

const char *strategy_name(Strategy st);
const char *strategy_key(Strategy st);
int parse_strategy(const char *str, Strategy *out);
const char *recovery_name(RecoveryMode r);
int parse_recovery(const char *str, RecoveryMode *out);

#endif
