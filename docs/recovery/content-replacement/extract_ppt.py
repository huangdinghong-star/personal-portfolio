import zipfile, os, re, json, shutil
from pathlib import Path
from xml.etree import ElementTree as ET
pptx = Path(r'D:\黄定红\Documents\黄定红2403海报调研.pptx')
root = Path(r'D:\黄定红\Documents\个人作品集')
out = root/'docs'/'recovery'/'content-replacement'
media_out = root/'public'/'user-content'/'ppt-media'
out.mkdir(parents=True, exist_ok=True)
media_out.mkdir(parents=True, exist_ok=True)
ns = {
 'a':'http://schemas.openxmlformats.org/drawingml/2006/main',
 'p':'http://schemas.openxmlformats.org/presentationml/2006/main',
 'r':'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
 'rel':'http://schemas.openxmlformats.org/package/2006/relationships'
}
def natural_key(s):
    return [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', s)]
def get_text_from_sp(sp):
    texts=[]
    for p in sp.findall('.//a:p', ns):
        parts=[]
        for node in p.iter():
            if node.tag == '{%s}t'%ns['a'] and node.text:
                parts.append(node.text)
            elif node.tag == '{%s}br'%ns['a']:
                parts.append('\n')
        txt=''.join(parts).strip()
        if txt:
            texts.append(txt)
    return '\n'.join(texts).strip()
def shape_name(sp):
    cNvPr=sp.find('.//p:cNvPr', ns)
    return cNvPr.attrib.get('name','') if cNvPr is not None else ''
def placeholder_type(sp):
    ph=sp.find('.//p:ph', ns)
    return ph.attrib.get('type','') if ph is not None else ''
slides=[]
with zipfile.ZipFile(pptx) as z:
    names=z.namelist()
    slide_files=sorted([n for n in names if re.fullmatch(r'ppt/slides/slide\d+\.xml', n)], key=natural_key)
    copied=[]
    for n in sorted([n for n in names if n.startswith('ppt/media/')]):
        target=media_out/Path(n).name
        target.write_bytes(z.read(n))
        copied.append({'source': n, 'file': str(target), 'sitePath': '/user-content/ppt-media/'+Path(n).name})
    for sf in slide_files:
        num=int(re.search(r'(\d+)', Path(sf).stem).group(1))
        tree=ET.fromstring(z.read(sf))
        rels={}
        rel_name=f'ppt/slides/_rels/slide{num}.xml.rels'
        if rel_name in names:
            rel_tree=ET.fromstring(z.read(rel_name))
            for rel in rel_tree:
                rid=rel.attrib.get('Id')
                target=rel.attrib.get('Target')
                if target and target.startswith('../media/'):
                    rels[rid]='/user-content/ppt-media/'+Path(target).name
                else:
                    rels[rid]=target
        shapes=[]
        all_text=[]
        for sp in tree.findall('.//p:sp', ns):
            txt=get_text_from_sp(sp)
            if txt:
                shapes.append({'name': shape_name(sp), 'placeholder': placeholder_type(sp), 'text': txt})
                all_text.append(txt)
        pics=[]
        for pic in tree.findall('.//p:pic', ns):
            name=shape_name(pic)
            blip=pic.find('.//a:blip', ns)
            rid=blip.attrib.get('{%s}embed'%ns['r']) if blip is not None else None
            pics.append({'name': name, 'rid': rid, 'sitePath': rels.get(rid)})
        slides.append({'slide': num, 'texts': all_text, 'shapes': shapes, 'pictures': pics})
(out/'ppt-content.json').write_text(json.dumps({'source': str(pptx), 'slides': slides, 'media': copied}, ensure_ascii=False, indent=2), encoding='utf-8')
lines=['# PPT 内容提取\n', f'- 来源: `{pptx}`', f'- 幻灯片: {len(slides)} 页', f'- 媒体文件: {len(copied)} 个', '']
for s in slides:
    lines.append(f'## Slide {s["slide"]}')
    if s['texts']:
        for t in s['texts']:
            lines.append('- ' + t.replace('\n',' / '))
    else:
        lines.append('- （无文本）')
    if s['pictures']:
        lines.append('  图片: ' + ', '.join([p.get('sitePath') or p.get('name') or '?' for p in s['pictures']]))
    lines.append('')
(out/'ppt-notes.md').write_text('\n'.join(lines), encoding='utf-8')
print(json.dumps({'slides': len(slides), 'media': len(copied), 'notes': str(out/'ppt-notes.md')}, ensure_ascii=False))
