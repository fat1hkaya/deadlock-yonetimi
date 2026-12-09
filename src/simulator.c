/*
 * simulator.c - Zaman adımlı deadlock simülatörü ve stratejiler
 *
 * Bir tick'in akışı:
 *   1) Her aktif süreç sırayla betiğindeki adımı dener
 *      (REQ isteğine stratejiye göre karar verilir).
 *   2) Bekleyen süreçlerin bekleme süreleri artırılır.
 *   3) Tespit algoritması çalışır; deadlock varsa kurtarma yapılır.
 *   4) Durum JSON iz dosyasına yazılır.
 */
#include <stdarg.h>
#include <string.h>

#include "algorithms.h"
#include "simulator.h"
#include "trace.h"

#define MAX_EVENTS_PER_TICK 128
#define MAX_BACKOFF 4
/* Livelock önlemi: bu kadar kez geri sarılmış bir süreç yine kurban
   seçilirse artık geri sarılmaz, sonlandırılır. Aksi hâlde aynı süreçler
   sürekli geri sarılıp aynı deadlock'a tekrar tekrar girebilir. */
#define MAX_VICTIM_ROLLBACKS 3

typedef struct {
    System *s;
    const SimConfig *cfg;
    SimMetrics *m;
    int tick;
    Event ev[MAX_EVENTS_PER_TICK];
    int n_ev;
} Ctx;

/* ------------------------------------------------------------------ */
/* Yardımcılar                                                        */
/* ------------------------------------------------------------------ */

static void emit(Ctx *c, const char *type, int proc, const char *fmt, ...) {
    char raw[EVENT_MSG_LEN * 2], buf[EVENT_MSG_LEN];
    va_list ap;
    va_start(ap, fmt);
    vsnprintf(raw, sizeof raw, fmt, ap);
    va_end(ap);
    /* Mesaj yine de uzunsa Türkçe bir harfin ortasından kesilmesin:
       JSON'a geçersiz UTF-8 yazılmasın. */
    str_copy_utf8(buf, sizeof buf, raw);

    if (c->cfg->verbose) printf("[t=%3d] %-9s %s\n", c->tick, type, buf);

    if (c->n_ev < MAX_EVENTS_PER_TICK) {
        Event *e = &c->ev[c->n_ev++];
        snprintf(e->type, sizeof e->type, "%s", type);
        e->proc = proc;
        str_copy_utf8(e->msg, sizeof e->msg, buf);
    }
}

/* buf'a güvenli ekleme: off hiçbir zaman sz'yi aşmaz (snprintf'in dönüş
   değeri kesilmiş uzunluğu değil istenen uzunluğu verir; doğrudan
   off'a eklenirse sz - off işaretsiz olarak taşar). */
static void sappend(char *buf, size_t sz, size_t *off, const char *fmt, ...) {
    if (*off >= sz) return;
    va_list ap;
    va_start(ap, fmt);
    int r = vsnprintf(buf + *off, sz - *off, fmt, ap);
    va_end(ap);
    if (r < 0) return;
    *off = (*off + (size_t)r < sz) ? *off + (size_t)r : sz - 1;
}

/* (1,0,2) biçiminde vektör yazar */
static const char *vstr(const int *v, int n, char *buf, size_t sz) {
    size_t off = 0;
    off += (size_t)snprintf(buf + off, sz - off, "(");
    for (int j = 0; j < n && off < sz; j++)
        off += (size_t)snprintf(buf + off, sz - off, "%s%d", j ? "," : "", v[j]);
    if (off < sz) snprintf(buf + off, sz - off, ")");
    return buf;
}

#define PN(i) (c->s->p[(i)].name)

static void finish_proc(Ctx *c, int i) {
    Process *p = &c->s->p[i];
    sys_release_all(c->s, i);
    p->state = PS_FINISHED;
    p->finish_tick = c->tick;
    c->m->finished++;
    emit(c, "FINISH", i, "%s işini bitirdi ve tüm kaynaklarını bıraktı", PN(i));
}

static void abort_proc(Ctx *c, int i, const char *why) {
    Process *p = &c->s->p[i];
    char b[64];
    vstr(p->alloc, c->s->n_res, b, sizeof b);
    sys_release_all(c->s, i);
    p->state = PS_ABORTED;
    p->finish_tick = c->tick;
    c->m->aborted++;
    emit(c, "ABORT", i, "%s sonlandırıldı (%s); %s kaynakları sisteme döndü",
         PN(i), why, b);
}

/* Geri sarma: süreç tüm kaynaklarını bırakır ve betiğinin başına döner.
   Kısa bir bekleme (backoff) ile hemen aynı çakışmaya girmesi önlenir. */
static void rollback(Ctx *c, int i, const char *why) {
    Process *p = &c->s->p[i];
    char b[64];
    vstr(p->alloc, c->s->n_res, b, sizeof b);
    sys_release_all(c->s, i);
    p->state = PS_READY;
    p->pc = 0;
    p->work_left = 0;
    p->rollbacks++;
    p->delay = p->rollbacks < MAX_BACKOFF ? p->rollbacks : MAX_BACKOFF;
    c->m->rollbacks++;
    emit(c, "ROLLBACK", i,
         "%s geri sarıldı (%s): %s kaynakları geri alındı, %d tick sonra "
         "baştan başlayacak",
         PN(i), why, b, p->delay);
}

static void grant(Ctx *c, int i, const int *req) {
    Process *p = &c->s->p[i];
    char b[64];
    vec_sub(c->s->available, req, c->s->n_res);
    vec_add(p->alloc, req, c->s->n_res);
    vec_zero(p->request, c->s->n_res);
    p->state = PS_READY;
    p->pc++;
    emit(c, "GRANT", i, "%s isteği %s karşılandı", PN(i),
         vstr(req, c->s->n_res, b, sizeof b));
}

static void wait_on(Ctx *c, int i, const int *req, const char *reason) {
    Process *p = &c->s->p[i];
    if (p->state != PS_WAITING) {
        char b[64];
        emit(c, "WAIT", i, "%s %s istiyor ama bekliyor: %s", PN(i),
             vstr(req, c->s->n_res, b, sizeof b), reason);
    }
    p->state = PS_WAITING;
    vec_copy(p->request, req, c->s->n_res);
}

/* İsteğin karşılanamadığı kaynak tiplerini tutan diğer süreçler */
static int shortage_holders(Ctx *c, int i, const int *req,
                            int holders[MAX_PROC]) {
    System *s = c->s;
    int n = 0;
    for (int k = 0; k < s->n_proc; k++) {
        if (k == i || !proc_is_active(&s->p[k])) continue;
        for (int j = 0; j < s->n_res; j++) {
            if (req[j] > s->available[j] && s->p[k].alloc[j] > 0) {
                holders[n++] = k;
                break;
            }
        }
    }
    return n;
}

/* ------------------------------------------------------------------ */
/* Stratejiler: bir kaynak isteğine ne olacağına karar verir           */
/* ------------------------------------------------------------------ */

static void strat_detect(Ctx *c, int i, const int *req) {
    /* Hiçbir önlem yok: kaynak boşsa ver, değilse beklet. Deadlock
       oluşursa tespit algoritması yakalayacak. */
    if (vec_leq(req, c->s->available, c->s->n_res))
        grant(c, i, req);
    else
        wait_on(c, i, req, "yeterli boş kaynak yok");
}

static void strat_banker(Ctx *c, int i, const int *req) {
    System *s = c->s;
    int n = s->n_proc, m = s->n_res;
    int avail[MAX_RES], alloc[MAX_PROC][MAX_RES], need[MAX_PROC][MAX_RES];

    vec_copy(avail, s->available, m);
    sys_alloc_matrix(s, alloc);
    sys_compute_need(s, need);
    /* Bitmiş/sonlandırılmış süreçlerin artık bir ihtiyacı yoktur */
    for (int k = 0; k < n; k++)
        if (!proc_is_active(&s->p[k])) vec_zero(need[k], m);

    BankerResult r = banker_request(n, m, i, req, avail, alloc, need);
    switch (r) {
    case BANKER_GRANT:
        grant(c, i, req);
        break;
    case BANKER_WAIT_AVAIL:
        wait_on(c, i, req, "yeterli boş kaynak yok");
        break;
    case BANKER_WAIT_UNSAFE:
        if (s->p[i].state != PS_WAITING) {
            char b[64];
            c->m->unsafe_waits++;
            emit(c, "UNSAFE", i,
                 "Banker: %s'e %s verilirse sistem GÜVENSİZ duruma geçer, "
                 "istek erteleniyor",
                 PN(i), vstr(req, m, b, sizeof b));
        }
        wait_on(c, i, req, "verilirse durum güvensiz olur (Banker)");
        break;
    case BANKER_INVALID:
        abort_proc(c, i, "istek beyan edilen Max değerini aşıyor");
        break;
    }
}

/* Daha yaşlı ve BEKLEYEN bir süreç, i'nin istediği kaynak tipini bekliyorsa
   ve ikisinin isteği birden karşılanamıyorsa o yaşlı süreci döndürür.
   Bu "yaşlıya öncelik" kuralı olmadan, serbest kalan kaynağı her seferinde
   başka bir genç süreç kapabilir ve en yaşlı süreç hiç ilerleyemez
   (starvation). */
static int older_waiter_conflict(Ctx *c, int i, const int *req) {
    System *s = c->s;
    for (int k = 0; k < s->n_proc; k++) {
        const Process *q = &s->p[k];
        if (k == i || q->state != PS_WAITING) continue;
        if (q->timestamp >= s->p[i].timestamp) continue;
        for (int j = 0; j < s->n_res; j++)
            if (req[j] > 0 && q->request[j] > 0 &&
                req[j] + q->request[j] > s->available[j])
                return k;
    }
    return -1;
}

static void strat_wait_die(Ctx *c, int i, const int *req) {
    System *s = c->s;

    int older = older_waiter_conflict(c, i, req);
    if (older >= 0) {
        if (vec_is_zero(s->p[i].alloc, s->n_res)) {
            /* Hiçbir şey tutmuyorsa kimseyi bekletemez: beklemesi güvenli */
            wait_on(c, i, req, "Wait-Die: daha yaşlı bir süreç bu kaynağı bekliyor");
        } else {
            c->m->deaths++;
            emit(c, "DIE", i,
                 "Wait-Die: %s (ts=%d), daha yaşlı %s'in (ts=%d) beklediği "
                 "kaynağı istiyor -> ÖLÜR",
                 PN(i), s->p[i].timestamp, PN(older), s->p[older].timestamp);
            rollback(c, i, "Wait-Die, aynı timestamp ile yeniden");
        }
        return;
    }

    if (vec_leq(req, s->available, s->n_res)) {
        grant(c, i, req);
        return;
    }
    /* Kaynağı tutanların hepsinden YAŞLIYSAM beklerim, değilsem ölürüm.
       Böylece bekleme kenarları hep yaşlı -> genç yönünde olur ve
       wait-for graph'ta döngü (yani deadlock) oluşamaz. */
    int holders[MAX_PROC];
    int nh = shortage_holders(c, i, req, holders);
    int younger_than = -1;
    for (int k = 0; k < nh; k++)
        if (s->p[i].timestamp > s->p[holders[k]].timestamp) {
            younger_than = holders[k];
            break;
        }

    if (younger_than < 0) {
        wait_on(c, i, req, "Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir");
    } else {
        int k = younger_than;
        char why[96];
        c->m->deaths++;
        emit(c, "DIE", i,
             "Wait-Die: %s (ts=%d), kaynağı tutan %s'den (ts=%d) genç -> ÖLÜR",
             PN(i), s->p[i].timestamp, PN(k), s->p[k].timestamp);
        snprintf(why, sizeof why, "Wait-Die, aynı timestamp ile yeniden");
        rollback(c, i, why);
    }
}

static void strat_wound_wait(Ctx *c, int i, const int *req) {
    System *s = c->s;
    if (vec_leq(req, s->available, s->n_res)) {
        grant(c, i, req);
        return;
    }
    /* Yaşlı süreç, kaynağı tutan genç süreçleri "yaralar" (geri sarar);
       genç süreç ise yaşlıyı bekler. Bekleme kenarları hep genç -> yaşlı. */
    int holders[MAX_PROC];
    int nh = shortage_holders(c, i, req, holders);
    for (int k = 0; k < nh; k++) {
        int h = holders[k];
        if (s->p[h].timestamp > s->p[i].timestamp) {
            c->m->wounds++;
            emit(c, "WOUND", h,
                 "Wound-Wait: yaşlı %s (ts=%d), genç %s'i (ts=%d) YARALADI",
                 PN(i), s->p[i].timestamp, PN(h), s->p[h].timestamp);
            rollback(c, h, "Wound-Wait yarası");
        }
    }
    if (vec_leq(req, s->available, s->n_res))
        grant(c, i, req);
    else
        wait_on(c, i, req, "Wound-Wait: daha yaşlı süreci bekliyor");
}

static void handle_request(Ctx *c, int i, const int *req) {
    System *s = c->s;
    Process *p = &s->p[i];

    /* Hiçbir strateji beyan edilen Max'ı aşan isteğe izin vermez */
    int after[MAX_RES];
    vec_copy(after, p->alloc, s->n_res);
    vec_add(after, req, s->n_res);
    if (!vec_leq(after, p->max, s->n_res)) {
        abort_proc(c, i, "istek beyan edilen Max değerini aşıyor");
        return;
    }

    switch (c->cfg->strategy) {
    case STRAT_DETECT: strat_detect(c, i, req); break;
    case STRAT_BANKER: strat_banker(c, i, req); break;
    case STRAT_WAIT_DIE: strat_wait_die(c, i, req); break;
    case STRAT_WOUND_WAIT: strat_wound_wait(c, i, req); break;
    default: strat_detect(c, i, req); break;
    }
}

/* ------------------------------------------------------------------ */
/* Bir sürecin bir tick'lik adımı                                      */
/* ------------------------------------------------------------------ */

static void step(Ctx *c, int i) {
    System *s = c->s;
    Process *p = &s->p[i];

    if (!proc_is_active(p)) return;
    if (p->delay > 0) { /* geri sarmadan sonra bekleme */
        p->delay--;
        return;
    }
    if (p->pc >= p->n_ops) {
        finish_proc(c, i);
        return;
    }

    Op *op = &p->ops[p->pc];
    switch (op->type) {
    case OP_REQ:
        handle_request(c, i, op->vec);
        break;
    case OP_REL: {
        int r[MAX_RES];
        char b[64];
        for (int j = 0; j < s->n_res; j++)
            r[j] = op->vec[j] < p->alloc[j] ? op->vec[j] : p->alloc[j];
        vec_sub(p->alloc, r, s->n_res);
        vec_add(s->available, r, s->n_res);
        p->pc++;
        emit(c, "RELEASE", i, "%s %s kaynaklarını bıraktı", PN(i),
             vstr(r, s->n_res, b, sizeof b));
        break;
    }
    case OP_WORK:
        if (p->work_left == 0) p->work_left = op->amount;
        p->work_left--;
        if (p->work_left == 0) p->pc++;
        break;
    case OP_END:
        finish_proc(c, i);
        return;
    }

    if (proc_is_active(p) && p->state == PS_READY && p->pc >= p->n_ops)
        finish_proc(c, i);
}

/* ------------------------------------------------------------------ */
/* Tespit ve kurtarma                                                  */
/* ------------------------------------------------------------------ */

static int detect(System *s, int deadlocked[MAX_PROC]) {
    int alloc[MAX_PROC][MAX_RES], req[MAX_PROC][MAX_RES], active[MAX_PROC];
    sys_alloc_matrix(s, alloc);
    sys_request_matrix(s, req);
    for (int i = 0; i < s->n_proc; i++) active[i] = proc_is_active(&s->p[i]);
    return detect_deadlock(s->n_proc, s->n_res, s->available, alloc, req,
                           active, deadlocked);
}

static int wfg_cycle(System *s, int cycle[MAX_PROC]) {
    int alloc[MAX_PROC][MAX_RES], req[MAX_PROC][MAX_RES];
    int wfg[MAX_PROC][MAX_PROC];
    sys_alloc_matrix(s, alloc);
    sys_request_matrix(s, req);
    build_wait_for_graph(s->n_proc, s->n_res, alloc, req, wfg);
    return find_cycle(s->n_proc, wfg, cycle);
}

static void recover(Ctx *c, int deadlocked[MAX_PROC]) {
    System *s = c->s;
    for (int guard = 0; guard < MAX_PROC; guard++) {
        int v = recovery_choose_victim(s, deadlocked);
        if (v < 0) break;

        const Process *p = &s->p[v];
        c->m->victims++;
        emit(c, "VICTIM", v,
             "Kurban seçildi: %s (maliyet=%d; öncelik=%d, ilerleme=%d, "
             "önceki geri sarma=%d)",
             PN(v), recovery_cost(s, v), p->priority, p->pc, p->rollbacks);

        if (c->cfg->recovery == RECOVER_ABORT)
            abort_proc(c, v, "deadlock kurbanı");
        else if (p->rollbacks >= MAX_VICTIM_ROLLBACKS) {
            char why[96];
            snprintf(why, sizeof why,
                     "%d kez geri sarıldı, livelock önlemi olarak", p->rollbacks);
            abort_proc(c, v, why);
        } else
            rollback(c, v, "deadlock kurbanı");

        if (detect(s, deadlocked) == 0) {
            emit(c, "RESOLVED", -1, "Deadlock çözüldü");
            return;
        }
    }
}

static void describe_deadlock(Ctx *c, const int deadlocked[MAX_PROC],
                              const int cycle[MAX_PROC], int clen) {
    /* En kötü durum: MAX_PROC ad * (NAME_LEN + ayraç) -> 1024 yeter */
    char set[1024] = "", cyc[1024] = "";
    size_t off = 0;
    for (int i = 0; i < c->s->n_proc; i++)
        if (deadlocked[i])
            sappend(set, sizeof set, &off, "%s%s", off ? ", " : "", PN(i));
    off = 0;
    for (int k = 0; k < clen; k++)
        sappend(cyc, sizeof cyc, &off, "%s -> ", PN(cycle[k]));
    if (clen) sappend(cyc, sizeof cyc, &off, "%s", PN(cycle[0]));
    emit(c, "DEADLOCK", -1, "DEADLOCK tespit edildi! Kilitlenen süreçler: {%s}%s%s",
         set, clen ? "  Döngü: " : "", cyc);
}

/* ------------------------------------------------------------------ */
/* Ana döngü                                                           */
/* ------------------------------------------------------------------ */

void sim_default_config(SimConfig *cfg) {
    cfg->strategy = STRAT_DETECT;
    cfg->recovery = RECOVER_ROLLBACK;
    cfg->detect_interval = 1;
    cfg->max_ticks = 500;
    cfg->verbose = 1;
    cfg->trace = NULL;
}

int sim_run(System *s, const SimConfig *cfg, SimMetrics *out) {
    static System snap; /* iz için kurtarma öncesi durumun kopyası */
    static Ctx c;       /* olay tamponu büyük: yığın yerine statik bellek */
    memset(&c, 0, sizeof c);
    memset(out, 0, sizeof *out);
    c.s = s;
    c.cfg = cfg;
    c.m = out;
    out->invariant_ok = 1;

    int interval = cfg->detect_interval > 0 ? cfg->detect_interval : 1;
    int none[MAX_PROC] = {0}, cycle[MAX_PROC];

    sys_reset(s);
    if (cfg->trace) {
        trace_begin(cfg->trace, s, cfg);
        trace_tick(cfg->trace, s, 0, NULL, 0, none, cycle, 0, 1);
    }

    int tick;
    for (tick = 1; tick <= cfg->max_ticks; tick++) {
        c.tick = tick;
        c.n_ev = 0;

        /* 1) Süreçler sırayla çalışır */
        for (int i = 0; i < s->n_proc; i++) step(&c, i);

        /* 2) Bekleme istatistikleri */
        for (int i = 0; i < s->n_proc; i++)
            if (s->p[i].state == PS_WAITING) {
                s->p[i].wait_ticks++;
                out->total_wait++;
            }

        /* 3) Tespit. Banker/Wait-Die/Wound-Wait'te de doğrulama amacıyla
              her tick çalışır: bu stratejilerde deadlock HİÇ görülmemeli. */
        int deadlocked[MAX_PROC] = {0};
        int n_dead = 0;
        int clen = wfg_cycle(s, cycle);
        if (cfg->strategy != STRAT_DETECT || tick % interval == 0)
            n_dead = detect(s, deadlocked);

        /* İz için kurtarma ÖNCESİ durum saklanır: recover() hem sistemi
           hem de deadlocked[] dizisini değiştirir. */
        snap = *s;
        int dead_snap[MAX_PROC];
        memcpy(dead_snap, deadlocked, sizeof dead_snap);
        if (n_dead > 0) {
            out->deadlocks++;
            describe_deadlock(&c, deadlocked, cycle, clen);
            if (cfg->strategy != STRAT_DETECT)
                emit(&c, "ERROR", -1,
                     "BEKLENMEYEN: bu strateji deadlock'a izin vermemeliydi");
            recover(&c, deadlocked);
        } else if (clen > 0 && cfg->verbose > 1) {
            emit(&c, "INFO", -1,
                 "Wait-for graph'ta döngü var ama deadlock yok (çok örnekli "
                 "kaynak; döngüdeki biri yine de ilerleyebilir)");
        }

        if (!sys_check_invariant(s)) out->invariant_ok = 0;

        if (cfg->trace)
            trace_tick(cfg->trace, &snap, tick, c.ev, c.n_ev, dead_snap,
                       cycle, clen, 0);

        int active = 0;
        for (int i = 0; i < s->n_proc; i++) active += proc_is_active(&s->p[i]);
        if (!active) break;
    }

    out->ticks = tick > cfg->max_ticks ? cfg->max_ticks : tick;
    for (int i = 0; i < s->n_proc; i++)
        if (proc_is_active(&s->p[i])) out->timed_out = 1;

    if (cfg->trace) trace_end(cfg->trace, out);
    return out->timed_out ? 1 : 0;
}

/* ------------------------------------------------------------------ */
/* İsimler                                                             */
/* ------------------------------------------------------------------ */

static const char *KEYS[STRAT_COUNT] = {"detect", "banker", "waitdie",
                                        "woundwait"};

const char *strategy_name(Strategy st) {
    switch (st) {
    case STRAT_DETECT: return "Tespit + Kurtarma (önlem yok)";
    case STRAT_BANKER: return "Banker's Algorithm (kaçınma)";
    case STRAT_WAIT_DIE: return "Wait-Die (önleme)";
    case STRAT_WOUND_WAIT: return "Wound-Wait (önleme)";
    default: return "?";
    }
}

const char *strategy_key(Strategy st) {
    return ((int)st >= 0 && (int)st < STRAT_COUNT) ? KEYS[st] : "?";
}

int parse_strategy(const char *str, Strategy *out) {
    for (int k = 0; k < STRAT_COUNT; k++)
        if (strcmp(str, KEYS[k]) == 0) {
            *out = (Strategy)k;
            return 1;
        }
    return 0;
}

const char *recovery_name(RecoveryMode r) {
    return r == RECOVER_ABORT ? "abort" : "rollback";
}

int parse_recovery(const char *str, RecoveryMode *out) {
    if (strcmp(str, "rollback") == 0) { *out = RECOVER_ROLLBACK; return 1; }
    if (strcmp(str, "abort") == 0) { *out = RECOVER_ABORT; return 1; }
    return 0;
}
