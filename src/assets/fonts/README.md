# Fonts

Only `src/app/opengraph-image.tsx` reads these. The site itself loads Inter and
Shantell Sans through `next/font/google` in `src/app/layout.tsx` and does not
touch this folder.

They exist as files because `ImageResponse` needs font bytes it can hand to
satori, and satori reads only `ttf`/`otf`/`woff` -- not the `woff2` that
`next/font` emits. Its whole bundle, fonts included, must stay under 500 KB,
hence the subsetting.

Both are open source: Inter under the SIL Open Font License 1.1, Shantell Sans
under the SIL Open Font License 1.1.

To regenerate (needs `fonttools`):

```sh
# The .ttf URLs come from the Google Fonts CSS API, which only serves TrueType
# to a user agent old enough to ask for it.
curl -A "Mozilla/4.0" "https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Shantell+Sans:wght@400"

# Then, for each file it points at:
python3 -m fontTools.subset <downloaded>.ttf \
  --unicodes="U+0020-007E,U+00A0,U+00B7,U+00C0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026" \
  --layout-features="kern,liga,calt" --no-hinting --desubroutinize \
  --output-file=<name>.ttf
```

That range is ASCII, the Latin-1 letters (so `González` and `León` keep their
accents), the interpunct the card uses as a separator, and curly quotes and
dashes. Anything outside it renders as a blank box.
