"""Generate a local, unhinted playtest copy. Give each player a separate browser."""
from pathlib import Path
import sys

s = Path(__file__).resolve().parents[1].joinpath('index.html').read_text()
start = s.index('function bitRound(')
end = s.index('function drawBit(', start)
game = s[start:end]
a = game.index('  else{\n    const apply=')
b = game.index('  function update(', a)
game = game[:a] + game[b:]
a = game.index("    $('#invText').textContent=")
b = game.index('    f.caption=', a)
game = game[:a] + """    $('#invText').textContent=last?
      'Choose a comparison to separate the pair.':
      'Tap letters to change labels. Give linked letters different labels. Move on whenever you like.';
""" + game[b:]
game = game.replace("['64 · One bit','256 · Triangle','256 · Less noise','256 · Third label','256 · Last pair']",
                    "['I · 64','II · 256','III · 256','IV · 256','V · 256']")
game = game.replace('if(scene===2)f.marks=[0,1,0];','if(!last)f.marks.fill(0);')
out = Path(sys.argv[1])
if out.exists():
    raise FileExistsError(out)
out.write_text((s[:start]+game+s[end:]).replace('Three groups can sound alike. Can one trusted bit tell them apart?', 'Explore five movements.'))
