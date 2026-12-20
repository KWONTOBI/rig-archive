#!/bin/bash
# usage: fetch.sh outname title
t=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$2")
curl -s -o "$1.txt" -w "$1 %{http_code} %{size_download}\n" "https://ja.wikipedia.org/w/index.php?title=$t&action=raw" -A "Mozilla/5.0 (research; rig-archive)"
r=$(grep -oiP '^#(REDIRECT|転送)\s*\[\[\K[^\]]+' "$1.txt" | head -1)
if [ -n "$r" ]; then sleep 2; t=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$r"); curl -s -o "$1.txt" -w "$1 -> $r %{http_code} %{size_download}\n" "https://ja.wikipedia.org/w/index.php?title=$t&action=raw" -A "Mozilla/5.0 (research; rig-archive)"; fi
