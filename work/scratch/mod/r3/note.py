import re,sys
n=int(sys.argv[2]) if len(sys.argv)>2 else 5000
t=open(sys.argv[1]).read().replace("\n"," ")
t=re.sub(r"\s+"," ",t)
i=t.find("Price Realised")
m=re.search(r"Lot (\d+)",t[max(0,i-300):i])
print("##",sys.argv[1],"LOT",m.group(1) if m else "?", t[i:i+30])
j=t.find(" Details ",i)
k=t.find("Specialist note",i)
print("DETAILS:",t[j:j+900])
print("NOTE:",t[k:k+n] if k>0 else "")
