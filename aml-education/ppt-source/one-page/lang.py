import zipfile,shutil
i=zipfile.ZipFile('deck.pptx');o=zipfile.ZipFile('d2.pptx','w',zipfile.ZIP_DEFLATED)
for n in i.infolist():
    b=i.read(n.filename)
    if n.filename.startswith('ppt/slide') and n.filename.endswith('.xml'):b=b.replace(b'lang="en-US"',b'lang="ko-KR" altLang="en-US"').replace(b'altLang="en-US" altLang="en-US"',b'altLang="en-US"')
    o.writestr(n,b)
o.close();shutil.move('d2.pptx','deck.pptx')
