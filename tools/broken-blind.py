"""Make a local copy without explanatory text or solution feedback."""
from pathlib import Path
import sys

html = Path(__file__).resolve().parents[1].joinpath("index.html").read_text()
start = html.index("function brokenRound(")
end = html.index("function conduct(", start)
game = html[start:end]
a = game.index("  const guide=")
b = game.index("  const f=inverse=", a)
game = game[:a] + "  $('.downbeatInfo')?.remove();\n" + game[b:]
a = game.index("    $('#invText').textContent=[")
b = game.index("    f.showBreak=", a)
game = game[:a] + """    $('#invText').textContent=[
      'White hits match. Mint belongs to A, gold to B. A wire keeps two clocks on the same beat.',
      'Wire '+(scene?wire(f.breaks[0]):'')+' broke.',
      'One wire broke. Its location is hidden.',
      f.pending!==null?'Selected '+clockNames[f.pending]+'. Tap another clock.':
      'Tap two clocks to place or move your spare wire. Maximize correctable errors with one hidden break.'
    ][scene];
""" + game[b:]
with Path(sys.argv[1]).open('x') as out:
    out.write(html[:start]+game+html[end:])
