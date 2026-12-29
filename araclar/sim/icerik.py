from importlib import import_module
LAB = {}
for m in ('sarkac', 'vektor', 'hareket', 'manyetik', 'basinc', 'dalga', 'optik'):
    try: x = import_module('l_' + m)
    except ModuleNotFoundError as e:
        if e.name != 'l_' + m: raise
        continue
    LAB[x.AD] = x.L
