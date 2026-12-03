"""Build the tone map that `DitheredLandscape` re-dithers at runtime.

The reference (`mountain-reference.jpg`) is already dithered, with ~4px cells.
Re-dithering it directly would beat against the canvas grid and produce moiré,
so we blur the dots back into continuous grays first, then shrink the result to
a small grayscale PNG the browser can sample cheaply.

Run from the repo root after replacing the reference image:

    python3 tools/landscape/build-tone-map.py

Requires Pillow (`pip3 install pillow`).
"""

from pathlib import Path

from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
SOURCE = HERE / "mountain-reference.jpg"
OUTPUT = HERE.parent.parent / "public" / "landscape" / "mountain-tone.png"

# Big enough to stay sharp on a 2560px-wide footer (the canvas runs at 1/4 res).
SIZE = (800, 200)

# About one dither cell: enough to dissolve the dots, small enough to keep ridges.
BLUR_RADIUS = 3.5


def main() -> None:
    image = Image.open(SOURCE).convert("L")
    image = image.filter(ImageFilter.GaussianBlur(BLUR_RADIUS))
    image = image.resize(SIZE, Image.LANCZOS)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT, optimize=True)
    print(f"wrote {OUTPUT.relative_to(HERE.parent.parent)} {image.size}")


if __name__ == "__main__":
    main()
