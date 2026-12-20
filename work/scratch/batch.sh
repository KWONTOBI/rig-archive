cd /tmp/claude-0/s/355711483429/scratchpad/b07
while IFS='|' read lang t; do f=$(echo "$t" | tr ' /&()' '_____'); ../wp2.sh $lang "$t" "${lang}_$f.txt"; sleep 4; done <<LIST
en|Warwick (guitar manufacturer)
en|Sadowsky
en|Stuart Spector
de|ENGL
de|Hughes & Kettner
de|Warwick (Unternehmen)
de|Höfner
de|Elektro-Mess-Technik
de|Clavinet
de|Pianet
it|Farfisa
it|Binson
it|Meazzi
it|Markbass
en|Ken Smith Basses
en|Framus
en|Aguilar Amplification
en|David Boonshoft
en|Ned Steinberger
en|Rick Turner (luthier)
en|Clavinet
en|Ernst Zacharias
en|Farfisa
en|Hohner
en|Höfner
en|Eden Electronics
en|Steinberger
LIST
