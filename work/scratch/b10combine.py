import json, os, sys
order = ["moog","buchla","arp","ems","sequential","oberheim","emu","fairlight","ppg","mellotron","behringer","novation","native-instruments"]
d = "/tmp/claude-0/s/355711483429/scratchpad/b10parts"
out = []
for cid in order:
    p = os.path.join(d, cid + ".json")
    if os.path.exists(p):
        with open(p, encoding="utf-8") as f:
            out.append(json.load(f))
with open("/home/user/rig-archive/data/co-b10.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(len(out), [c["id"] + ":" + str(len(c["timeline"])) for c in out])
