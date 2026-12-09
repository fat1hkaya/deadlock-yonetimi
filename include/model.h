/*
 * model.h - Sistemin veri modeli
 *
 * Simülasyon, işletim sistemindeki süreçleri (process) ve çok örnekli
 * kaynakları (ör. 3 adet yazıcı, 5 adet bellek bloğu) modeller.
 *
 * Silberschatz'ın gösterimi kullanılır:
 *   Available[j]     : j tipindeki boş kaynak sayısı
 *   Max[i][j]        : Pi'nin j tipinden en fazla isteyebileceği miktar
 *   Allocation[i][j] : Pi'nin şu an tuttuğu j tipi kaynak
 *   Need[i][j]       : Max - Allocation (Banker's için)
 *   Request[i][j]    : Pi'nin bekleyen (karşılanmamış) isteği
 */
#ifndef MODEL_H
#define MODEL_H

#include <stddef.h>

#define MAX_PROC 16
#define MAX_RES 8
#define MAX_OPS 64
#define NAME_LEN 32 /* bayt; Türkçe harfler UTF-8'de 2 bayt tutar */

/* Bir sürecin betiğindeki (script) tek bir adım */
typedef enum {
    OP_REQ,  /* kaynak iste:   REQ 1 0 2  */
    OP_REL,  /* kaynak bırak:  REL 1 0 0  */
    OP_WORK, /* n tick çalış:  WORK 3     */
    OP_END   /* her şeyi bırak ve bitir    */
} OpType;

typedef struct {
    OpType type;
    int vec[MAX_RES]; /* REQ/REL için kaynak vektörü */
    int amount;       /* WORK için tick sayısı        */
} Op;

typedef enum {
    PS_READY,    /* çalışabilir                       */
    PS_WAITING,  /* bir kaynak isteği için bloklandı  */
    PS_FINISHED, /* başarıyla bitti                   */
    PS_ABORTED   /* kurtarma sırasında sonlandırıldı  */
} ProcState;

typedef struct {
    /* --- senaryodan gelen sabit bilgiler --- */
    char name[NAME_LEN];
    int priority;  /* büyük sayı = daha önemli süreç               */
    int timestamp; /* Wait-Die / Wound-Wait için: küçük = daha yaşlı */
    int max[MAX_RES];
    Op ops[MAX_OPS];
    int n_ops;
    int has_init_alloc; /* ops[0] başlangıç tahsisi mi? */

    /* --- çalışma zamanı durumu --- */
    ProcState state;
    int pc;        /* sıradaki adımın indeksi                 */
    int work_left; /* WORK adımında kalan tick                */
    int delay;     /* geri sarmadan sonra bekleme (backoff)   */
    int alloc[MAX_RES];
    int request[MAX_RES]; /* bekleyen istek (WAITING iken)    */

    /* --- istatistikler --- */
    int wait_ticks;
    int rollbacks;
    int finish_tick;
} Process;

typedef struct {
    char name[128];
    int n_proc;
    int n_res;
    char res_names[MAX_RES][NAME_LEN];
    int total[MAX_RES];
    int available[MAX_RES];
    Process p[MAX_PROC];
} System;

/* ---- vektör yardımcıları ---- */
int vec_leq(const int *a, const int *b, int n);  /* a <= b (her eleman) */
int vec_is_zero(const int *a, int n);
void vec_add(int *dst, const int *src, int n);
void vec_sub(int *dst, const int *src, int n);
void vec_copy(int *dst, const int *src, int n);
void vec_zero(int *a, int n);

/* UTF-8 karakterini ortadan bölmeden kopyalar (Türkçe adlar için) */
void str_copy_utf8(char *dst, size_t size, const char *src);

/* ---- sistem yardımcıları ---- */
void sys_compute_need(const System *s, int need[MAX_PROC][MAX_RES]);
void sys_alloc_matrix(const System *s, int alloc[MAX_PROC][MAX_RES]);
void sys_request_matrix(const System *s, int req[MAX_PROC][MAX_RES]);
void sys_release_all(System *s, int i);
void sys_reset(System *s); /* senaryoyu başlangıç durumuna getirir */
int sys_check_invariant(const System *s); /* Available + ΣAlloc == Total ? */
int proc_is_active(const Process *p);
const char *state_name(ProcState st);

#endif
