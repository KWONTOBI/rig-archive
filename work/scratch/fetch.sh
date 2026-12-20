#!/bin/bash
# usage: fetch.sh title...
for t in "$@"; do f=$(echo "$t"|tr -d "()'&,"); [ -s "$f.txt" ] && continue
 for i in 1 2 3 4 5 6; do curl -s -A "RigArchiveBot/0.1 (research; contact none)" "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&titles=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$t")&format=json" > _raw.json
  if python3 -c "import json;json.load(open('_raw.json'))" 2>/dev/null; then python3 -c "import json;d=json.load(open('_raw.json'));p=list(d['query']['pages'].values())[0];print(p.get('extract',''))" > "$f.txt"; break; fi; sleep 6; done
 echo "$f $(wc -c <"$f.txt" 2>/dev/null)"; sleep 1.5; done
