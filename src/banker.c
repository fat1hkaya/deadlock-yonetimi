/* banker.c - Banker's Algorithm (deadlock'tan kaçınma) */
#include <stddef.h>

#include "algorithms.h"

int banker_is_safe(int n, int m, const int avail[MAX_RES],
                   int alloc[MAX_PROC][MAX_RES], int need[MAX_PROC][MAX_RES],
                   int safe_seq[MAX_PROC]) {
    int work[MAX_RES];
    int finish[MAX_PROC] = {0};
    int count = 0;

    vec_copy(work, avail, m);

    /* Her turda baştan sona bakılır; bir turda hiç kimse bitemiyorsa
       kalanlar asla bitemez -> güvensiz. */
    int progressed = 1;
    while (count < n && progressed) {
        progressed = 0;
        for (int i = 0; i < n; i++) {
            if (finish[i]) continue;
            if (vec_leq(need[i], work, m)) {
                vec_add(work, alloc[i], m); /* Pi bitti, kaynaklarını bırakır */
                finish[i] = 1;
                if (safe_seq) safe_seq[count] = i;
                count++;
                progressed = 1;
            }
        }
    }
    return count == n;
}

BankerResult banker_request(int n, int m, int i, const int req[MAX_RES],
                            int avail[MAX_RES], int alloc[MAX_PROC][MAX_RES],
                            int need[MAX_PROC][MAX_RES]) {
    /* 1) İstek, beyan edilen ihtiyacı aşamaz */
    if (!vec_leq(req, need[i], m)) return BANKER_INVALID;

    /* 2) Yeterli boş kaynak yoksa beklemek zorunda */
    if (!vec_leq(req, avail, m)) return BANKER_WAIT_AVAIL;

    /* 3) İsteği vermiş gibi yap ve güvenli mi diye bak */
    vec_sub(avail, req, m);
    vec_add(alloc[i], req, m);
    vec_sub(need[i], req, m);

    if (banker_is_safe(n, m, avail, alloc, need, NULL)) return BANKER_GRANT;

    /* Güvensiz: eski duruma geri dön */
    vec_add(avail, req, m);
    vec_sub(alloc[i], req, m);
    vec_add(need[i], req, m);
    return BANKER_WAIT_UNSAFE;
}

const char *banker_result_name(BankerResult r) {
    switch (r) {
    case BANKER_GRANT: return "VERİLDİ (durum güvenli kalıyor)";
    case BANKER_WAIT_AVAIL: return "BEKLE (yeterli boş kaynak yok)";
    case BANKER_WAIT_UNSAFE: return "BEKLE (verilirse durum güvensiz olur)";
    case BANKER_INVALID: return "GEÇERSİZ (istek Max değerini aşıyor)";
    }
    return "?";
}
