import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from part1 import YAMAHA, ROLAND
from part2 import BOSS, KORG
from part3 import ACETONE, KAWAI
order = [YAMAHA, ROLAND, BOSS, KORG, ACETONE, KAWAI]
try:
    from part4 import CASIO
    order.append(CASIO)
except ImportError:
    pass
try:
    from part5 import AKAI
    order.append(AKAI)
except ImportError:
    pass
out = '/home/user/rig-archive/data/co-b04.json'
with open(out, 'w', encoding='utf-8') as f:
    json.dump(order, f, ensure_ascii=False, indent=1)
    f.write('\n')
print('wrote', len(order), 'companies')
