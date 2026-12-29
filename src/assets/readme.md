# Updating Assets

## `map.webp`

This is encoded as a png at 2560x2560 from inkscape (from `map.svgz`), then transcoded to webp with imagemagick:
```bash
magick map.png -define webp:lossless=true -define webp:method=6 -quality 100 map.webp
```

This doesn't affect what is served, and just saves space in the repo.
