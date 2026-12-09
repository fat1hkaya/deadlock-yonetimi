# Deadlock Yönetim Simülatörü

İşletim Sistemleri dersi, 10. grup projesi: **İşlem Yığılmasını Yönetme**.

> Modülün işletim sisteminde "deadlock" durumunu tespit etmesi ve çözmesi
> gerekmektedir. Banker's Algorithm veya Wait-Die algoritmalarını içerebilir.

Proje üç parçadan oluşur:

| Parça | Dil | Ne yapar |
|---|---|---|
| `bin/deadlock` | C | Süreç ve kaynak simülatörü. Deadlock'u tespit eder, kurtarma ile çözer ve Banker's, Wait-Die, Wound-Wait stratejileriyle karşılaştırır |
| `bin/gercek_deadlock` | C + pthreads | Gerçek thread'ler gerçek mutex'lerde kilitlenir. Bir gözetleyici thread deadlock'u yakalayıp çözer |
| `visualizer/index.html` | HTML/JS | Simülatörün ürettiği JSON izini tarayıcıda adım adım oynatır ve stratejileri karşılaştırır |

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

Her çalıştırma `output/iz.json` dosyasını yazar. `karsilastir` komutu
`output/karsilastirma.json` ve `output/iz_<strateji>.json` dosyalarını yazar;
`-o klasör` ile başka bir klasöre yazdırabilirsiniz.

## Görselleştirici

`visualizer/index.html` dosyasını tarayıcıda açmanız yeterli; sunucu ya da
internet gerekmez. Dört hazır örnek (`klasik`, `filozoflar`, `silberschatz`,
`dongu_ama_deadlock_yok`) sayfaya gömülüdür ve doğrudan oynatılabilir. Bu
örnekler simülatörün gerçek çıktısından üretilir ve depoda
`visualizer/ornekler.js` olarak durur (`output/` git'e girmez):

```sh
make ornekler    # 4 senaryoyu 4 stratejiyle çalıştırıp ornekler.js'i yeniden üretir
```

Kendi izlerinizi yüklemek için:

- **JSON aç** düğmesi ya da sayfaya sürükle-bırak (birden çok dosya seçilebilir;
  yüklenenler üstteki listeden seçilir).
- Proje klasöründe sunucu başlatıp adresten yükleme (`?iz=` tekrarlanabilir):

```sh
python3 -m http.server 8000
# http://localhost:8000/visualizer/?iz=../output/iz.json
# http://localhost:8000/visualizer/?iz=../output/karsilastirma.json&iz=../output/iz_detect.json
```

- Doğrudan örnek açma: `index.html?ornek=klasik`; hemen oynatmak için
  `index.html?ornek=klasik&oynat`.

Hatalı ya da eksik alanlı bir JSON çizilmez. Sayfada dosya adıyla birlikte
Türkçe bir hata gösterilir ve o an açık olan iz korunur.

Oynatıcıda deadlock adımları zaman çizgisinde kırmızıyla işaretlenir ve
"Deadlock adımları" düğmeleriyle doğrudan açılır. Oynatma gerçek bir deadlock
adımında kendiliğinden durur. Deadlock kararı izdeki `deadlocked` alanından,
kırmızı döngü ise `cycle` alanından gelir. Bu yüzden "döngü var ama deadlock
yok" senaryosunda yanlış alarm verilmez. Graf, kurtarmadan önceki durumu
gösterir; kurban, geri sarma/sonlandırma ve çözülme olayları yanda sırayla
listelenir.

Klavye: ← → adım, Home/End ilk/son adım, Boşluk oynat/duraklat, F tam ekran.
Odak bir düğmede, listede ya da zaman çizgisindeyse kısayollar devre dışıdır.

Masaüstünde (en az 1024×600) oynatıcı tek ekrana sığar. Graf kalan alanı
doldurur; süreç/matris tablosu ve olay günlüğü sekmelerdedir. Büyük
monitörlerde (1800 px ve üstü) yazılar ve düğmeler orantılı büyür. Telefonda
bölümler alt alta dizilir.

### Sunum akışı (yaklaşık 8 dakika)

0. Sayfayı açıp **F** ile tam ekrana geçin.
1. **Klasik deadlock (2 dk):** Ana sayfadaki "Klasik deadlock'u oynat" düğmesi.
   Oynatma t=4'te durur. P0 ve P1'in birbirinin kaynağını beklediğini
   "Hangi süreç hangi kaynağı bekliyor?" bölümünden okuyun. Sağdaki listede
   DEADLOCK → KURBAN → GERİ SARMA → ÇÖZÜLDÜ sırasını gösterin ve bir adım
   ilerleyerek sistemin devam ettiğini gösterin.
2. **Döngü var ama deadlock yok (1 dk):** Mavi "bekleme döngüsü var ama
   deadlock YOK" bandı çıkar. Çok örnekli kaynakta döngünün gerekli ama
   yeterli olmadığını anlatın.
3. **Silberschatz / Banker (2 dk):** Banker stratejisinde t=1'deki
   "Banker ertelemesi" olayını gösterin. Ardından "⇄ Karşılaştırmayı göster"
   ile önlemsiz çalıştırmanın deadlock'a girdiğini, Banker'ın girmediğini
   kıyaslayın. İsterseniz terminalde kitaptaki istek sırasını da çalıştırın:
   `./bin/deadlock banker scenarios/silberschatz.txt P1 1 0 2 P0 0 2 0`.
4. **Filozoflar ve karşılaştırma (2 dk):** Beşli döngü, ardından dört
   stratejinin süre, bekleme, Wait-Die ölümü ve Wound-Wait yarası sayaçları.
   Kartlardaki "Bu stratejinin izini aç" düğmesi ilgili ize geçer.
5. **Gerçek thread'ler (1 dk):** Terminalde `./bin/gercek_deadlock raw 5`
   (kilitlenir, gözetleyici yakalar, çıkış kodu 3), sonra `cozum 5` ve
   `sirali 5`.

Telefondan sunulacaksa `visualizer/` klasörünü (`index.html` + `ornekler.js`) telefona kopyalayıp
`index.html`'i açmak yeterlidir. Graf telefonda okunur boyutta kalır;
geniş graflar kendi alanında kaydırılır ve −/+/Sığdır düğmeleriyle
yakınlaştırılır.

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
| `silberschatz.txt` | Ders kitabındaki Banker's örneği. Önlem yoksa deadlock oluşur, Banker güvensiz isteği (P1'in (1,0,2)'si) erteler |
| `dongu_ama_deadlock_yok.txt` | Çok örnekli kaynakta döngü olduğu hâlde deadlock yok |

## Klasör yapısı

```
include/   başlık dosyaları (model, algoritmalar, simülatör, senaryo, iz)
src/       C kaynak kodu
demo/      pthreads ile gerçek deadlock demosu
tests/     ders kitabı örnekleriyle birim testleri (+ yoğun 16 süreçlik iz)
scenarios/ hazır senaryolar
visualizer/ tarayıcı görselleştiricisi ve gömülü örnekler (ornekler.js)
tools/     ornekler.js üretici betiği
output/    üretilen JSON izleri
```
