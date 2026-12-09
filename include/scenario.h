/*
 * scenario.h - Senaryo dosyası okuyucu ve rastgele senaryo üretici
 *
 * Senaryo dosyası biçimi (satır tabanlı, '#' sonrası yorumdur):
 *
 *   NAME Klasik iki süreçli deadlock
 *   RESOURCES Yazici Tarayici          <- kaynak tiplerinin adları
 *   TOTAL 1 1                          <- her tipten kaç adet var
 *
 *   PROCESS P0 PRIORITY 2 TIMESTAMP 0 MAX 1 1 ALLOC 0 0
 *   REQ 1 0                            <- kaynak vektörü iste
 *   WORK 2                             <- 2 tick çalış
 *   REQ 0 1
 *   REL 1 1                            <- kaynak vektörü bırak
 *   END                                <- her şeyi bırak, bitir
 *
 * PRIORITY (varsayılan 1), TIMESTAMP (varsayılan sıra no), MAX
 * (varsayılan: betiğin gerektirdiği en yüksek miktar) ve ALLOC
 * (başlangıç tahsisi, varsayılan 0) isteğe bağlıdır.
 */
#ifndef SCENARIO_H
#define SCENARIO_H

#include "model.h"

/* Başarılıysa 1 döner; hata olursa err'e açıklama yazar ve 0 döner. */
int scenario_load(const char *path, System *s, char *err, int err_len);

/* Tekrarlanabilir rastgele senaryo (aynı seed = aynı senaryo) */
void scenario_random(System *s, unsigned seed, int n_proc, int n_res);

#endif
