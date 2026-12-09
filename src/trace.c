/* trace.c - JSON iz yazıcı (harici kütüphane kullanmadan) */
#include "trace.h"

#define json_str trace_json_str

void trace_json_str(FILE *f, const char *s) {
    fputc('"', f);
    for (; *s; s++) {
        unsigned char c = (unsigned char)*s;
        if (c == '"' || c == '\\') { fputc('\\', f); fputc(c, f); }
        else if (c == '\n') fputs("\\n", f);
        else if (c < 0x20) fprintf(f, "\\u%04x", c);
        else fputc(c, f);
    }
    fputc('"', f);
}

static void json_vec(FILE *f, const int *v, int n) {
    fputc('[', f);
    for (int j = 0; j < n; j++) fprintf(f, "%s%d", j ? "," : "", v[j]);
    fputc(']', f);
}

void trace_begin(FILE *f, const System *s, const SimConfig *cfg) {
    fputs("{\n\"type\":\"trace\",\n\"scenario\":", f);
    json_str(f, s->name);
    fputs(",\n\"strategy\":", f);
    json_str(f, strategy_key(cfg->strategy));
    fputs(",\n\"strategyName\":", f);
    json_str(f, strategy_name(cfg->strategy));
    fputs(",\n\"recovery\":", f);
    json_str(f, recovery_name(cfg->recovery));

    fputs(",\n\"resources\":[", f);
    for (int j = 0; j < s->n_res; j++) {
        fprintf(f, "%s{\"name\":", j ? "," : "");
        json_str(f, s->res_names[j]);
        fprintf(f, ",\"total\":%d}", s->total[j]);
    }
    fputs("],\n\"processes\":[", f);
    for (int i = 0; i < s->n_proc; i++) {
        const Process *p = &s->p[i];
        fprintf(f, "%s\n {\"name\":", i ? "," : "");
        json_str(f, p->name);
        fprintf(f, ",\"priority\":%d,\"timestamp\":%d,\"max\":", p->priority,
                p->timestamp);
        json_vec(f, p->max, s->n_res);
        fprintf(f, ",\"ops\":%d}", p->n_ops);
    }
    fputs("],\n\"ticks\":[", f);
}

void trace_tick(FILE *f, const System *snap, int tick, const Event *ev,
                int n_ev, const int deadlocked[MAX_PROC],
                const int cycle[MAX_PROC], int cycle_len, int first) {
    int n = snap->n_proc, m = snap->n_res;
    fprintf(f, "%s\n{\"tick\":%d,\"available\":", first ? "" : ",", tick);
    json_vec(f, snap->available, m);

    fputs(",\"alloc\":[", f);
    for (int i = 0; i < n; i++) {
        if (i) fputc(',', f);
        json_vec(f, snap->p[i].alloc, m);
    }
    fputs("],\"request\":[", f);
    for (int i = 0; i < n; i++) {
        int zero[MAX_RES] = {0};
        if (i) fputc(',', f);
        json_vec(f, snap->p[i].state == PS_WAITING ? snap->p[i].request : zero,
                 m);
    }
    fputs("],\"state\":[", f);
    for (int i = 0; i < n; i++) {
        if (i) fputc(',', f);
        json_str(f, state_name(snap->p[i].state));
    }
    fputs("],\"pc\":[", f);
    for (int i = 0; i < n; i++) fprintf(f, "%s%d", i ? "," : "", snap->p[i].pc);
    fputs("],\"rollbacks\":[", f);
    for (int i = 0; i < n; i++)
        fprintf(f, "%s%d", i ? "," : "", snap->p[i].rollbacks);
    fputs("],\"deadlocked\":", f);
    json_vec(f, deadlocked, n);
    fputs(",\"cycle\":", f);
    json_vec(f, cycle, cycle_len);

    fputs(",\"events\":[", f);
    for (int k = 0; k < n_ev; k++) {
        fprintf(f, "%s{\"type\":", k ? "," : "");
        json_str(f, ev[k].type);
        fprintf(f, ",\"proc\":%d,\"msg\":", ev[k].proc);
        json_str(f, ev[k].msg);
        fputc('}', f);
    }
    fputs("]}", f);
}

void trace_end(FILE *f, const SimMetrics *m) {
    fprintf(f,
            "\n],\n\"metrics\":{\"ticks\":%d,\"finished\":%d,\"aborted\":%d,"
            "\"deadlocks\":%d,\"victims\":%d,\"rollbacks\":%d,\"deaths\":%d,"
            "\"wounds\":%d,\"unsafeWaits\":%d,\"totalWait\":%d,"
            "\"timedOut\":%d,\"invariantOk\":%d}\n}\n",
            m->ticks, m->finished, m->aborted, m->deadlocks, m->victims,
            m->rollbacks, m->deaths, m->wounds, m->unsafe_waits, m->total_wait,
            m->timed_out, m->invariant_ok);
}
