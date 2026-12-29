export NODE_PATH=/tmp/deck/node_modules
cd /tmp/deck/one; S=/mnt/skills/public/pptx/scripts; node build.js && python3 lang.py && python3 $S/office/validate.py deck.pptx && python3 $S/office/soffice.py --headless --convert-to pdf deck.pptx >/dev/null && rm -f s-*.jpg && pdftoppm -jpeg -r 110 deck.pdf s && python3 -c "
from PIL import Image,glob
" 2>/dev/null; python3 -c "
from PIL import Image
import glob
f=sorted(glob.glob('s-*.jpg'));print(len(f))
for k in range(0,len(f),2):
    a=[Image.open(x) for x in f[k:k+2]];o=Image.new('RGB',(sum(i.width for i in a)+10,a[0].height));x=0
    for i in a:o.paste(i,(x,0));x+=i.width+10
    o.save(f'g{k//2}.png')"
