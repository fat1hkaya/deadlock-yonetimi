# Deadlock Yönetim Simülatörü

İşletim Sistemleri dersi, 10. grup projesi: **İşlem Yığılmasını Yönetme**.

> Modülün işletim sisteminde "deadlock" durumunu tespit etmesi ve çözmesi
> gerekmektedir. Banker's Algorithm veya Wait-Die algoritmalarını içerebilir.

Proje üç parçadan oluşur:

| Parça | Dil | Ne yapar |
|---|---|---|
| `bin/deadlock` | C | Süreç ve kaynak simülatörü. Deadlock'u tespit eder, kurtarma ile çözer ve Banker's, Wait-Die, Wound-Wait stratejileriyle karşılaştırır |
| `bin/gercek_deadlock` | C + pthreads | Gerçek thread'ler gerçek mutex'lerde kilitlenir. Bir gözetleyici thread deadlock'u yakalayıp çözer |
| `visualizer/index.html` | HTML/JS | Simülatörün ürettiği JSON izini tarayıcıda adım adım oynatır |

## Derleme ve çalıştırma

Linux ya da WSL (Ubuntu) üzerinde:

```sh
sudo apt install build-essential    # bir kez
make                                # bin/deadlock ve bin/gercek_deadlock
make test                           # algoritma testleri
```

Örnek komutlar:

```sh
./bin/deadlock                                            # etkileşimli menü
./bin/deadlock calistir scenarios/klasik.txt -s detect    # tespit + kurtarma
./bin/deadlock calistir scenarios/filozoflar.txt -s waitdie
./bin/deadlock calistir scenarios/klasik.txt -s detect -k abort
./bin/deadlock karsilastir scenarios/silberschatz.txt     # 4 stratejiyi kıyasla
./bin/deadlock banker scenarios/silberschatz.txt P1 1 0 2 P4 3 3 0 P0 0 2 0
./bin/deadlock rastgele 42 -p 6 -r 3 -s banker

./bin/gercek_deadlock raw 5      # gerçek kilitlenme, tespit edilir
./bin/gercek_deadlock cozum 5    # tespit + kurban seçimi ile çözüm
./bin/gercek_deadlock sirali 5   # kilit sıralaması ile önleme
```

Her çalıştırma `output/iz.json` dosyasını yazar (`karsilastir` komutu
`output/karsilastirma.json` ve `output/iz_<strateji>.json` dosyalarını yazar).
`visualizer/index.html` dosyasını tarayıcıda açıp bu JSON dosyalarını
sürükleyip bırakın. Sunumda daha pratik bir yol da var: proje klasöründe
küçük bir sunucu başlatıp dosyaları adresten yükletebilirsiniz:

```sh
python3 -m http.server 8000
# tarayıcıda:
# http://localhost:8000/visualizer/?iz=../output/iz.json
# http://localhost:8000/visualizer/?iz=../output/karsilastirma.json
```

Oynatma sırasında deadlock oluştuğu anda görselleştirici kendiliğinden durur.

**Livelock ve starvation önlemleri:**
- Bir süreç 3 kez geri sarıldıktan sonra yine kurban seçilirse sonlandırılır.
  Böylece aynı süreçlerin sürekli aynı deadlock'a girmesi (livelock) engellenir.
- Wait-Die'da genç bir süreç, daha yaşlı bir sürecin beklediği kaynağı kapamaz.
  Böylece en yaşlı süreç her zaman ilerler (starvation olmaz).
- `make test`, 200 rastgele senaryoda 4 stratejinin hepsinin bittiğini doğrular.

## Uygulanan yöntemler

| Yöntem | Tür | Dosya |
|---|---|---|
| Tespit algoritması (çok örnekli, Silberschatz) | Tespit | `src/detection.c` |
| Wait-for graph + DFS ile döngü arama | Tespit / açıklama | `src/detection.c` |
| Kurban seçimi (maliyet + starvation önlemi), rollback, abort | Kurtarma | `src/recovery.c`, `src/simulator.c` |
| Banker's Algorithm (güvenlik ve istek algoritması) | Kaçınma | `src/banker.c` |
| Wait-Die | Önleme | `src/simulator.c` |
| Wound-Wait | Önleme | `src/simulator.c` |
| Gerçek pthreads deadlock'u + gözetleyici thread | Tespit + çözüm | `demo/gercek_deadlock.c` |

**Kurban maliyeti:**
`öncelik×10 + ilerleme×2 + tutulan kaynak + önceki geri sarma×15`.
En düşük maliyetli süreç kurban seçilir. Son terim, aynı sürecin sürekli
kurban seçilmesini (starvation) engeller.

## Senaryo dosyası biçimi

```
NAME Klasik iki süreçli deadlock
RESOURCES Yazici Tarayici      # kaynak tipleri
TOTAL 1 1                      # her tipten kaç adet var

PROCESS P0 PRIORITY 2          # isteğe bağlı: TIMESTAMP n, MAX v, ALLOC v
REQ 1 0                        # kaynak iste
WORK 2                         # 2 tick çalış
REQ 0 1
REL 1 1                        # kaynak bırak
END
```

`MAX` yazılmazsa betiğin gerektirdiği en yüksek miktar kullanılır.
`ALLOC` başlangıç tahsisidir (ders kitabı örnekleri için).

| Senaryo | Gösterdiği şey |
|---|---|
| `klasik.txt` | İki süreç, iki kaynak, ters sıra: en basit deadlock |
| `filozoflar.txt` | Yemek Yiyen Filozoflar: 5'li döngüsel bekleme |
| `silberschatz.txt` | Ders kitabındaki Banker's örneği. Önlem yoksa deadlock oluşur, Banker güvensiz isteği erteler |
| `dongu_ama_deadlock_yok.txt` | Çok örnekli kaynakta döngü olduğu hâlde deadlock yok |

## Klasör yapısı

```
include/   başlık dosyaları (model, algoritmalar, simülatör, senaryo, iz)
src/       C kaynak kodu
demo/      pthreads ile gerçek deadlock demosu
tests/     ders kitabı örnekleriyle birim testleri
scenarios/ hazır senaryolar
visualizer/ tarayıcı görselleştiricisi
output/    üretilen JSON izleri
```
