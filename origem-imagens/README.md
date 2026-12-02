# Originais das fotos de marca

PNGs fonte das variantes em `public/marca/` (AVIF / WebP / JPEG). Não entram no deploy do Worker.

```bash
python3 <<'PY'
from pathlib import Path
from PIL import Image

marca = Path('public/marca')
origem = Path('origem-imagens')

def save_variants(src: Path, widths: list[int], stem: str):
    im = Image.open(src).convert('RGB')
    for w in widths:
        ratio = w / im.width
        size = (w, max(1, round(im.height * ratio))) if w < im.width else im.size
        resized = im if size == im.size else im.resize(size, Image.Resampling.LANCZOS)
        for ext, fmt, kwargs in [
            ('avif', 'AVIF', dict(quality=58, speed=4)),
            ('webp', 'WEBP', dict(quality=72, method=6)),
            ('jpg', 'JPEG', dict(quality=78, optimize=True, progressive=True)),
        ]:
            resized.save(marca / f'{stem}-{w}.{ext}', format=fmt, **kwargs)

save_variants(origem / 'hero-assinatura.png', [720, 1200], 'hero-assinatura')
save_variants(origem / 'retrato.png', [480, 720], 'retrato')
PY
```
