"""Download generated images and place them on the site.

Usage:  python scripts/place-images.py hero-monsoon=https://... guruvayur-villa=https://...
Large images (hero-monsoon, listings-hero) go to public/images/ at full size;
everything else goes to public/images/listings/ at 800px wide.
"""
import io, sys, urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / 'public' / 'images'
LARGE = {'hero-monsoon', 'listings-hero'}

for arg in sys.argv[1:]:
    name, url = arg.split('=', 1)
    data = urllib.request.urlopen(url, timeout=60).read()
    im = Image.open(io.BytesIO(data)).convert('RGB')
    if name in LARGE:
        dest, q = ROOT / f'{name}.jpg', 86
    else:
        dest, q = ROOT / 'listings' / f'{name}.jpg', 82
        im = im.resize((800, round(800 * im.height / im.width)), Image.LANCZOS)
    im.save(dest, 'JPEG', quality=q, optimize=True, progressive=True)
    print(f'{dest.relative_to(ROOT.parent.parent)}  {im.size}  {dest.stat().st_size // 1024} KB')
