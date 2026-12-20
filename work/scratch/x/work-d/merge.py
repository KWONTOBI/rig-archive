import json, glob, os, sys
D = os.path.dirname(os.path.abspath(__file__))
F = os.path.join(D, 'frag')
def load(name, default):
    p = os.path.join(F, name)
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else default
head = load('head.json', {"title": "한국 악기 산업사", "intro": ""})
chapters = [json.load(open(p, encoding='utf-8')) for p in sorted(glob.glob(os.path.join(F, 'ch*.json')))]
out = {
  "title": head["title"], "intro": head["intro"],
  "chapters": chapters,
  "timeline": sorted(load('timeline.json', []), key=lambda e: e["y"]),
  "oem": load('oem.json', []),
  "companies": load('companies.json', []),
  "people": load('people.json', []),
}
# global sources: union of all sources in order, dedupe by url
seen, allsrc = set(), []
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == 'sources' and isinstance(v, list):
                for s in v:
                    if s['url'] not in seen:
                        seen.add(s['url']); allsrc.append(s)
            else: walk(v)
    elif isinstance(o, list):
        for x in o: walk(x)
walk(out)
out["sources"] = allsrc
json.dump(out, open('/home/user/rig-archive/data/x-korea.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(chapters), 'chapters', len(out['timeline']), 'timeline', len(out['oem']), 'oem', len(out['companies']), 'companies', len(out['people']), 'people', len(allsrc), 'sources')
