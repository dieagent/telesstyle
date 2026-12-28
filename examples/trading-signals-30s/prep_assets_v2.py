
# Regenerate the prepared cutouts and backgrounds from the shared asset library.
# Requires Pillow and NumPy. The real screenshots and transparent logo are committed inputs.
from pathlib import Path
from PIL import Image
import numpy as np

PROJ = Path(__file__).resolve().parent
ROOT = PROJ.parent.parent
C = str(ROOT / 'assets/custom') + '/'
O = str(PROJ / 'assets') + '/'
Path(O).mkdir(parents=True, exist_ok=True)

def key_light(src, dst, lo=232, hi=250, sat_keep=True):
    im = Image.open(C+src).convert('RGB')
    a = np.array(im, dtype=np.float32)
    mn = a.min(axis=2)
    # background = bright and low saturation
    alpha = np.clip((hi - mn) / (hi - lo), 0, 1)
    out = np.dstack([a, alpha*255]).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    bbox = img.getchannel('A').point(lambda v: 255 if v>20 else 0).getbbox()
    img = img.crop(bbox)
    img.save(O+dst)
    print(dst, img.size)

def key_dark(src, dst, lo=22, hi=70):
    im = Image.open(C+src).convert('RGB')
    a = np.array(im, dtype=np.float32)
    mx = a.max(axis=2)
    alpha = np.clip((mx - lo) / (hi - lo), 0, 1)
    out = np.dstack([a, alpha*255]).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    bbox = img.getchannel('A').point(lambda v: 255 if v>20 else 0).getbbox()
    img = img.crop(bbox)
    img.save(O+dst)
    print(dst, img.size)

key_light('stickers-and-cutouts/megaphone-white-yellow-bolts.jpg', 'megaphone.png', 225, 246)
key_light('3d-packs/3d-magnifying-glass.jpg', 'magnifier.png', 225, 246)
key_light('3d-packs/3d-folder-macos-blue.jpg', 'folder-blue.png', 236, 250)
key_dark('icons-and-ui/stick-figure-thinking-question-marks.jpg', 'stick-thinking.png', 30, 90)

# backgrounds
for src, dst in [
  ('backgrounds/bg-light-grid-pastel-blobs.jpg','bg-pastel-blobs.jpg'),
  ('backgrounds/bg-purple-neon-waves.jpg','bg-neon-waves.jpg'),
  ('backgrounds/bg-light-grid-soft-shadow.jpg','bg-grid-shadow.jpg'),
  ('backgrounds/bg-light-grain-paper-texture.jpg','bg-grid-crosshair.jpg'),
  ('backgrounds/bg-dark-purple-vertical-gradient.jpg','bg-dark-purple.jpg'),
]:
    Image.open(C+src).convert('RGB').save(O+dst, quality=92)




# 1. Verified blue badge: key black background to clean alpha
im = Image.open(C+'icons-and-ui/icon-verified-badge-blue-check.jpg').convert('RGBA')
arr = np.array(im, dtype=np.float32)
lum = np.max(arr[:, :, :3], axis=2)
alpha = np.clip((lum - 18.0) / 40.0, 0.0, 1.0) * 255.0
arr[:, :, 3] = alpha
Image.fromarray(arr.astype(np.uint8)).save(O+'verified-badge.png')

# 2. Sparkle starburst: luminance -> white with alpha
im2 = Image.open(C+'icons-and-ui/icon-sparkle-starburst-white.jpg').convert('RGBA')
arr2 = np.array(im2, dtype=np.float32)
lum2 = np.mean(arr2[:, :, :3], axis=2)
alpha2 = np.clip((lum2 - 20.0) / 180.0, 0.0, 1.0) * 255.0
arr2[:, :, 0] = 255
arr2[:, :, 1] = 255
arr2[:, :, 2] = 255
arr2[:, :, 3] = alpha2
Image.fromarray(arr2.astype(np.uint8)).save(O+'sparkle-white.png')

print('Prepared all assets used by film.js.')
