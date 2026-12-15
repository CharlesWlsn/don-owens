"""
Generates the drifting atmosphere sprites in public/textures/:
  smoke-a.webp, smoke-b.webp  (gray wisps on transparent, for dark sections)
  cloud-a.webp, cloud-b.webp  (white puffs on transparent, for sky backgrounds)
  cloud-pale-a.webp, cloud-pale-b.webp  (white puffs with blue-gray shaded
      undersides, so they still read on near-white sections)

Each tile is 2:1 and wraps seamlessly left-to-right, so a CSS translate loop
never shows a seam. Noise is built in frequency space (1/f^beta), which is
periodic by construction.

Run: python3 scripts/gen-atmosphere.py
"""
import numpy as np
from PIL import Image, ImageFilter

W, H = 640, 320
OUT = "public/textures"


def fractal(seed, beta, sx=1.0, lo=1.5):
    """Periodic 1/f^beta noise. sx > 1 stretches features horizontally."""
    rng = np.random.default_rng(seed)
    white = rng.standard_normal((H, W))
    kx = np.fft.fftfreq(W)[None, :] * W  # cycles per tile width
    ky = np.fft.fftfreq(H)[:, None] * H  # cycles per tile height
    k = np.sqrt((kx * H * sx / W) ** 2 + ky**2)  # x frequencies weigh sx times more
    k[0, 0] = 1
    amp = 1 / k**beta
    amp[k < lo] = 0  # drop near-DC terms so there is no one giant blob
    n = np.real(np.fft.ifft2(np.fft.fft2(white) * amp))
    n -= n.mean()
    return n / n.std()


def soften(a, r):
    """Gaussian blur that wraps horizontally, so the seam stays invisible."""
    img = Image.fromarray((np.tile(a, (1, 3)) * 255).astype(np.uint8), "L")
    b = np.asarray(img.filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
    return b[:, W : 2 * W]


def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def band(center, width):
    """Soft vertical band so mass gathers in parts of the frame, not uniformly."""
    y = np.linspace(0, 1, H)[:, None]
    return np.exp(-(((y - center) / width) ** 2))


def save(name, rgb, alpha):
    """rgb is one (r, g, b) color or a per-pixel (H, W, 3) array."""
    a = (np.clip(alpha, 0, 1) * 255).astype(np.uint8)
    color = np.broadcast_to(np.asarray(rgb, np.float32), (H, W, 3))
    img = np.dstack([np.clip(color, 0, 255).astype(np.uint8), a])
    Image.fromarray(img, "RGBA").save(f"{OUT}/{name}.webp", quality=70, method=6, alpha_quality=90)


# Smoke: long horizontal wisps, low contrast, gathered in bands.
for name, seed, bands in [
    ("smoke-a", 7, [(0.28, 0.2), (0.75, 0.24)]),
    ("smoke-b", 23, [(0.5, 0.3)]),
]:
    n = fractal(seed, 2.1, sx=2.2, lo=2.5) + 0.45 * fractal(seed + 1, 1.7, sx=2.6, lo=6)
    mass = np.clip(sum(band(c, w) for c, w in bands), 0, 1)
    alpha = soften(smoothstep(-0.5, 1.7, n) * mass, 2) * 0.75
    save(name, (196, 208, 212), alpha)

# Clouds: puffier, rounder, brighter cores with soft edges.
for name, seed, bands in [
    ("cloud-a", 11, [(0.25, 0.2), (0.72, 0.2)]),
    ("cloud-b", 41, [(0.48, 0.28)]),
]:
    n = fractal(seed, 2.8, sx=1.6) + 0.2 * fractal(seed + 1, 1.8, sx=1.3, lo=5)
    mass = np.clip(sum(band(c, w) for c, w in bands), 0, 1)
    alpha = soften(smoothstep(0.1, 1.6, n) * mass, 2.5) * 0.95
    save(name, (255, 255, 255), alpha)

# Pale clouds: same puffs, lit from above. Pixels with more cloud above them
# fall into shade, which gives each puff an edge on near-white backgrounds.
# The darkest composite stays above luminance 0.65, which keeps the text in
# those sections (ocean-900/80, ocean-700 eyebrows) at WCAG AA.
WHITE = np.array([255, 255, 255], np.float32)
SHADE = np.array([178, 204, 224], np.float32)
for name, seed, bands in [
    ("cloud-pale-a", 5, [(0.3, 0.22), (0.75, 0.2)]),
    ("cloud-pale-b", 17, [(0.5, 0.3)]),
]:
    n = fractal(seed, 2.8, sx=1.6) + 0.2 * fractal(seed + 1, 1.8, sx=1.3, lo=5)
    mass = np.clip(sum(band(c, w) for c, w in bands), 0, 1)
    alpha = soften(smoothstep(0.1, 1.6, n) * mass, 2.5)
    padded = np.vstack([np.zeros((48, W), np.float32), alpha])
    above = np.mean([padded[48 - d : 48 - d + H] for d in range(4, 48, 4)], axis=0)
    shade = np.clip(above * 1.3, 0, 1)[..., None] * 0.8
    save(name, WHITE * (1 - shade) + SHADE * shade, np.clip(alpha * 1.1, 0, 1))
