# 홈 화면 '캘린더' 아이콘(시작 날짜 12월 24일 목요일)을 그린다: python tools/make-cal-icons.py
from PIL import Image, ImageDraw, ImageFont
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'icons')
KO = 'C:/Windows/Fonts/malgun.ttf'
NUM = 'C:/Windows/Fonts/segoeuil.ttf'
def draw(size, pad=0.0):
    S = size * 4
    im = Image.new('RGB', (S, S), 'white')
    d = ImageDraw.Draw(im)
    inner = S * (1 - 2 * pad)
    off = S * pad
    f1 = ImageFont.truetype(KO, int(inner * 0.17))
    f2 = ImageFont.truetype(NUM, int(inner * 0.56))
    d.text((S / 2, off + inner * 0.22), '목요일', font=f1, fill=(255, 59, 48), anchor='mm')
    d.text((S / 2, off + inner * 0.60), '24', font=f2, fill=(0, 0, 0), anchor='mm')
    return im.resize((size, size), Image.LANCZOS)
draw(192).save(os.path.join(OUT, 'cal-192.png'))
draw(512).save(os.path.join(OUT, 'cal-512.png'))
draw(512, 0.1).save(os.path.join(OUT, 'cal-maskable-512.png'))
draw(180).save(os.path.join(OUT, 'cal-apple-touch.png'))
print('ok')
