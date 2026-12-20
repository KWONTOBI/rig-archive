cd /tmp/claude-0/s/355711483429/scratchpad/b07
while IFS='|' read lang t; do f=$(echo "$t" | tr ' /&()' '_____'); ../wp2.sh $lang "$t" "${lang}_$f.txt"; sleep 4; done <<LIST
de|Höfner (Musikinstrumente)
de|Framus
en|Framus
de|EMT (Unternehmen)
de|Elektromesstechnik
it|Binson
it|Farfisa
it|Meazzi
it|Echorec
en|Sonor
en|Kramer Guitars
en|Barco (manufacturer)
en|Ernst Zacharias
LIST
