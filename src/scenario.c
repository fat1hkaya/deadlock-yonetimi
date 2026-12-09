/* scenario.c - Senaryo dosyası okuyucu ve rastgele senaryo üretici */
#include "scenario.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define DELIM " \t\r\n"

static int ieq(const char *a, const char *b) {
    for (; *a && *b; a++, b++)
        if (toupper((unsigned char)*a) != toupper((unsigned char)*b)) return 0;
    return *a == *b;
}

static int next_int(int *out) {
    char *t = strtok(NULL, DELIM);
    char *end;
    if (!t) return 0;
    long v = strtol(t, &end, 10);
    if (*end != '\0') return 0;
    *out = (int)v;
    return 1;
}

static int next_vec(int *v, int n) {
    for (int j = 0; j < n; j++)
        if (!next_int(&v[j]) || v[j] < 0) return 0;
    return 1;
}

/* Betiği baştan sona oynatıp her kaynak tipinden aynı anda en fazla kaç
   adet tutulduğunu bulur: Max beyan edilmemişse bu değer kullanılır. */
static void script_peak(const Process *p, int m, int peak[MAX_RES]) {
    int cur[MAX_RES] = {0};
    vec_zero(peak, m);
    for (int k = 0; k < p->n_ops; k++) {
        const Op *op = &p->ops[k];
        if (op->type == OP_REQ) vec_add(cur, op->vec, m);
        else if (op->type == OP_REL)
            for (int j = 0; j < m; j++) {
                cur[j] -= op->vec[j];
                if (cur[j] < 0) cur[j] = 0;
            }
        else if (op->type == OP_END) vec_zero(cur, m);
        for (int j = 0; j < m; j++)
            if (cur[j] > peak[j]) peak[j] = cur[j];
    }
}

static int finalize(System *s, const int has_max[MAX_PROC], char *err,
                    int err_len) {
    int init_sum[MAX_RES] = {0};
    if (s->n_proc == 0) {
        snprintf(err, (size_t)err_len, "senaryoda hiç süreç (PROCESS) yok");
        return 0;
    }
    for (int i = 0; i < s->n_proc; i++) {
        Process *p = &s->p[i];
        int peak[MAX_RES];
        script_peak(p, s->n_res, peak);
        if (!has_max[i]) vec_copy(p->max, peak, s->n_res);
        else if (!vec_leq(peak, p->max, s->n_res)) {
            snprintf(err, (size_t)err_len,
                     "%s: betik, beyan edilen MAX değerinden fazla kaynak istiyor",
                     p->name);
            return 0;
        }
        if (!vec_leq(p->max, s->total, s->n_res)) {
            snprintf(err, (size_t)err_len,
                     "%s: MAX, sistemdeki toplam kaynaktan (TOTAL) büyük", p->name);
            return 0;
        }
        if (p->has_init_alloc) vec_add(init_sum, p->ops[0].vec, s->n_res);
    }
    if (!vec_leq(init_sum, s->total, s->n_res)) {
        snprintf(err, (size_t)err_len,
                 "başlangıç tahsislerinin (ALLOC) toplamı TOTAL'ı aşıyor");
        return 0;
    }
    return 1;
}

int scenario_load(const char *path, System *s, char *err, int err_len) {
    FILE *f = fopen(path, "r");
    char line[512];
    int line_no = 0, has_total = 0;
    int has_max[MAX_PROC] = {0};
    Process *cur = NULL;

    memset(s, 0, sizeof *s);
    if (!f) {
        snprintf(err, (size_t)err_len, "dosya açılamadı: %s", path);
        return 0;
    }
    snprintf(s->name, sizeof s->name, "%s", path);

#define FAIL(...)                                                       \
    do {                                                                \
        char _m[200];                                                   \
        snprintf(_m, sizeof _m, __VA_ARGS__);                           \
        snprintf(err, (size_t)err_len, "%s:%d: %s", path, line_no, _m); \
        fclose(f);                                                      \
        return 0;                                                       \
    } while (0)

    while (fgets(line, sizeof line, f)) {
        line_no++;
        char *hash = strchr(line, '#');
        if (hash) *hash = '\0';

        char *kw = strtok(line, DELIM);
        if (!kw) continue;

        if (ieq(kw, "NAME")) {
            char *rest = strtok(NULL, "\r\n");
            if (rest) {
                while (*rest == ' ' || *rest == '\t') rest++;
                snprintf(s->name, sizeof s->name, "%s", rest);
            }
        } else if (ieq(kw, "RESOURCES")) {
            char *t;
            while ((t = strtok(NULL, DELIM))) {
                if (s->n_res >= MAX_RES) FAIL("en fazla %d kaynak tipi olabilir", MAX_RES);
                snprintf(s->res_names[s->n_res++], NAME_LEN, "%s", t);
            }
        } else if (ieq(kw, "TOTAL")) {
            if (s->n_res == 0) FAIL("TOTAL'dan önce RESOURCES gelmeli");
            if (!next_vec(s->total, s->n_res)) FAIL("TOTAL için %d sayı gerekli", s->n_res);
            has_total = 1;
        } else if (ieq(kw, "PROCESS")) {
            if (!has_total) FAIL("PROCESS'ten önce RESOURCES ve TOTAL gelmeli");
            if (s->n_proc >= MAX_PROC) FAIL("en fazla %d süreç olabilir", MAX_PROC);
            int idx = s->n_proc++;
            cur = &s->p[idx];
            char *name = strtok(NULL, DELIM);
            if (!name) FAIL("PROCESS adı eksik");
            snprintf(cur->name, NAME_LEN, "%s", name);
            cur->priority = 1;
            cur->timestamp = idx;

            char *t;
            while ((t = strtok(NULL, DELIM))) {
                if (ieq(t, "PRIORITY")) {
                    if (!next_int(&cur->priority)) FAIL("PRIORITY sayısı hatalı");
                } else if (ieq(t, "TIMESTAMP")) {
                    if (!next_int(&cur->timestamp)) FAIL("TIMESTAMP sayısı hatalı");
                } else if (ieq(t, "MAX")) {
                    if (!next_vec(cur->max, s->n_res)) FAIL("MAX için %d sayı gerekli", s->n_res);
                    has_max[idx] = 1;
                } else if (ieq(t, "ALLOC")) {
                    int v[MAX_RES];
                    if (!next_vec(v, s->n_res)) FAIL("ALLOC için %d sayı gerekli", s->n_res);
                    if (!vec_is_zero(v, s->n_res)) {
                        cur->ops[0].type = OP_REQ;
                        vec_copy(cur->ops[0].vec, v, s->n_res);
                        cur->n_ops = 1;
                        cur->has_init_alloc = 1;
                    }
                } else {
                    FAIL("bilinmeyen PROCESS seçeneği: %s", t);
                }
            }
        } else if (ieq(kw, "REQ") || ieq(kw, "REL") || ieq(kw, "WORK") ||
                   ieq(kw, "END")) {
            if (!cur) FAIL("%s komutundan önce PROCESS tanımlanmalı", kw);
            if (cur->n_ops >= MAX_OPS) FAIL("bir süreçte en fazla %d adım olabilir", MAX_OPS);
            Op *op = &cur->ops[cur->n_ops];
            memset(op, 0, sizeof *op);
            if (ieq(kw, "REQ") || ieq(kw, "REL")) {
                op->type = ieq(kw, "REQ") ? OP_REQ : OP_REL;
                if (!next_vec(op->vec, s->n_res)) FAIL("%s için %d sayı gerekli", kw, s->n_res);
                if (op->type == OP_REQ && vec_is_zero(op->vec, s->n_res))
                    FAIL("boş istek (REQ 0 ... 0) anlamsız");
            } else if (ieq(kw, "WORK")) {
                op->type = OP_WORK;
                if (!next_int(&op->amount) || op->amount < 1) FAIL("WORK için pozitif bir sayı gerekli");
            } else {
                op->type = OP_END;
            }
            cur->n_ops++;
        } else {
            FAIL("bilinmeyen komut: %s", kw);
        }
    }
#undef FAIL
    fclose(f);
    return finalize(s, has_max, err, err_len);
}

/* ---- Rastgele senaryo: platformdan bağımsız basit LCG ---- */
static unsigned rng_state;
static int rnd(int k) {
    rng_state = rng_state * 1103515245u + 12345u;
    return (int)((rng_state >> 16) % (unsigned)k);
}

void scenario_random(System *s, unsigned seed, int n_proc, int n_res) {
    int has_max[MAX_PROC] = {0};
    char err[128];

    memset(s, 0, sizeof *s);
    rng_state = seed ? seed : 1u;
    if (n_proc < 2) n_proc = 2;
    if (n_proc > MAX_PROC) n_proc = MAX_PROC;
    if (n_res < 1) n_res = 1;
    if (n_res > MAX_RES) n_res = MAX_RES;

    snprintf(s->name, sizeof s->name, "Rastgele (seed=%u, %d süreç, %d kaynak)",
             seed, n_proc, n_res);
    s->n_res = n_res;
    for (int j = 0; j < n_res; j++) {
        snprintf(s->res_names[j], NAME_LEN, "R%d", j);
        s->total[j] = 1 + rnd(3);
    }

    s->n_proc = n_proc;
    for (int i = 0; i < n_proc; i++) {
        Process *p = &s->p[i];
        int held[MAX_RES] = {0};
        snprintf(p->name, NAME_LEN, "P%d", i);
        p->priority = 1 + rnd(3);
        p->timestamp = i;

        int steps = 2 + rnd(3);
        for (int k = 0; k < steps; k++) {
            int j = rnd(n_res);
            if (held[j] >= s->total[j]) continue;
            int room = s->total[j] - held[j];
            int amt = 1 + rnd(room < 2 ? room : 2);

            Op *op = &p->ops[p->n_ops++];
            op->type = OP_REQ;
            op->vec[j] = amt;
            held[j] += amt;

            op = &p->ops[p->n_ops++];
            op->type = OP_WORK;
            op->amount = 1 + rnd(3);

            if (rnd(4) == 0) {
                op = &p->ops[p->n_ops++];
                op->type = OP_REL;
                op->vec[j] = 1;
                held[j] -= 1;
            }
        }
        p->ops[p->n_ops++].type = OP_END;
    }
    finalize(s, has_max, err, (int)sizeof err);
}
