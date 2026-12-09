/*
 * recovery.c - Deadlock'tan kurtarma: kurban seçimi
 *
 * Deadlock'taki süreçlerden "en ucuz" olanı kurban seçilir:
 *   maliyet = öncelik*10 + ilerleme(pc)*2 + tutulan kaynak + geri sarma*15
 *
 *  - Düşük öncelikli süreç tercih edilir (önemli işler korunur).
 *  - Az ilerlemiş süreç tercih edilir (kaybedilen iş az olur).
 *  - Az kaynak tutan süreç tercih edilir.
 *  - Daha önce çok kez kurban seçilen süreç pahalılaşır; böylece aynı
 *    süreç sürekli kurban olmaz (STARVATION ÖNLEMİ).
 * Eşitlikte en genç süreç (büyük timestamp) seçilir.
 */
#include "algorithms.h"

int recovery_cost(const System *s, int i) {
    const Process *p = &s->p[i];
    int held = 0;
    for (int j = 0; j < s->n_res; j++) held += p->alloc[j];
    return p->priority * 10 + p->pc * 2 + held + p->rollbacks * 15;
}

int recovery_choose_victim(const System *s, const int deadlocked[MAX_PROC]) {
    int best = -1, best_cost = 0;
    for (int i = 0; i < s->n_proc; i++) {
        if (!deadlocked[i]) continue;
        int c = recovery_cost(s, i);
        if (best < 0 || c < best_cost ||
            (c == best_cost && s->p[i].timestamp > s->p[best].timestamp)) {
            best = i;
            best_cost = c;
        }
    }
    return best;
}
