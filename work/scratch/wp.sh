#!/bin/bash
lang=$1; title=$2; out=$3
for i in 1 2 3 4 5; do
curl -s -m 40 -G "https://$lang.wikipedia.org/w/api.php" --data-urlencode "action=query" --data-urlencode "prop=extracts" --data-urlencode "explaintext=1" --data-urlencode "format=json" --data-urlencode "redirects=1" --data-urlencode "titles=$title" -A "rig-archive-research/1.0" > "$out.raw"
if [ -s "$out.raw" ]; then break; fi
sleep 3
done
python3 -I -c 'import json,sys; d=json.load(open(sys.argv[1])); 
for p in d["query"]["pages"].values(): print("TITLE:",p.get("title"), "MISSING" if "missing" in p else ""); print(p.get("extract",""))' "$out.raw" > "$out"
rm -f "$out.raw"
wc -c "$out"
