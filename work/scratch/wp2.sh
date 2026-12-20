#!/bin/bash
lang=$1; title=$2; out=$3
for i in 1 2 3 4 5 6 7 8; do
code=$(curl -s -m 40 -G "https://$lang.wikipedia.org/w/api.php" --data-urlencode "action=query" --data-urlencode "prop=extracts" --data-urlencode "explaintext=1" --data-urlencode "format=json" --data-urlencode "redirects=1" --data-urlencode "titles=$title" -A "rig-archive-research/1.0 (educational)" -o "$out.raw" -w "%{http_code}")
if [ "$code" = "200" ]; then break; fi
sleep 35
done
python3 -I -c 'import json,sys; d=json.load(open(sys.argv[1])); 
for p in d["query"]["pages"].values(): print("TITLE:",p.get("title"), "MISSING" if "missing" in p else ""); print(p.get("extract",""))' "$out.raw" > "$out" 2>/dev/null
rm -f "$out.raw"
echo "$(wc -c < "$out") $out"
