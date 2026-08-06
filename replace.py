import os, glob, re

for file in glob.glob('src/pages/*.tsx'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    if 'AutoScrollGallery' not in content:
        # Import AutoScrollGallery if it's missing
        content = re.sub(r'(import ZoomableImage.*?;\n)', r'\1import AutoScrollGallery from \'../components/AutoScrollGallery\';\n', content)

    pattern = re.compile(r'<div className="(image-grid-\d+)">(.*?)</div>', re.DOTALL)
    new_content = pattern.sub(r'<AutoScrollGallery className="\1">\2</AutoScrollGallery>', content)

    with open(file, 'w', encoding='utf-8') as f:
        f.write(new_content)
print('Done!')
