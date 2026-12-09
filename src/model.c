/* model.c - Vektör ve sistem yardımcı fonksiyonları */
#include "model.h"
#include <string.h>

int vec_leq(const int *a, const int *b, int n) {
    for (int j = 0; j < n; j++)
        if (a[j] > b[j]) return 0;
    return 1;
}

int vec_is_zero(const int *a, int n) {
    for (int j = 0; j < n; j++)
        if (a[j] != 0) return 0;
    return 1;
}

void vec_add(int *dst, const int *src, int n) {
    for (int j = 0; j < n; j++) dst[j] += src[j];
}

void vec_sub(int *dst, const int *src, int n) {
    for (int j = 0; j < n; j++) dst[j] -= src[j];
}

void vec_copy(int *dst, const int *src, int n) {
    memcpy(dst, src, sizeof(int) * (size_t)n);
}

void vec_zero(int *a, int n) {
    memset(a, 0, sizeof(int) * (size_t)n);
}

void str_copy_utf8(char *dst, size_t size, const char *src) {
    if (size == 0) return;
    size_t n = strlen(src);
    if (n >= size) {
        n = size - 1;
        /* Kesilen yer çok baytlı bir UTF-8 karakterin (ör. 'ş') ortasına
           denk geliyorsa o yarım karakteri at; aksi hâlde JSON'a bozuk
           bayt yazılır. Devam baytları 10xxxxxx biçimindedir. */
        size_t k = n;
        while (k > 0 && ((unsigned char)src[k] & 0xC0) == 0x80) k--;
        n = k;
    }
    memcpy(dst, src, n);
    dst[n] = '\0';
}

void sys_compute_need(const System *s, int need[MAX_PROC][MAX_RES]) {
    for (int i = 0; i < s->n_proc; i++)
        for (int j = 0; j < s->n_res; j++)
            need[i][j] = s->p[i].max[j] - s->p[i].alloc[j];
}

void sys_alloc_matrix(const System *s, int alloc[MAX_PROC][MAX_RES]) {
    for (int i = 0; i < s->n_proc; i++)
        vec_copy(alloc[i], s->p[i].alloc, s->n_res);
}

void sys_request_matrix(const System *s, int req[MAX_PROC][MAX_RES]) {
    for (int i = 0; i < s->n_proc; i++) {
        if (s->p[i].state == PS_WAITING)
            vec_copy(req[i], s->p[i].request, s->n_res);
        else
            vec_zero(req[i], s->n_res);
    }
}

/* Pi'nin tuttuğu bütün kaynakları sisteme geri verir. */
void sys_release_all(System *s, int i) {
    vec_add(s->available, s->p[i].alloc, s->n_res);
    vec_zero(s->p[i].alloc, s->n_res);
    vec_zero(s->p[i].request, s->n_res);
}

void sys_reset(System *s) {
    vec_copy(s->available, s->total, s->n_res);
    for (int i = 0; i < s->n_proc; i++) {
        Process *p = &s->p[i];
        p->state = PS_READY;
        p->pc = 0;
        p->work_left = 0;
        p->delay = 0;
        p->wait_ticks = 0;
        p->rollbacks = 0;
        p->finish_tick = -1;
        vec_zero(p->alloc, s->n_res);
        vec_zero(p->request, s->n_res);
        /* Senaryoda ALLOC verildiyse ilk adım başlangıç tahsisidir:
           simülasyon bu "geçmişi" yaşanmış kabul eder. */
        if (p->has_init_alloc && p->n_ops > 0) {
            vec_copy(p->alloc, p->ops[0].vec, s->n_res);
            vec_sub(s->available, p->ops[0].vec, s->n_res);
            p->pc = 1;
        }
    }
}

int sys_check_invariant(const System *s) {
    for (int j = 0; j < s->n_res; j++) {
        int sum = s->available[j];
        if (s->available[j] < 0) return 0;
        for (int i = 0; i < s->n_proc; i++) sum += s->p[i].alloc[j];
        if (sum != s->total[j]) return 0;
    }
    return 1;
}

int proc_is_active(const Process *p) {
    return p->state == PS_READY || p->state == PS_WAITING;
}

const char *state_name(ProcState st) {
    switch (st) {
    case PS_READY: return "HAZIR";
    case PS_WAITING: return "BEKLIYOR";
    case PS_FINISHED: return "BITTI";
    case PS_ABORTED: return "SONLANDIRILDI";
    }
    return "?";
}
