/* detection.c - Deadlock tespiti: tespit algoritması + wait-for graph */
#include "algorithms.h"

int detect_deadlock(int n, int m, const int avail[MAX_RES],
                    int alloc[MAX_PROC][MAX_RES], int req[MAX_PROC][MAX_RES],
                    const int active[MAX_PROC], int deadlocked[MAX_PROC]) {
    int work[MAX_RES];
    int finish[MAX_PROC];

    vec_copy(work, avail, m);

    /* Hiç kaynak tutmayan ya da artık aktif olmayan süreç kimseyi
       bekletemez; baştan "bitti" sayılır. */
    for (int i = 0; i < n; i++)
        finish[i] = !active[i] || vec_is_zero(alloc[i], m);

    int progressed = 1;
    while (progressed) {
        progressed = 0;
        for (int i = 0; i < n; i++) {
            if (!finish[i] && vec_leq(req[i], work, m)) {
                /* Pi'nin isteği karşılanabilir: bitip kaynaklarını
                   bırakacağını iyimser biçimde varsayıyoruz. */
                vec_add(work, alloc[i], m);
                finish[i] = 1;
                progressed = 1;
            }
        }
    }

    int count = 0;
    for (int i = 0; i < n; i++) {
        deadlocked[i] = !finish[i];
        count += deadlocked[i];
    }
    return count;
}

void build_wait_for_graph(int n, int m, int alloc[MAX_PROC][MAX_RES],
                          int req[MAX_PROC][MAX_RES],
                          int wfg[MAX_PROC][MAX_PROC]) {
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++) wfg[i][k] = 0;

    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            if (req[i][j] == 0) continue;
            for (int k = 0; k < n; k++)
                if (k != i && alloc[k][j] > 0) wfg[i][k] = 1;
        }
}

/* DFS renkleri: 0 = beyaz (ziyaret edilmedi), 1 = gri (yığında),
   2 = siyah (bitti). Gri bir düğüme kenar = geri kenar = döngü. */
static int dfs(int u, int n, int wfg[MAX_PROC][MAX_PROC], int color[],
               int parent[], int cycle[]) {
    color[u] = 1;
    for (int v = 0; v < n; v++) {
        if (!wfg[u][v]) continue;
        if (color[v] == 1) {
            /* Döngü bulundu: v -> ... -> u -> v. Ebeveyn zincirini izle. */
            int len = 0, x = u;
            int tmp[MAX_PROC];
            while (x != v) {
                tmp[len++] = x;
                x = parent[x];
            }
            tmp[len++] = v;
            for (int k = 0; k < len; k++) cycle[k] = tmp[len - 1 - k];
            return len;
        }
        if (color[v] == 0) {
            parent[v] = u;
            int len = dfs(v, n, wfg, color, parent, cycle);
            if (len) return len;
        }
    }
    color[u] = 2;
    return 0;
}

int find_cycle(int n, int wfg[MAX_PROC][MAX_PROC], int cycle[MAX_PROC]) {
    int color[MAX_PROC] = {0};
    int parent[MAX_PROC];
    for (int i = 0; i < n; i++) parent[i] = -1;

    for (int s = 0; s < n; s++) {
        if (color[s] != 0) continue;
        int len = dfs(s, n, wfg, color, parent, cycle);
        if (len) return len;
    }
    return 0;
}
