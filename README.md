# Yo! BFF Snooker Lounge website

A single static page (`index.html`) with no build step and no dependencies. It is served by GitHub Pages and by Cloudflare Workers (static assets), both of which deploy from the `main` branch.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole site: HTML, CSS and JavaScript |
| `aman.jpg`, `assets/aman.webp` | Founder photo (original, unedited) |
| `videos/` | Lounge reels and the TableTally promo, with poster images |
| `assets/hero.mp4`, `assets/hero-poster*.webp` | Hero background: a muted 16-second cut of `videos/reel4.mp4`, rotated to landscape and colour graded |
| `assets/card-*.webp` | Stills taken from the lounge reels for the game, price and party cards |
| `assets/tt-*.webp` | TableTally screens cropped from `videos/tabletally.mp4` |

All photos and screens come from Yo! BFF's own videos. Nothing is stock or AI generated.

## Preview locally

```bash
git clone https://github.com/Amyk025/yobff-website.git
cd yobff-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Merging into `main` deploys automatically to GitHub Pages and to Cloudflare (yobff-website.amykumar0725.workers.dev, and yobffclub.in once the domain is connected). To merge a branch from the terminal instead of the GitHub website:

```bash
git checkout main
git pull
git merge --no-ff <branch-name>
git push origin main
```

## Editing content

- Table names and prices: the `T` list in the script near the bottom of `index.html` (name, details, per minute, per hour). The price cards and the calculator both read from it.
- Lounge videos: the `CLIPS` list in the same script.
- Café menu, opening hours, address, phone: plain text in `index.html`.

## Rebuilding the media (optional)

Needs `ffmpeg`. The hero clip:

```bash
G="transpose=2,eq=contrast=1.1:brightness=-0.06:saturation=0.72:gamma=0.9,colorbalance=gs=-0.07:bs=0.03:rh=0.05:rm=0.03:gm=-0.06,vignette=PI/4"
ffmpeg -ss 4.8 -to 20.5 -i videos/reel4.mp4 -an -vf "$G,fps=25" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -movflags +faststart assets/hero.mp4
ffmpeg -ss 4.9 -i videos/reel4.mp4 -frames:v 1 -vf "$G" -c:v libwebp -quality 72 assets/hero-poster.webp
```
