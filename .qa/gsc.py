import sys
from collections import defaultdict

import openpyxl

path = sys.argv[1]
wb = openpyxl.load_workbook(path, data_only=True)

out = []
out.append('HOJAS: ' + ', '.join(wb.sheetnames))

# Consultas
ws = wb['Consultas']
rows = list(ws.iter_rows(min_row=2, values_only=True))
rows = [r for r in rows if r[0]]
rows_sorted = sorted(rows, key=lambda r: (-(r[2] or 0), -(r[1] or 0)))

total_impr = sum((r[2] or 0) for r in rows)
total_clicks = sum((r[1] or 0) for r in rows)
out.append('')
out.append('CONSULTAS: %d · impresiones %d · clics %d' % (len(rows), total_impr, total_clicks))
out.append('')
out.append('%-52s %6s %7s %7s %6s' % ('consulta', 'clics', 'impr', 'ctr%', 'pos'))
for r in rows_sorted:
    q, c, i, ctr, pos = r[0], r[1] or 0, r[2] or 0, r[3] or 0, r[4] or 0
    out.append('%-52s %6d %7d %7.1f %6.1f' % (q[:52], c, i, ctr * 100, pos))

# Gráfico: por mes
ws2 = wb['Gráfico']
g = [r for r in ws2.iter_rows(min_row=2, values_only=True) if r[0]]
by_month = defaultdict(lambda: [0, 0])
for fecha, clics, impr, ctr, pos in g:
    key = str(fecha)[:7]
    by_month[key][0] += clics or 0
    by_month[key][1] += impr or 0
out.append('')
out.append('POR MES (clics / impresiones):')
for k in sorted(by_month):
    out.append('  %s  %5d clics  %6d impr' % (k, by_month[k][0], by_month[k][1]))
out.append('  TOTAL %d clics / %d impr · promedio %.1f imp/día' % (
    sum(v[0] for v in by_month.values()), sum(v[1] for v in by_month.values()),
    sum(v[1] for v in by_month.values()) / max(1, len(g))))

# Páginas y dispositivos
for name in ['Páginas', 'Dispositivos', 'Países']:
    if name not in wb.sheetnames:
        continue
    wsx = wb[name]
    out.append('')
    out.append(name.upper() + ':')
    for r in wsx.iter_rows(min_row=2, values_only=True):
        if not r[0]:
            continue
        out.append('  %-50s clics %4d · impr %5d · pos %.1f' % (str(r[0])[:50], r[1] or 0, r[2] or 0, r[4] or 0))

open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(out))
print('ok')
