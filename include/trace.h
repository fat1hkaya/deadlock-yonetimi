/* trace.h - Simülasyonun JSON iz (trace) çıktısı; görselleştirici bunu okur */
#ifndef TRACE_H
#define TRACE_H

#include <stdio.h>
#include "model.h"
#include "simulator.h"

#define EVENT_MSG_LEN 1536 /* 16 uzun süreç adı içeren DEADLOCK mesajı sığar */

typedef struct {
    char type[16]; /* GRANT, WAIT, RELEASE, FINISH, DEADLOCK, VICTIM, ... */
    int proc;      /* ilgili süreç, yoksa -1                               */
    char msg[EVENT_MSG_LEN];
} Event;

/* JSON dizesi yazar: tırnak, ters eğik çizgi ve kontrol karakterleri
   kaçışlanır. Karşılaştırma dosyası da bunu kullanır. */
void trace_json_str(FILE *f, const char *s);

void trace_begin(FILE *f, const System *s, const SimConfig *cfg);
void trace_tick(FILE *f, const System *snap, int tick, const Event *ev,
                int n_ev, const int deadlocked[MAX_PROC],
                const int cycle[MAX_PROC], int cycle_len, int first);
void trace_end(FILE *f, const SimMetrics *m);

#endif
