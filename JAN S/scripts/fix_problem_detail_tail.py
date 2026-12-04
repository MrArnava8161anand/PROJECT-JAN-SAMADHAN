from pathlib import Path
import re
p = Path('/home/ubuntu/jan-samadhan/client/src/pages/ProblemsPage.tsx')
s = p.read_text()
pattern = r'(<SolvedReportCard report=\{solvedReport\} assignments=\{assignments\} />)<Card className="border-\[#dfe7dc\] bg-white"><CardContent className="p-6"><h3 className="font-black text-\[#17352b\]">Evidence attached</h3>.*?</CardContent></Card></aside>'
s2, count = re.subn(pattern, r'</CardContent></Card>\1</aside>', s, count=1, flags=re.S)
if count != 1:
    raise SystemExit('duplicate evidence-card tail not found')
p.write_text(s2)
print('problem detail tail repaired')
