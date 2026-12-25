"""Run from project root with fonttools and brotli installed."""
from pathlib import Path
from shutil import copyfile
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

output = Path(__file__).parent
for face, weight in [('sans', 425), ('serif', 500)]:
    family = f'noto-{face}-ethiopic'
    source = Path('node_modules/@fontsource-variable') / family
    font = TTFont(source / 'files' / f'{family}-ethiopic-wght-normal.woff2')
    instantiateVariableFont(font, {'wght': weight}, inplace=True)
    font.save(output / f'{face}.woff2')
    copyfile(next(source.glob('LICENSE*')), output / f'{face}-LICENSE.txt')
