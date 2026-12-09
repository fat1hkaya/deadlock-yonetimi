#!/bin/sh
# Görselleştiricinin hazır örneklerini (visualizer/ornekler.js) C simülatörünün
# GERÇEK çıktısından üretir. output/*.json git'e girmediği için örnekler bu
# dosyada paketlenir; görselleştirici onu <script> ile yüklediğinden sunucu
# olmadan (file://) da çalışır.
#
# Kullanım: make ornekler   (ya da: sh tools/ornekleri_uret.sh)
# Simülatör deterministik olduğundan aynı kodla her çalıştırmada aynı dosya
# üretilir.
set -eu

cd "$(dirname "$0")/.."
BIN=./bin/deadlock
OUT=visualizer/ornekler.js
ORNEKLER="klasik filozoflar silberschatz dongu_ama_deadlock_yok"
STRATEJILER="detect banker waitdie woundwait"

[ -x "$BIN" ] || { echo "Önce 'make' ile $BIN derlenmeli" >&2; exit 1; }

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT INT TERM

{
    echo "/* OTOMATİK ÜRETİLDİ - elle düzenlemeyin."
    echo "   Üretmek için: make ornekler  (tools/ornekleri_uret.sh)"
    echo "   Kaynak: scenarios/*.txt, bin/deadlock karsilastir çıktısı. */"
    echo "window.DEADLOCK_ORNEKLER = {"
    ilk=1
    for id in $ORNEKLER; do
        mkdir -p "$TMP/$id"
        "$BIN" karsilastir "scenarios/$id.txt" -o "$TMP/$id" >/dev/null
        [ "$ilk" = 1 ] || echo ","
        ilk=0
        printf '"%s": {\n"compare": ' "$id"
        cat "$TMP/$id/karsilastirma.json"
        printf ',\n"traces": {\n'
        ayrac=""
        for st in $STRATEJILER; do
            printf '%s"%s": ' "$ayrac" "$st"
            cat "$TMP/$id/iz_$st.json"
            ayrac=","
        done
        printf '}\n}'
    done
    echo ""
    echo "};"
} > "$OUT.tmp"
mv "$OUT.tmp" "$OUT"
echo "Yazıldı: $OUT"
