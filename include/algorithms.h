/*
 * algorithms.h - Deadlock algoritmaları
 *
 * Bu fonksiyonlar System yapısından bağımsız, düz diziler üzerinde
 * çalışır; böylece ders kitabındaki örneklerle doğrudan test edilebilir.
 */
#ifndef ALGORITHMS_H
#define ALGORITHMS_H

#include "model.h"

/* ===================== BANKER'S ALGORITHM (kaçınma) =====================
 * Güvenlik algoritması: Work = Available ile başlar, Need[i] <= Work olan
 * bir Pi bulur, onun bitip kaynaklarını geri verdiğini varsayar
 * (Work += Allocation[i]). Herkes bitebiliyorsa durum GÜVENLİDİR.
 *
 * safe_seq NULL değilse güvenli sıra (süreç indeksleri) buraya yazılır.
 * Dönüş: 1 = güvenli, 0 = güvensiz.
 */
int banker_is_safe(int n, int m, const int avail[MAX_RES],
                   int alloc[MAX_PROC][MAX_RES], int need[MAX_PROC][MAX_RES],
                   int safe_seq[MAX_PROC]);

typedef enum {
    BANKER_GRANT,       /* istek verildi, durum güvenli kalıyor          */
    BANKER_WAIT_AVAIL,  /* yeterli boş kaynak yok, beklemeli             */
    BANKER_WAIT_UNSAFE, /* verilirse durum güvensiz olur, beklemeli      */
    BANKER_INVALID      /* istek, beyan edilen Max'ı aşıyor (hata)       */
} BankerResult;

/* Kaynak-isteği algoritması. GRANT dönerse avail/alloc/need güncellenir,
 * diğer durumlarda hiçbir şey değişmez. */
BankerResult banker_request(int n, int m, int i, const int req[MAX_RES],
                            int avail[MAX_RES], int alloc[MAX_PROC][MAX_RES],
                            int need[MAX_PROC][MAX_RES]);

const char *banker_result_name(BankerResult r);

/* ===================== TESPİT ALGORİTMASI (detection) ===================
 * Çok örnekli kaynaklar için Silberschatz tespit algoritması.
 * Finish[i] = (Allocation[i] == 0). Request[i] <= Work olan Pi'lerin
 * bitebileceği varsayılır. Sonunda Finish[i] == 0 kalan herkes
 * deadlock'tadır.
 *
 * deadlocked[i] = 1 ise Pi deadlock'ta. Dönüş: deadlock'taki süreç sayısı.
 * active[i] = 0 olan süreçler (bitmiş/sonlandırılmış) hesaba katılmaz.
 */
int detect_deadlock(int n, int m, const int avail[MAX_RES],
                    int alloc[MAX_PROC][MAX_RES], int req[MAX_PROC][MAX_RES],
                    const int active[MAX_PROC], int deadlocked[MAX_PROC]);

/* ===================== WAIT-FOR GRAPH ===================================
 * Pi -> Pj kenarı: Pi'nin beklediği bir kaynak tipini Pj tutuyor.
 * Tek örnekli kaynaklarda döngü = deadlock. Çok örnekli kaynaklarda
 * döngü gereklidir ama yeterli değildir; bu yüzden asıl karar
 * detect_deadlock'tadır, WFG görselleştirme ve açıklama içindir.
 */
void build_wait_for_graph(int n, int m, int alloc[MAX_PROC][MAX_RES],
                          int req[MAX_PROC][MAX_RES],
                          int wfg[MAX_PROC][MAX_PROC]);

/* DFS ile bir döngü arar. Bulursa döngüdeki süreçleri cycle[]'a yazar
 * ve uzunluğunu döndürür; döngü yoksa 0 döner. */
int find_cycle(int n, int wfg[MAX_PROC][MAX_PROC], int cycle[MAX_PROC]);

/* ===================== KURTARMA (recovery) ==============================
 * Deadlock'taki süreçler arasından en düşük maliyetli kurbanı seçer.
 * Maliyet formülü recovery.c'de açıklanmıştır. Dönüş: süreç indeksi.
 */
int recovery_cost(const System *s, int i);
int recovery_choose_victim(const System *s, const int deadlocked[MAX_PROC]);

#endif
