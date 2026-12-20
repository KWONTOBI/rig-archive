import re,sys
kw=re.compile(r"gibson|fender|epiphone|selmer|maccaferri|amplifier|\bamps?\b|vox\b|marshall|gretsch|stratocaster|telecaster|martin\b|bigsby|ampex|echoplex|national\b|rickenbacker|danelectro|silvertone|valco|supro|dumble|coricidin|ovation|jackson|b\.c\. rich|esp\b|mesa|hiwatt|lowden|guild|takamine|kay\b|harmony\b|\bles paul (custom|standard|junior|model)|bottleneck|pedal|fuzz|wah|resonator|dobro|weissenborn|strings|pickup|humbucker|string-bender|b-bender|log\b|tremolo",re.I)
for f in sys.argv[1:]:
  t=open(f,encoding='utf-8',errors='ignore').read()
  t=re.sub(r"<ref[^>]*/>","",t); t=re.sub(r"<ref.*?</ref>","",t,flags=re.S); t=re.sub(r"\{\{(?:cite|Cite)[^}]*\}\}","",t)
  t=re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]",r"\1",t)
  sents=re.split(r"(?<=[.!?])\s+|\n",t)
  out=[s.strip() for s in sents if kw.search(s) and len(s)<600 and not s.strip().startswith(('*','|','{','['))]
  print("=====",f); print("\n".join("- "+s[:350] for s in out[:30]))
