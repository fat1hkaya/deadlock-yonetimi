/* OTOMATİK ÜRETİLDİ - elle düzenlemeyin.
   Üretmek için: make ornekler  (tools/ornekleri_uret.sh)
   Kaynak: scenarios/*.txt, bin/deadlock karsilastir çıktısı. */
window.DEADLOCK_ORNEKLER = {
"klasik": {
"compare": {
"type":"compare",
"scenario":"Klasik iki süreçli deadlock",
"recovery":"rollback",
"results":[
 {"strategy":"detect","strategyName":"Tespit + Kurtarma (önlem yok)","ticks":14,"finished":2,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":4,"timedOut":0},
 {"strategy":"banker","strategyName":"Banker's Algorithm (kaçınma)","ticks":13,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":6,"timedOut":0},
 {"strategy":"waitdie","strategyName":"Wait-Die (önleme)","ticks":15,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":2,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0},
 {"strategy":"woundwait","strategyName":"Wound-Wait (önleme)","ticks":13,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":1,"deaths":0,"wounds":1,"unsafeWaits":0,"totalWait":2,"timedOut":0}
]
}
,
"traces": {
"detect": {
"type":"trace",
"scenario":"Klasik iki süreçli deadlock",
"strategy":"detect",
"strategyName":"Tespit + Kurtarma (önlem yok)",
"recovery":"rollback",
"resources":[{"name":"Yazici","total":1},{"name":"Tarayici","total":1}],
"processes":[
 {"name":"P0","priority":2,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P1","priority":1,"timestamp":1,"max":[1,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[0,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (1,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[2,2],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":4,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,1],[1,0]],"state":["BEKLIYOR","BEKLIYOR"],"pc":[2,2],"rollbacks":[0,0],"deadlocked":[1,1],"cycle":[0,1],"events":[{"type":"WAIT","proc":0,"msg":"P0 (0,1) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":1,"msg":"P1 (1,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"DEADLOCK","proc":-1,"msg":"DEADLOCK tespit edildi! Kilitlenen süreçler: {P0, P1}  Döngü: P0 -> P1 -> P0"},{"type":"VICTIM","proc":1,"msg":"Kurban seçildi: P1 (maliyet=15; öncelik=1, ilerleme=2, önceki geri sarma=0)"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (deadlock kurbanı): (0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"RESOLVED","proc":-1,"msg":"Deadlock çözüldü"}]},
{"tick":5,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[3,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,1) karşılandı"}]},
{"tick":6,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[3,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"WAIT","proc":1,"msg":"P1 (0,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":7,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[4,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":8,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":9,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":10,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,2],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":11,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":12,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":13,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,4],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":14,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["BITTI","BITTI"],"pc":[4,4],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":14,"finished":2,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":4,"timedOut":0,"invariantOk":1}
}
,"banker": {
"type":"trace",
"scenario":"Klasik iki süreçli deadlock",
"strategy":"banker",
"strategyName":"Banker's Algorithm (kaçınma)",
"recovery":"rollback",
"resources":[{"name":"Yazici","total":1},{"name":"Tarayici","total":1}],
"processes":[
 {"name":"P0","priority":2,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P1","priority":1,"timestamp":1,"max":[1,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[0,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,1],"alloc":[[1,0],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[1,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (1,0) karşılandı"},{"type":"UNSAFE","proc":1,"msg":"Banker: P1'e (0,1) verilirse sistem GÜVENSİZ duruma geçer, istek erteleniyor"},{"type":"WAIT","proc":1,"msg":"P1 (0,1) istiyor ama bekliyor: verilirse durum güvensiz olur (Banker)"}]},
{"tick":2,"available":[0,1],"alloc":[[1,0],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[1,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,1],"alloc":[[1,0],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[2,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":4,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[3,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,1) karşılandı"}]},
{"tick":5,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[3,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":6,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[4,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":7,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":8,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":9,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,2],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":10,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":11,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":12,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,4],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":13,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["BITTI","BITTI"],"pc":[4,4],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":13,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":6,"timedOut":0,"invariantOk":1}
}
,"waitdie": {
"type":"trace",
"scenario":"Klasik iki süreçli deadlock",
"strategy":"waitdie",
"strategyName":"Wait-Die (önleme)",
"recovery":"rollback",
"resources":[{"name":"Yazici","total":1},{"name":"Tarayici","total":1}],
"processes":[
 {"name":"P0","priority":2,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P1","priority":1,"timestamp":1,"max":[1,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[0,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (1,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[2,2],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":4,"available":[0,1],"alloc":[[1,0],[0,0]],"request":[[0,1],[0,0]],"state":["BEKLIYOR","HAZIR"],"pc":[2,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"WAIT","proc":0,"msg":"P0 (0,1) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"DIE","proc":1,"msg":"Wait-Die: P1 (ts=1), kaynağı tutan P0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"}]},
{"tick":5,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[3,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,1) karşılandı"}]},
{"tick":6,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[3,0],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[{"type":"DIE","proc":1,"msg":"Wait-Die: P1 (ts=1), kaynağı tutan P0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0) kaynakları geri alındı, 2 tick sonra baştan başlayacak"}]},
{"tick":7,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[4,0],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":8,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,0],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":9,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":10,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":11,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,2],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":12,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":13,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":14,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,4],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":15,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["BITTI","BITTI"],"pc":[4,4],"rollbacks":[0,2],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":15,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":2,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0,"invariantOk":1}
}
,"woundwait": {
"type":"trace",
"scenario":"Klasik iki süreçli deadlock",
"strategy":"woundwait",
"strategyName":"Wound-Wait (önleme)",
"recovery":"rollback",
"resources":[{"name":"Yazici","total":1},{"name":"Tarayici","total":1}],
"processes":[
 {"name":"P0","priority":2,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P1","priority":1,"timestamp":1,"max":[1,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[0,0],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (1,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[1,1],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0],"alloc":[[1,0],[0,1]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[2,2],"rollbacks":[0,0],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":4,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,0]],"state":["HAZIR","HAZIR"],"pc":[3,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"WOUND","proc":1,"msg":"Wound-Wait: yaşlı P0 (ts=0), genç P1'i (ts=1) YARALADI"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (Wound-Wait yarası): (0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":0,"msg":"P0 isteği (0,1) karşılandı"}]},
{"tick":5,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[3,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"WAIT","proc":1,"msg":"P1 (0,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":6,"available":[0,0],"alloc":[[1,1],[0,0]],"request":[[0,0],[0,1]],"state":["HAZIR","BEKLIYOR"],"pc":[4,0],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":7,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,1) karşılandı"}]},
{"tick":8,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,1],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":9,"available":[1,0],"alloc":[[0,0],[0,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,2],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":10,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":11,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,3],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":12,"available":[0,0],"alloc":[[0,0],[1,1]],"request":[[0,0],[0,0]],"state":["BITTI","HAZIR"],"pc":[4,4],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[]},
{"tick":13,"available":[1,1],"alloc":[[0,0],[0,0]],"request":[[0,0],[0,0]],"state":["BITTI","BITTI"],"pc":[4,4],"rollbacks":[0,1],"deadlocked":[0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":13,"finished":2,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":1,"deaths":0,"wounds":1,"unsafeWaits":0,"totalWait":2,"timedOut":0,"invariantOk":1}
}
}
},
"filozoflar": {
"compare": {
"type":"compare",
"scenario":"Yemek Yiyen Filozoflar",
"recovery":"rollback",
"results":[
 {"strategy":"detect","strategyName":"Tespit + Kurtarma (önlem yok)","ticks":22,"finished":5,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":41,"timedOut":0},
 {"strategy":"banker","strategyName":"Banker's Algorithm (kaçınma)","ticks":21,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":39,"timedOut":0},
 {"strategy":"waitdie","strategyName":"Wait-Die (önleme)","ticks":26,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":4,"deaths":4,"wounds":0,"unsafeWaits":0,"totalWait":28,"timedOut":0},
 {"strategy":"woundwait","strategyName":"Wound-Wait (önleme)","ticks":16,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":3,"deaths":0,"wounds":3,"unsafeWaits":0,"totalWait":9,"timedOut":0}
]
}
,
"traces": {
"detect": {
"type":"trace",
"scenario":"Yemek Yiyen Filozoflar",
"strategy":"detect",
"strategyName":"Tespit + Kurtarma (önlem yok)",
"recovery":"rollback",
"resources":[{"name":"C0","total":1},{"name":"C1","total":1},{"name":"C2","total":1},{"name":"C3","total":1},{"name":"C4","total":1}],
"processes":[
 {"name":"F0","priority":1,"timestamp":0,"max":[1,1,0,0,0],"ops":5},
 {"name":"F1","priority":1,"timestamp":1,"max":[0,1,1,0,0],"ops":5},
 {"name":"F2","priority":1,"timestamp":2,"max":[0,0,1,1,0],"ops":5},
 {"name":"F3","priority":1,"timestamp":3,"max":[0,0,0,1,1],"ops":5},
 {"name":"F4","priority":1,"timestamp":4,"max":[1,0,0,0,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (1,0,0,0,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"F1 isteği (0,1,0,0,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,1,0,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,1,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":2,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,2,2,2,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR"],"pc":[2,2,2,2,2],"rollbacks":[0,0,0,0,0],"deadlocked":[1,1,1,1,1],"cycle":[0,1,2,3,4],"events":[{"type":"WAIT","proc":0,"msg":"F0 (0,1,0,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":1,"msg":"F1 (0,0,1,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":2,"msg":"F2 (0,0,0,1,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":3,"msg":"F3 (0,0,0,0,1) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":4,"msg":"F4 (1,0,0,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"DEADLOCK","proc":-1,"msg":"DEADLOCK tespit edildi! Kilitlenen süreçler: {F0, F1, F2, F3, F4}  Döngü: F0 -> F1 -> F2 -> F3 -> F4 -> F0"},{"type":"VICTIM","proc":4,"msg":"Kurban seçildi: F4 (maliyet=15; öncelik=1, ilerleme=2, önceki geri sarma=0)"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (deadlock kurbanı): (0,0,0,0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"RESOLVED","proc":-1,"msg":"Deadlock çözüldü"}]},
{"tick":4,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","HAZIR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":5,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":4,"msg":"F4 (0,0,0,0,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":6,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,2,4,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":7,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BITTI","HAZIR"],"pc":[2,2,2,4,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":3,"msg":"F3 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":8,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","HAZIR"],"pc":[2,2,3,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,0,1,0) karşılandı"}]},
{"tick":9,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","BEKLIYOR"],"pc":[2,2,3,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":4,"msg":"F4 (1,0,0,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":10,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","BEKLIYOR"],"pc":[2,2,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[0,0,1,1,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BITTI","BITTI","BEKLIYOR"],"pc":[2,2,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"F2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":12,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,3,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"F1 isteği (0,0,1,0,0) karşılandı"}]},
{"tick":13,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,3,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":14,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,4,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":15,"available":[0,1,1,1,0],"alloc":[[1,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[2,4,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"F1 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":16,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,4,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (0,1,0,0,0) karşılandı"}]},
{"tick":17,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,4,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":18,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,4,4,4,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":19,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"F0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (1,0,0,0,0) karşılandı"}]},
{"tick":20,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":21,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":22,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"F4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":22,"finished":5,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":41,"timedOut":0,"invariantOk":1}
}
,"banker": {
"type":"trace",
"scenario":"Yemek Yiyen Filozoflar",
"strategy":"banker",
"strategyName":"Banker's Algorithm (kaçınma)",
"recovery":"rollback",
"resources":[{"name":"C0","total":1},{"name":"C1","total":1},{"name":"C2","total":1},{"name":"C3","total":1},{"name":"C4","total":1}],
"processes":[
 {"name":"F0","priority":1,"timestamp":0,"max":[1,1,0,0,0],"ops":5},
 {"name":"F1","priority":1,"timestamp":1,"max":[0,1,1,0,0],"ops":5},
 {"name":"F2","priority":1,"timestamp":2,"max":[0,0,1,1,0],"ops":5},
 {"name":"F3","priority":1,"timestamp":3,"max":[0,0,0,1,1],"ops":5},
 {"name":"F4","priority":1,"timestamp":4,"max":[1,0,0,0,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0,0,0,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","BEKLIYOR"],"pc":[1,1,1,1,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (1,0,0,0,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"F1 isteği (0,1,0,0,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,1,0,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,1,0) karşılandı"},{"type":"UNSAFE","proc":4,"msg":"Banker: F4'e (0,0,0,0,1) verilirse sistem GÜVENSİZ duruma geçer, istek erteleniyor"},{"type":"WAIT","proc":4,"msg":"F4 (0,0,0,0,1) istiyor ama bekliyor: verilirse durum güvensiz olur (Banker)"}]},
{"tick":2,"available":[0,0,0,0,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","BEKLIYOR"],"pc":[2,2,2,2,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":0,"msg":"F0 (0,1,0,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":1,"msg":"F1 (0,0,1,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":2,"msg":"F2 (0,0,0,1,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":4,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":5,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,2,4,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":6,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BITTI","HAZIR"],"pc":[2,2,2,4,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":3,"msg":"F3 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":7,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","HAZIR"],"pc":[2,2,3,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,0,1,0) karşılandı"}]},
{"tick":8,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","BEKLIYOR"],"pc":[2,2,3,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":4,"msg":"F4 (1,0,0,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":9,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","BEKLIYOR"],"pc":[2,2,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":10,"available":[0,0,1,1,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BITTI","BITTI","BEKLIYOR"],"pc":[2,2,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"F2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":11,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,3,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"F1 isteği (0,0,1,0,0) karşılandı"}]},
{"tick":12,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,3,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":13,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","BEKLIYOR"],"pc":[2,4,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":14,"available":[0,1,1,1,0],"alloc":[[1,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["BEKLIYOR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[2,4,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"F1 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":15,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,4,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (0,1,0,0,0) karşılandı"}]},
{"tick":16,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,4,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":17,"available":[0,0,1,1,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,4,4,4,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":18,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"F0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (1,0,0,0,0) karşılandı"}]},
{"tick":19,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":20,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":21,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"F4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":21,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":39,"timedOut":0,"invariantOk":1}
}
,"waitdie": {
"type":"trace",
"scenario":"Yemek Yiyen Filozoflar",
"strategy":"waitdie",
"strategyName":"Wait-Die (önleme)",
"recovery":"rollback",
"resources":[{"name":"C0","total":1},{"name":"C1","total":1},{"name":"C2","total":1},{"name":"C3","total":1},{"name":"C4","total":1}],
"processes":[
 {"name":"F0","priority":1,"timestamp":0,"max":[1,1,0,0,0],"ops":5},
 {"name":"F1","priority":1,"timestamp":1,"max":[0,1,1,0,0],"ops":5},
 {"name":"F2","priority":1,"timestamp":2,"max":[0,0,1,1,0],"ops":5},
 {"name":"F3","priority":1,"timestamp":3,"max":[0,0,0,1,1],"ops":5},
 {"name":"F4","priority":1,"timestamp":4,"max":[1,0,0,0,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (1,0,0,0,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"F1 isteği (0,1,0,0,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,1,0,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,1,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":2,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,2,2,2,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0,0,0,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR"],"pc":[2,2,2,2,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":0,"msg":"F0 (0,1,0,0,0) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"WAIT","proc":1,"msg":"F1 (0,0,1,0,0) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"WAIT","proc":2,"msg":"F2 (0,0,0,1,0) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"WAIT","proc":3,"msg":"F3 (0,0,0,0,1) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"DIE","proc":4,"msg":"Wait-Die: F4 (ts=4), kaynağı tutan F0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,0,0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"}]},
{"tick":4,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","HAZIR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":5,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","HAZIR"],"pc":[2,2,2,3,0],"rollbacks":[0,0,0,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"DIE","proc":4,"msg":"Wait-Die: F4 (ts=4), kaynağı tutan F3'den (ts=3) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,0,0,0) kaynakları geri alındı, 2 tick sonra baştan başlayacak"}]},
{"tick":6,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","HAZIR"],"pc":[2,2,2,4,0],"rollbacks":[0,0,0,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":7,"available":[0,0,0,1,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BITTI","HAZIR"],"pc":[2,2,2,4,0],"rollbacks":[0,0,0,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":3,"msg":"F3 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":8,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","HAZIR"],"pc":[2,2,3,4,1],"rollbacks":[0,0,0,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,0,1,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":9,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","HAZIR"],"pc":[2,2,3,4,2],"rollbacks":[0,0,0,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":10,"available":[0,0,0,0,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","HAZIR","BITTI","HAZIR"],"pc":[2,2,4,4,0],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"DIE","proc":4,"msg":"Wait-Die: F4 (ts=4), kaynağı tutan F0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,0,0,1) kaynakları geri alındı, 3 tick sonra baştan başlayacak"}]},
{"tick":11,"available":[0,0,1,1,1],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BITTI","BITTI","HAZIR"],"pc":[2,2,4,4,0],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"F2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":12,"available":[0,0,0,1,1],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","HAZIR"],"pc":[2,3,4,4,0],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"F1 isteği (0,0,1,0,0) karşılandı"}]},
{"tick":13,"available":[0,0,0,1,1],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","HAZIR"],"pc":[2,3,4,4,0],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":14,"available":[0,0,0,1,0],"alloc":[[1,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","HAZIR","BITTI","BITTI","HAZIR"],"pc":[2,4,4,4,1],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":15,"available":[0,1,1,1,0],"alloc":[[1,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BEKLIYOR","BITTI","BITTI","BITTI","HAZIR"],"pc":[2,4,4,4,2],"rollbacks":[0,0,0,0,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"F1 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":16,"available":[0,0,1,1,1],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","HAZIR"],"pc":[3,4,4,4,0],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (0,1,0,0,0) karşılandı"},{"type":"DIE","proc":4,"msg":"Wait-Die: F4 (ts=4), kaynağı tutan F0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,0,0,1) kaynakları geri alındı, 4 tick sonra baştan başlayacak"}]},
{"tick":17,"available":[0,0,1,1,1],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","HAZIR"],"pc":[3,4,4,4,0],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":18,"available":[0,0,1,1,1],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,0],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":19,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,0],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"F0 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":20,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,0],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":21,"available":[1,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,1],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":22,"available":[1,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,2],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":23,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"F4 isteği (1,0,0,0,0) karşılandı"}]},
{"tick":24,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":25,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":26,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[4,4,4,4,4],"rollbacks":[0,0,0,0,4],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"F4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":26,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":4,"deaths":4,"wounds":0,"unsafeWaits":0,"totalWait":28,"timedOut":0,"invariantOk":1}
}
,"woundwait": {
"type":"trace",
"scenario":"Yemek Yiyen Filozoflar",
"strategy":"woundwait",
"strategyName":"Wound-Wait (önleme)",
"recovery":"rollback",
"resources":[{"name":"C0","total":1},{"name":"C1","total":1},{"name":"C2","total":1},{"name":"C3","total":1},{"name":"C4","total":1}],
"processes":[
 {"name":"F0","priority":1,"timestamp":0,"max":[1,1,0,0,0],"ops":5},
 {"name":"F1","priority":1,"timestamp":1,"max":[0,1,1,0,0],"ops":5},
 {"name":"F2","priority":1,"timestamp":2,"max":[0,0,1,1,0],"ops":5},
 {"name":"F3","priority":1,"timestamp":3,"max":[0,0,0,1,1],"ops":5},
 {"name":"F4","priority":1,"timestamp":4,"max":[1,0,0,0,1],"ops":5}],
"ticks":[
{"tick":0,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0,0],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"F0 isteği (1,0,0,0,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"F1 isteği (0,1,0,0,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,1,0,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,1,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":2,"available":[0,0,0,0,0],"alloc":[[1,0,0,0,0],[0,1,0,0,0],[0,0,1,0,0],[0,0,0,1,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,2,2,2,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0,0,0,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","BEKLIYOR"],"pc":[3,0,3,0,2],"rollbacks":[0,1,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WOUND","proc":1,"msg":"Wound-Wait: yaşlı F0 (ts=0), genç F1'i (ts=1) YARALADI"},{"type":"ROLLBACK","proc":1,"msg":"F1 geri sarıldı (Wound-Wait yarası): (0,1,0,0,0) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":0,"msg":"F0 isteği (0,1,0,0,0) karşılandı"},{"type":"WOUND","proc":3,"msg":"Wound-Wait: yaşlı F2 (ts=2), genç F3'i (ts=3) YARALADI"},{"type":"ROLLBACK","proc":3,"msg":"F3 geri sarıldı (Wound-Wait yarası): (0,0,0,1,0) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":2,"msg":"F2 isteği (0,0,0,1,0) karşılandı"},{"type":"WAIT","proc":4,"msg":"F4 (1,0,0,0,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":4,"available":[0,0,0,0,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,0,0,0,0]],"state":["HAZIR","BEKLIYOR","HAZIR","BEKLIYOR","BEKLIYOR"],"pc":[3,0,3,0,2],"rollbacks":[0,1,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":1,"msg":"F1 (0,1,0,0,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"},{"type":"WAIT","proc":3,"msg":"F3 (0,0,0,1,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":5,"available":[0,0,0,0,0],"alloc":[[1,1,0,0,0],[0,0,0,0,0],[0,0,1,1,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,0,0,0,0]],"state":["HAZIR","BEKLIYOR","HAZIR","BEKLIYOR","BEKLIYOR"],"pc":[4,0,4,0,2],"rollbacks":[0,1,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":6,"available":[0,0,1,0,0],"alloc":[[0,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","HAZIR","BITTI","HAZIR","HAZIR"],"pc":[4,1,4,1,3],"rollbacks":[0,1,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"F0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":1,"msg":"F1 isteği (0,1,0,0,0) karşılandı"},{"type":"FINISH","proc":2,"msg":"F2 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,1,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (1,0,0,0,0) karşılandı"}]},
{"tick":7,"available":[0,0,1,0,0],"alloc":[[0,0,0,0,0],[0,1,0,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","HAZIR","BITTI","HAZIR","HAZIR"],"pc":[4,2,4,2,3],"rollbacks":[0,1,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":8,"available":[1,0,0,0,0],"alloc":[[0,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","HAZIR","BITTI","HAZIR","HAZIR"],"pc":[4,3,4,3,0],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"F1 isteği (0,0,1,0,0) karşılandı"},{"type":"WOUND","proc":4,"msg":"Wound-Wait: yaşlı F3 (ts=3), genç F4'i (ts=4) YARALADI"},{"type":"ROLLBACK","proc":4,"msg":"F4 geri sarıldı (Wound-Wait yarası): (1,0,0,0,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":3,"msg":"F3 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":9,"available":[1,0,0,0,0],"alloc":[[0,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BITTI","HAZIR","BITTI","HAZIR","BEKLIYOR"],"pc":[4,3,4,3,0],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":4,"msg":"F4 (0,0,0,0,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":10,"available":[1,0,0,0,0],"alloc":[[0,0,0,0,0],[0,1,1,0,0],[0,0,0,0,0],[0,0,0,1,1],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"state":["BITTI","HAZIR","BITTI","HAZIR","BEKLIYOR"],"pc":[4,4,4,4,0],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[1,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,1],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"F1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"FINISH","proc":3,"msg":"F3 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"F4 isteği (0,0,0,0,1) karşılandı"}]},
{"tick":12,"available":[1,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,2],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":13,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"F4 isteği (1,0,0,0,0) karşılandı"}]},
{"tick":14,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,3],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":15,"available":[0,1,1,1,0],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[1,0,0,0,1]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[4,4,4,4,4],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":16,"available":[1,1,1,1,1],"alloc":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"request":[[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[4,4,4,4,4],"rollbacks":[0,1,0,1,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"F4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":16,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":3,"deaths":0,"wounds":3,"unsafeWaits":0,"totalWait":9,"timedOut":0,"invariantOk":1}
}
}
},
"silberschatz": {
"compare": {
"type":"compare",
"scenario":"Silberschatz Banker's örneği",
"recovery":"rollback",
"results":[
 {"strategy":"detect","strategyName":"Tespit + Kurtarma (önlem yok)","ticks":23,"finished":5,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":51,"timedOut":0},
 {"strategy":"banker","strategyName":"Banker's Algorithm (kaçınma)","ticks":21,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":41,"timedOut":0},
 {"strategy":"waitdie","strategyName":"Wait-Die (önleme)","ticks":16,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":6,"deaths":6,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0},
 {"strategy":"woundwait","strategyName":"Wound-Wait (önleme)","ticks":19,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":8,"deaths":0,"wounds":8,"unsafeWaits":0,"totalWait":18,"timedOut":0}
]
}
,
"traces": {
"detect": {
"type":"trace",
"scenario":"Silberschatz Banker's örneği",
"strategy":"detect",
"strategyName":"Tespit + Kurtarma (önlem yok)",
"recovery":"rollback",
"resources":[{"name":"A","total":10},{"name":"B","total":5},{"name":"C","total":7}],
"processes":[
 {"name":"P0","priority":3,"timestamp":0,"max":[7,5,3],"ops":6},
 {"name":"P1","priority":2,"timestamp":1,"max":[3,2,2],"ops":6},
 {"name":"P2","priority":2,"timestamp":2,"max":[9,0,2],"ops":4},
 {"name":"P3","priority":1,"timestamp":3,"max":[2,2,2],"ops":4},
 {"name":"P4","priority":1,"timestamp":4,"max":[4,3,3],"ops":4}],
"ticks":[
{"tick":0,"available":[3,3,2],"alloc":[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[2,1,0],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,1,1],[4,3,1]],"state":["HAZIR","HAZIR","BEKLIYOR","BEKLIYOR","BEKLIYOR"],"pc":[2,2,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[2,3],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,2,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"},{"type":"WAIT","proc":2,"msg":"P2 (6,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":3,"msg":"P3 (0,1,1) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":4,"msg":"P4 (4,3,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":2,"available":[2,1,0],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,1,1],[4,3,1]],"state":["HAZIR","HAZIR","BEKLIYOR","BEKLIYOR","BEKLIYOR"],"pc":[2,3,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[2,3],"events":[]},
{"tick":3,"available":[2,1,0],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,2,0],[6,0,0],[0,1,1],[4,3,1]],"state":["HAZIR","BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR"],"pc":[3,3,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[1,3],"events":[{"type":"WAIT","proc":1,"msg":"P1 (0,2,0) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":4,"available":[2,1,0],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,1,1],[0,0,2]],"request":[[7,2,3],[0,2,0],[6,0,0],[0,1,1],[4,3,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR","BEKLIYOR"],"pc":[3,3,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[1,1,1,1,1],"cycle":[0,1],"events":[{"type":"WAIT","proc":0,"msg":"P0 (7,2,3) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"DEADLOCK","proc":-1,"msg":"DEADLOCK tespit edildi! Kilitlenen süreçler: {P0, P1, P2, P3, P4}  Döngü: P0 -> P1 -> P0"},{"type":"VICTIM","proc":4,"msg":"Kurban seçildi: P4 (maliyet=14; öncelik=1, ilerleme=1, önceki geri sarma=0)"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (deadlock kurbanı): (0,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"RESOLVED","proc":-1,"msg":"Deadlock çözüldü"}]},
{"tick":5,"available":[2,0,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,2,2],[0,0,0]],"request":[[7,2,3],[0,2,0],[6,0,0],[0,0,0],[0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","HAZIR"],"pc":[3,3,1,2,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,1],"events":[{"type":"GRANT","proc":3,"msg":"P3 isteği (0,1,1) karşılandı"}]},
{"tick":6,"available":[2,0,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,2,2],[0,0,0]],"request":[[7,2,3],[0,2,0],[6,0,0],[0,0,0],[0,0,2]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[3,3,1,2,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,1],"events":[{"type":"WAIT","proc":4,"msg":"P4 (0,0,2) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":7,"available":[2,0,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,2,2],[0,0,0]],"request":[[7,2,3],[0,2,0],[6,0,0],[0,0,0],[0,0,2]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[3,3,1,3,0],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,1],"events":[]},
{"tick":8,"available":[4,2,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,2,0],[6,0,0],[0,0,0],[0,0,0]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BITTI","HAZIR"],"pc":[3,3,1,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,1],"events":[{"type":"FINISH","proc":3,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":9,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,4,1,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (0,2,0) karşılandı"},{"type":"WAIT","proc":4,"msg":"P4 (4,3,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":10,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,4,1,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":11,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,5,1,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":12,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P2 isteği (6,0,0) karşılandı"}]},
{"tick":13,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":14,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":15,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,3,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":16,"available":[10,2,5],"alloc":[[0,3,0],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,5,3,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"FINISH","proc":2,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":17,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,5,3,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (7,2,3) karşılandı"}]},
{"tick":18,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,5,3,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":19,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[5,5,3,3,1],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":20,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (4,3,1) karşılandı"}]},
{"tick":21,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,2],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":22,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,3],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":23,"available":[10,5,7],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,0,0,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":23,"finished":5,"aborted":0,"deadlocks":1,"victims":1,"rollbacks":1,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":51,"timedOut":0,"invariantOk":1}
}
,"banker": {
"type":"trace",
"scenario":"Silberschatz Banker's örneği",
"strategy":"banker",
"strategyName":"Banker's Algorithm (kaçınma)",
"recovery":"rollback",
"resources":[{"name":"A","total":10},{"name":"B","total":5},{"name":"C","total":7}],
"processes":[
 {"name":"P0","priority":3,"timestamp":0,"max":[7,5,3],"ops":6},
 {"name":"P1","priority":2,"timestamp":1,"max":[3,2,2],"ops":6},
 {"name":"P2","priority":2,"timestamp":2,"max":[9,0,2],"ops":4},
 {"name":"P3","priority":1,"timestamp":3,"max":[2,2,2],"ops":4},
 {"name":"P4","priority":1,"timestamp":4,"max":[4,3,3],"ops":4}],
"ticks":[
{"tick":0,"available":[3,3,2],"alloc":[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[3,0,1],"alloc":[[0,3,0],[2,0,0],[3,0,2],[2,2,2],[0,0,2]],"request":[[0,0,0],[1,0,2],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,1,1,2,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[1,2],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,2,0) karşılandı"},{"type":"UNSAFE","proc":1,"msg":"Banker: P1'e (1,0,2) verilirse sistem GÜVENSİZ duruma geçer, istek erteleniyor"},{"type":"WAIT","proc":1,"msg":"P1 (1,0,2) istiyor ama bekliyor: verilirse durum güvensiz olur (Banker)"},{"type":"WAIT","proc":2,"msg":"P2 (6,0,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"GRANT","proc":3,"msg":"P3 isteği (0,1,1) karşılandı"},{"type":"WAIT","proc":4,"msg":"P4 (4,3,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":2,"available":[3,0,1],"alloc":[[0,3,0],[2,0,0],[3,0,2],[2,2,2],[0,0,2]],"request":[[0,0,0],[1,0,2],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,1,1,2,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[1,2],"events":[]},
{"tick":3,"available":[3,0,1],"alloc":[[0,3,0],[2,0,0],[3,0,2],[2,2,2],[0,0,2]],"request":[[0,0,0],[1,0,2],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BEKLIYOR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[3,1,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[1,2],"events":[]},
{"tick":4,"available":[5,2,3],"alloc":[[0,3,0],[2,0,0],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[1,0,2],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BEKLIYOR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,1,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[1,2],"events":[{"type":"WAIT","proc":0,"msg":"P0 (7,2,3) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"FINISH","proc":3,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":5,"available":[4,2,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,2,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"}]},
{"tick":6,"available":[4,2,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,3,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":7,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,4,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (0,2,0) karşılandı"}]},
{"tick":8,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,4,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":9,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI","BEKLIYOR"],"pc":[3,5,1,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":10,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P2 isteği (6,0,0) karşılandı"}]},
{"tick":11,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":12,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,2,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":13,"available":[1,2,3],"alloc":[[0,3,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI","BEKLIYOR"],"pc":[3,5,3,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[]},
{"tick":14,"available":[10,2,5],"alloc":[[0,3,0],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["BEKLIYOR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[3,5,3,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[0,4],"events":[{"type":"FINISH","proc":2,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":15,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,5,3,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (7,2,3) karşılandı"}]},
{"tick":16,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[4,5,3,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":17,"available":[3,0,2],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","BITTI","BITTI","BITTI","BEKLIYOR"],"pc":[5,5,3,3,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":18,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (4,3,1) karşılandı"}]},
{"tick":19,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,2],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":20,"available":[6,2,4],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","HAZIR"],"pc":[5,5,3,3,3],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":21,"available":[10,5,7],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":21,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":1,"totalWait":41,"timedOut":0,"invariantOk":1}
}
,"waitdie": {
"type":"trace",
"scenario":"Silberschatz Banker's örneği",
"strategy":"waitdie",
"strategyName":"Wait-Die (önleme)",
"recovery":"rollback",
"resources":[{"name":"A","total":10},{"name":"B","total":5},{"name":"C","total":7}],
"processes":[
 {"name":"P0","priority":3,"timestamp":0,"max":[7,5,3],"ops":6},
 {"name":"P1","priority":2,"timestamp":1,"max":[3,2,2],"ops":6},
 {"name":"P2","priority":2,"timestamp":2,"max":[9,0,2],"ops":4},
 {"name":"P3","priority":1,"timestamp":3,"max":[2,2,2],"ops":4},
 {"name":"P4","priority":1,"timestamp":4,"max":[4,3,3],"ops":4}],
"ticks":[
{"tick":0,"available":[3,3,2],"alloc":[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[5,0,3],"alloc":[[0,3,0],[3,0,2],[0,0,0],[2,2,2],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,2,0,2,0],"rollbacks":[0,0,1,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,2,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"},{"type":"DIE","proc":2,"msg":"Wait-Die: P2 (ts=2), kaynağı tutan P1'den (ts=1) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":2,"msg":"P2 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (3,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":3,"msg":"P3 isteği (0,1,1) karşılandı"},{"type":"DIE","proc":4,"msg":"Wait-Die: P4 (ts=4), kaynağı tutan P0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"}]},
{"tick":2,"available":[5,0,3],"alloc":[[0,3,0],[3,0,2],[0,0,0],[2,2,2],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,3,0,2,0],"rollbacks":[0,0,1,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[5,0,1],"alloc":[[0,3,0],[0,0,0],[3,0,2],[2,2,2],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[3,0,1,3,1],"rollbacks":[0,1,1,0,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"DIE","proc":1,"msg":"Wait-Die: P1 (ts=1), kaynağı tutan P0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (3,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":2,"msg":"P2 isteği (3,0,2) karşılandı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":4,"available":[10,2,7],"alloc":[[0,3,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[7,2,3],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BEKLIYOR","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[3,0,0,3,0],"rollbacks":[0,1,2,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":0,"msg":"P0 (7,2,3) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"DIE","proc":2,"msg":"Wait-Die: P2 (ts=2), daha yaşlı P0'in (ts=0) beklediği kaynağı istiyor -> ÖLÜR"},{"type":"ROLLBACK","proc":2,"msg":"P2 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (3,0,2) kaynakları geri alındı, 2 tick sonra baştan başlayacak"},{"type":"FINISH","proc":3,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"DIE","proc":4,"msg":"Wait-Die: P4 (ts=4), daha yaşlı P0'in (ts=0) beklediği kaynağı istiyor -> ÖLÜR"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,2) kaynakları geri alındı, 2 tick sonra baştan başlayacak"}]},
{"tick":5,"available":[1,0,4],"alloc":[[7,5,3],[2,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[4,1,0,3,0],"rollbacks":[0,1,2,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (7,2,3) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (2,0,0) karşılandı"}]},
{"tick":6,"available":[0,0,2],"alloc":[[7,5,3],[3,0,2],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[4,2,0,3,0],"rollbacks":[0,1,2,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"}]},
{"tick":7,"available":[0,0,0],"alloc":[[7,5,3],[3,0,2],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[5,3,0,3,1],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"DIE","proc":2,"msg":"Wait-Die: P2 (ts=2), kaynağı tutan P0'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":2,"msg":"P2 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0,0) kaynakları geri alındı, 3 tick sonra baştan başlayacak"},{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":8,"available":[3,0,2],"alloc":[[0,0,0],[3,2,2],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[5,4,0,3,2],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,2,0) karşılandı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (4,3,1) karşılandı"}]},
{"tick":9,"available":[3,0,2],"alloc":[[0,0,0],[3,2,2],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[5,4,0,3,2],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":10,"available":[3,0,2],"alloc":[[0,0,0],[3,2,2],[0,0,0],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI","HAZIR"],"pc":[5,5,0,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[7,5,5],"alloc":[[0,0,0],[0,0,0],[3,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BITTI","BITTI"],"pc":[5,5,1,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P2 isteği (3,0,2) karşılandı"},{"type":"FINISH","proc":4,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":12,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BITTI","BITTI"],"pc":[5,5,2,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"P2 isteği (6,0,0) karşılandı"}]},
{"tick":13,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BITTI","BITTI"],"pc":[5,5,2,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":14,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BITTI","BITTI"],"pc":[5,5,2,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":15,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BITTI","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":16,"available":[10,5,7],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,1,3,0,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":16,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":6,"deaths":6,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0,"invariantOk":1}
}
,"woundwait": {
"type":"trace",
"scenario":"Silberschatz Banker's örneği",
"strategy":"woundwait",
"strategyName":"Wound-Wait (önleme)",
"recovery":"rollback",
"resources":[{"name":"A","total":10},{"name":"B","total":5},{"name":"C","total":7}],
"processes":[
 {"name":"P0","priority":3,"timestamp":0,"max":[7,5,3],"ops":6},
 {"name":"P1","priority":2,"timestamp":1,"max":[3,2,2],"ops":6},
 {"name":"P2","priority":2,"timestamp":2,"max":[9,0,2],"ops":4},
 {"name":"P3","priority":1,"timestamp":3,"max":[2,2,2],"ops":4},
 {"name":"P4","priority":1,"timestamp":4,"max":[4,3,3],"ops":4}],
"ticks":[
{"tick":0,"available":[3,3,2],"alloc":[[0,1,0],[2,0,0],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1,1],"rollbacks":[0,0,0,0,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[4,2,1],"alloc":[[0,3,0],[3,0,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","HAZIR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,2,1,0,1],"rollbacks":[0,0,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P0 isteği (0,2,0) karşılandı"},{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"},{"type":"WOUND","proc":3,"msg":"Wound-Wait: yaşlı P2 (ts=2), genç P3'i (ts=3) YARALADI"},{"type":"ROLLBACK","proc":3,"msg":"P3 geri sarıldı (Wound-Wait yarası): (2,1,1) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"WAIT","proc":2,"msg":"P2 (6,0,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"},{"type":"WAIT","proc":4,"msg":"P4 (4,3,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":2,"available":[2,1,0],"alloc":[[0,3,0],[3,0,2],[3,0,2],[2,1,1],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","HAZIR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[2,3,1,1,1],"rollbacks":[0,0,0,1,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":3,"msg":"P3 isteği (2,1,1) karşılandı"}]},
{"tick":3,"available":[4,0,1],"alloc":[[0,3,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[4,3,1]],"state":["HAZIR","HAZIR","BEKLIYOR","HAZIR","BEKLIYOR"],"pc":[3,4,1,0,1],"rollbacks":[0,0,0,2,0],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WOUND","proc":3,"msg":"Wound-Wait: yaşlı P1 (ts=1), genç P3'i (ts=3) YARALADI"},{"type":"ROLLBACK","proc":3,"msg":"P3 geri sarıldı (Wound-Wait yarası): (2,1,1) kaynakları geri alındı, 2 tick sonra baştan başlayacak"},{"type":"GRANT","proc":1,"msg":"P1 isteği (0,2,0) karşılandı"}]},
{"tick":4,"available":[3,0,4],"alloc":[[7,5,3],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[4,0,0,0,0],"rollbacks":[0,1,1,2,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WOUND","proc":1,"msg":"Wound-Wait: yaşlı P0 (ts=0), genç P1'i (ts=1) YARALADI"},{"type":"ROLLBACK","proc":1,"msg":"P1 geri sarıldı (Wound-Wait yarası): (3,2,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"WOUND","proc":2,"msg":"Wound-Wait: yaşlı P0 (ts=0), genç P2'i (ts=2) YARALADI"},{"type":"ROLLBACK","proc":2,"msg":"P2 geri sarıldı (Wound-Wait yarası): (3,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"WOUND","proc":4,"msg":"Wound-Wait: yaşlı P0 (ts=0), genç P4'i (ts=4) YARALADI"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (Wound-Wait yarası): (0,0,2) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":0,"msg":"P0 isteği (7,2,3) karşılandı"}]},
{"tick":5,"available":[1,0,2],"alloc":[[7,5,3],[2,0,0],[0,0,0],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[3,0,2],[2,1,1],[0,0,0]],"state":["HAZIR","HAZIR","BEKLIYOR","BEKLIYOR","HAZIR"],"pc":[4,1,0,0,1],"rollbacks":[0,1,1,2,1],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (2,0,0) karşılandı"},{"type":"WAIT","proc":2,"msg":"P2 (3,0,2) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"},{"type":"WAIT","proc":3,"msg":"P3 (2,1,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"},{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":6,"available":[0,0,2],"alloc":[[7,5,3],[3,0,2],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[3,0,2],[2,1,1],[0,0,0]],"state":["HAZIR","HAZIR","BEKLIYOR","BEKLIYOR","HAZIR"],"pc":[5,2,0,0,0],"rollbacks":[0,1,1,2,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (1,0,2) karşılandı"},{"type":"WOUND","proc":4,"msg":"Wound-Wait: yaşlı P2 (ts=2), genç P4'i (ts=4) YARALADI"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (Wound-Wait yarası): (0,0,2) kaynakları geri alındı, 2 tick sonra baştan başlayacak"}]},
{"tick":7,"available":[2,4,2],"alloc":[[0,0,0],[3,0,2],[3,0,2],[2,1,1],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[5,3,1,1,0],"rollbacks":[0,1,1,2,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P0 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P2 isteği (3,0,2) karşılandı"},{"type":"GRANT","proc":3,"msg":"P3 isteği (2,1,1) karşılandı"}]},
{"tick":8,"available":[4,3,1],"alloc":[[0,0,0],[3,2,2],[3,0,2],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","BEKLIYOR","HAZIR","HAZIR"],"pc":[5,4,1,0,1],"rollbacks":[0,1,1,3,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P1 isteği (0,2,0) karşılandı"},{"type":"WOUND","proc":3,"msg":"Wound-Wait: yaşlı P2 (ts=2), genç P3'i (ts=3) YARALADI"},{"type":"ROLLBACK","proc":3,"msg":"P3 geri sarıldı (Wound-Wait yarası): (2,1,1) kaynakları geri alındı, 3 tick sonra baştan başlayacak"},{"type":"WAIT","proc":2,"msg":"P2 (6,0,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"},{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":9,"available":[0,0,0],"alloc":[[0,0,0],[3,2,2],[3,0,2],[0,0,0],[4,3,3]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","BEKLIYOR","HAZIR","HAZIR"],"pc":[5,4,1,0,2],"rollbacks":[0,1,1,3,2],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"P4 isteği (4,3,1) karşılandı"}]},
{"tick":10,"available":[4,3,3],"alloc":[[0,0,0],[3,2,2],[3,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[6,0,0],[0,0,0],[0,0,0]],"state":["BITTI","HAZIR","BEKLIYOR","HAZIR","HAZIR"],"pc":[5,5,1,0,0],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WOUND","proc":4,"msg":"Wound-Wait: yaşlı P2 (ts=2), genç P4'i (ts=4) YARALADI"},{"type":"ROLLBACK","proc":4,"msg":"P4 geri sarıldı (Wound-Wait yarası): (4,3,3) kaynakları geri alındı, 3 tick sonra baştan başlayacak"}]},
{"tick":11,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[2,1,1],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BEKLIYOR","HAZIR"],"pc":[5,5,2,0,0],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P2 isteği (6,0,0) karşılandı"},{"type":"WAIT","proc":3,"msg":"P3 (2,1,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":12,"available":[1,5,5],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[2,1,1],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BEKLIYOR","HAZIR"],"pc":[5,5,2,0,0],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":13,"available":[1,5,3],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[2,1,1],[0,0,0]],"state":["BITTI","BITTI","HAZIR","BEKLIYOR","HAZIR"],"pc":[5,5,2,0,1],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":4,"msg":"P4 isteği (0,0,2) karşılandı"}]},
{"tick":14,"available":[1,5,3],"alloc":[[0,0,0],[0,0,0],[9,0,2],[0,0,0],[0,0,2]],"request":[[0,0,0],[0,0,0],[0,0,0],[2,1,1],[4,3,1]],"state":["BITTI","BITTI","HAZIR","BEKLIYOR","BEKLIYOR"],"pc":[5,5,3,0,1],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":4,"msg":"P4 (4,3,1) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":15,"available":[4,1,3],"alloc":[[0,0,0],[0,0,0],[0,0,0],[2,1,1],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","HAZIR","HAZIR"],"pc":[5,5,3,1,2],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":3,"msg":"P3 isteği (2,1,1) karşılandı"},{"type":"GRANT","proc":4,"msg":"P4 isteği (4,3,1) karşılandı"}]},
{"tick":16,"available":[4,0,2],"alloc":[[0,0,0],[0,0,0],[0,0,0],[2,2,2],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","HAZIR","HAZIR"],"pc":[5,5,3,2,2],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":3,"msg":"P3 isteği (0,1,1) karşılandı"}]},
{"tick":17,"available":[4,0,2],"alloc":[[0,0,0],[0,0,0],[0,0,0],[2,2,2],[4,3,3]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","HAZIR","HAZIR"],"pc":[5,5,3,2,3],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[]},
{"tick":18,"available":[8,3,5],"alloc":[[0,0,0],[0,0,0],[0,0,0],[2,2,2],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","HAZIR","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":4,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":19,"available":[10,5,7],"alloc":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"request":[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],"state":["BITTI","BITTI","BITTI","BITTI","BITTI"],"pc":[5,5,3,3,3],"rollbacks":[0,1,1,3,3],"deadlocked":[0,0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":3,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":19,"finished":5,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":8,"deaths":0,"wounds":8,"unsafeWaits":0,"totalWait":18,"timedOut":0,"invariantOk":1}
}
}
},
"dongu_ama_deadlock_yok": {
"compare": {
"type":"compare",
"scenario":"Döngü var ama deadlock yok",
"recovery":"rollback",
"results":[
 {"strategy":"detect","strategyName":"Tespit + Kurtarma (önlem yok)","ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":10,"timedOut":0},
 {"strategy":"banker","strategyName":"Banker's Algorithm (kaçınma)","ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":10,"timedOut":0},
 {"strategy":"waitdie","strategyName":"Wait-Die (önleme)","ticks":12,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":2,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0},
 {"strategy":"woundwait","strategyName":"Wound-Wait (önleme)","ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":0,"wounds":2,"unsafeWaits":0,"totalWait":1,"timedOut":0}
]
}
,
"traces": {
"detect": {
"type":"trace",
"scenario":"Döngü var ama deadlock yok",
"strategy":"detect",
"strategyName":"Tespit + Kurtarma (önlem yok)",
"recovery":"rollback",
"resources":[{"name":"R1","total":2},{"name":"R2","total":2}],
"processes":[
 {"name":"P1","priority":1,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P2","priority":1,"timestamp":1,"max":[1,0],"ops":3},
 {"name":"P3","priority":1,"timestamp":2,"max":[1,1],"ops":5},
 {"name":"P4","priority":1,"timestamp":3,"max":[0,1],"ops":3}],
"ticks":[
{"tick":0,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (0,1) karşılandı"},{"type":"GRANT","proc":1,"msg":"P2 isteği (1,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"P4 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[{"type":"WAIT","proc":0,"msg":"P1 (1,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":2,"msg":"P3 (0,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":4,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[]},
{"tick":5,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[]},
{"tick":6,"available":[0,1],"alloc":[[0,1],[1,0],[1,0],[0,0]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI"],"pc":[2,1,2,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[{"type":"FINISH","proc":3,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":7,"available":[0,0],"alloc":[[0,1],[1,0],[1,1],[0,0]],"request":[[1,0],[0,0],[0,0],[0,0]],"state":["BEKLIYOR","HAZIR","HAZIR","BITTI"],"pc":[2,2,3,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"P3 isteği (0,1) karşılandı"}]},
{"tick":8,"available":[1,0],"alloc":[[0,1],[0,0],[1,1],[0,0]],"request":[[1,0],[0,0],[0,0],[0,0]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI"],"pc":[2,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":9,"available":[1,1],"alloc":[[1,1],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","BITTI","BITTI","BITTI"],"pc":[3,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (1,0) karşılandı"},{"type":"FINISH","proc":2,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":10,"available":[1,1],"alloc":[[1,1],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":10,"timedOut":0,"invariantOk":1}
}
,"banker": {
"type":"trace",
"scenario":"Döngü var ama deadlock yok",
"strategy":"banker",
"strategyName":"Banker's Algorithm (kaçınma)",
"recovery":"rollback",
"resources":[{"name":"R1","total":2},{"name":"R2","total":2}],
"processes":[
 {"name":"P1","priority":1,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P2","priority":1,"timestamp":1,"max":[1,0],"ops":3},
 {"name":"P3","priority":1,"timestamp":2,"max":[1,1],"ops":5},
 {"name":"P4","priority":1,"timestamp":3,"max":[0,1],"ops":3}],
"ticks":[
{"tick":0,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (0,1) karşılandı"},{"type":"GRANT","proc":1,"msg":"P2 isteği (1,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"P4 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[{"type":"WAIT","proc":0,"msg":"P1 (1,0) istiyor ama bekliyor: yeterli boş kaynak yok"},{"type":"WAIT","proc":2,"msg":"P3 (0,1) istiyor ama bekliyor: yeterli boş kaynak yok"}]},
{"tick":4,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[]},
{"tick":5,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","HAZIR"],"pc":[2,1,2,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[]},
{"tick":6,"available":[0,1],"alloc":[[0,1],[1,0],[1,0],[0,0]],"request":[[1,0],[0,0],[0,1],[0,0]],"state":["BEKLIYOR","HAZIR","BEKLIYOR","BITTI"],"pc":[2,1,2,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[0,2],"events":[{"type":"FINISH","proc":3,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":7,"available":[0,0],"alloc":[[0,1],[1,0],[1,1],[0,0]],"request":[[1,0],[0,0],[0,0],[0,0]],"state":["BEKLIYOR","HAZIR","HAZIR","BITTI"],"pc":[2,2,3,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"P3 isteği (0,1) karşılandı"}]},
{"tick":8,"available":[1,0],"alloc":[[0,1],[0,0],[1,1],[0,0]],"request":[[1,0],[0,0],[0,0],[0,0]],"state":["BEKLIYOR","BITTI","HAZIR","BITTI"],"pc":[2,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":9,"available":[1,1],"alloc":[[1,1],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","BITTI","BITTI","BITTI"],"pc":[3,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (1,0) karşılandı"},{"type":"FINISH","proc":2,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":10,"available":[1,1],"alloc":[[1,1],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":0,"deaths":0,"wounds":0,"unsafeWaits":0,"totalWait":10,"timedOut":0,"invariantOk":1}
}
,"waitdie": {
"type":"trace",
"scenario":"Döngü var ama deadlock yok",
"strategy":"waitdie",
"strategyName":"Wait-Die (önleme)",
"recovery":"rollback",
"resources":[{"name":"R1","total":2},{"name":"R2","total":2}],
"processes":[
 {"name":"P1","priority":1,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P2","priority":1,"timestamp":1,"max":[1,0],"ops":3},
 {"name":"P3","priority":1,"timestamp":2,"max":[1,1],"ops":5},
 {"name":"P4","priority":1,"timestamp":3,"max":[0,1],"ops":3}],
"ticks":[
{"tick":0,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (0,1) karşılandı"},{"type":"GRANT","proc":1,"msg":"P2 isteği (1,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"P4 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[1,0],"alloc":[[0,1],[1,0],[0,0],[0,1]],"request":[[1,0],[0,0],[0,0],[0,0]],"state":["BEKLIYOR","HAZIR","HAZIR","HAZIR"],"pc":[2,1,0,1],"rollbacks":[0,0,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"WAIT","proc":0,"msg":"P1 (1,0) istiyor ama bekliyor: Wait-Die: kaynak sahiplerinden yaşlı, bekleyebilir"},{"type":"DIE","proc":2,"msg":"Wait-Die: P3 (ts=2), kaynağı tutan P1'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":2,"msg":"P3 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (1,0) kaynakları geri alındı, 1 tick sonra baştan başlayacak"}]},
{"tick":4,"available":[0,0],"alloc":[[1,1],[1,0],[0,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[3,1,0,1],"rollbacks":[0,0,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":5,"available":[0,0],"alloc":[[1,1],[1,0],[0,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[4,1,0,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"DIE","proc":2,"msg":"Wait-Die: P3 (ts=2), kaynağı tutan P1'den (ts=0) genç -> ÖLÜR"},{"type":"ROLLBACK","proc":2,"msg":"P3 geri sarıldı (Wait-Die, aynı timestamp ile yeniden): (0,0) kaynakları geri alındı, 2 tick sonra baştan başlayacak"}]},
{"tick":6,"available":[1,2],"alloc":[[0,0],[1,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI"],"pc":[4,1,0,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"FINISH","proc":3,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":7,"available":[1,2],"alloc":[[0,0],[1,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI"],"pc":[4,2,0,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":8,"available":[1,2],"alloc":[[0,0],[0,0],[1,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","HAZIR","BITTI"],"pc":[4,2,1,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"}]},
{"tick":9,"available":[1,2],"alloc":[[0,0],[0,0],[1,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","HAZIR","BITTI"],"pc":[4,2,2,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":10,"available":[1,1],"alloc":[[0,0],[0,0],[1,1],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","HAZIR","BITTI"],"pc":[4,2,3,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"P3 isteği (0,1) karşılandı"}]},
{"tick":11,"available":[1,1],"alloc":[[0,0],[0,0],[1,1],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","HAZIR","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":12,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,0,2,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":12,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":2,"wounds":0,"unsafeWaits":0,"totalWait":1,"timedOut":0,"invariantOk":1}
}
,"woundwait": {
"type":"trace",
"scenario":"Döngü var ama deadlock yok",
"strategy":"woundwait",
"strategyName":"Wound-Wait (önleme)",
"recovery":"rollback",
"resources":[{"name":"R1","total":2},{"name":"R2","total":2}],
"processes":[
 {"name":"P1","priority":1,"timestamp":0,"max":[1,1],"ops":5},
 {"name":"P2","priority":1,"timestamp":1,"max":[1,0],"ops":3},
 {"name":"P3","priority":1,"timestamp":2,"max":[1,1],"ops":5},
 {"name":"P4","priority":1,"timestamp":3,"max":[0,1],"ops":3}],
"ticks":[
{"tick":0,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[0,0,0,0],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":1,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[1,1,1,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":0,"msg":"P1 isteği (0,1) karşılandı"},{"type":"GRANT","proc":1,"msg":"P2 isteği (1,0) karşılandı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"},{"type":"GRANT","proc":3,"msg":"P4 isteği (0,1) karşılandı"}]},
{"tick":2,"available":[0,0],"alloc":[[0,1],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[2,1,2,1],"rollbacks":[0,0,0,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":3,"available":[1,0],"alloc":[[1,1],[0,0],[0,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["HAZIR","HAZIR","HAZIR","HAZIR"],"pc":[3,0,0,1],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"WOUND","proc":1,"msg":"Wound-Wait: yaşlı P1 (ts=0), genç P2'i (ts=1) YARALADI"},{"type":"ROLLBACK","proc":1,"msg":"P2 geri sarıldı (Wound-Wait yarası): (1,0) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"WOUND","proc":2,"msg":"Wound-Wait: yaşlı P1 (ts=0), genç P3'i (ts=2) YARALADI"},{"type":"ROLLBACK","proc":2,"msg":"P3 geri sarıldı (Wound-Wait yarası): (1,0) kaynakları geri alındı, 1 tick sonra baştan başlayacak"},{"type":"GRANT","proc":0,"msg":"P1 isteği (1,0) karşılandı"}]},
{"tick":4,"available":[0,0],"alloc":[[1,1],[1,0],[0,0],[0,1]],"request":[[0,0],[0,0],[1,0],[0,0]],"state":["HAZIR","HAZIR","BEKLIYOR","HAZIR"],"pc":[4,1,0,1],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":1,"msg":"P2 isteği (1,0) karşılandı"},{"type":"WAIT","proc":2,"msg":"P3 (1,0) istiyor ama bekliyor: Wound-Wait: daha yaşlı süreci bekliyor"}]},
{"tick":5,"available":[0,1],"alloc":[[0,0],[1,0],[1,0],[0,1]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","HAZIR"],"pc":[4,1,1,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":0,"msg":"P1 işini bitirdi ve tüm kaynaklarını bıraktı"},{"type":"GRANT","proc":2,"msg":"P3 isteği (1,0) karşılandı"}]},
{"tick":6,"available":[0,2],"alloc":[[0,0],[1,0],[1,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI"],"pc":[4,1,2,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":3,"msg":"P4 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":7,"available":[0,1],"alloc":[[0,0],[1,0],[1,1],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI"],"pc":[4,1,3,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"GRANT","proc":2,"msg":"P3 isteği (0,1) karşılandı"}]},
{"tick":8,"available":[0,1],"alloc":[[0,0],[1,0],[1,1],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","HAZIR","BITTI"],"pc":[4,1,4,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":9,"available":[1,2],"alloc":[[0,0],[1,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","BITTI","BITTI"],"pc":[4,1,4,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":2,"msg":"P3 işini bitirdi ve tüm kaynaklarını bıraktı"}]},
{"tick":10,"available":[1,2],"alloc":[[0,0],[1,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","HAZIR","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[]},
{"tick":11,"available":[2,2],"alloc":[[0,0],[0,0],[0,0],[0,0]],"request":[[0,0],[0,0],[0,0],[0,0]],"state":["BITTI","BITTI","BITTI","BITTI"],"pc":[4,2,4,2],"rollbacks":[0,1,1,0],"deadlocked":[0,0,0,0],"cycle":[],"events":[{"type":"FINISH","proc":1,"msg":"P2 işini bitirdi ve tüm kaynaklarını bıraktı"}]}
],
"metrics":{"ticks":11,"finished":4,"aborted":0,"deadlocks":0,"victims":0,"rollbacks":2,"deaths":0,"wounds":2,"unsafeWaits":0,"totalWait":1,"timedOut":0,"invariantOk":1}
}
}
}
};
