# Yo! BFF Snooker Lounge website

A static, multi-page site with no runtime dependencies (plain HTML, CSS and JavaScript; fonts from Google Fonts). It is served by GitHub Pages and by Cloudflare Workers (static assets), both of which deploy automatically from the `main` branch.

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | Home: hero, TableTally teaser, the club, experiences, lounge films and gallery, tables and prices, reservations, membership, café, community and events, founder, Google rating, franchise and investors, FAQ, visit |
| `/tabletally/` | `tabletally/index.html` | TableTally product page with real app screens, both videos and a demo request form |
| `/investors/` | `investors/index.html` | Investor relations: vision, business model (current vs proposed), proposed roadmap, enquiry form |
| `/franchise/` | `franchise/index.html` | Franchise: proposed model, location needs, process, enquiry form |
| `/privacy/`, `/terms/` | | Draft policies, to be reviewed |
| `404.html` | | Not found page |

Old links such as `/#prices`, `/#reels`, `/#software`, `/#founder`, `/#franchise`, `/#faq` and `/#visit` still work.

## Editing content (no coding needed)

Open **`assets/content.js`** and change the values. Every page reads from it:

- phone, WhatsApp number, Instagram, address, Google Maps link, opening hours
- Google rating and review count
- tables and prices (the price list, table showcase and booking calculator all use this list)
- café menu
- membership benefits and plans (plans stay "shared on enquiry" while the list is empty)
- events (only upcoming events show; when there are none the page says so and points to Instagram)
- lounge films and the founder's statement

**Investor metrics** live separately in **`assets/metrics.js`**. Keep the list empty until figures are approved for public view; the metrics panel on `/investors/` stays hidden while it is empty.

## Page templates

The HTML pages are built from templates in `_src/` that share one header, navigation and footer. After changing a template or the shared header/footer in `_src/build.py`, run:

```bash
python3 _src/build.py
```

Content in `assets/content.js` does not need a rebuild.

## Forms and bookings

The site has no server. Booking, membership, event, TableTally demo, franchise and investor forms check the fields, block simple spam (hidden honeypot field and a minimum fill time), then open WhatsApp to +91 99101 46925 with the details written out. Nothing is stored on the website. A booking is only a request until the lounge replies.

## Preview locally

```bash
git clone https://github.com/Amyk025/yobff-website.git
cd yobff-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Pushing or merging into `main` deploys automatically to GitHub Pages and to Cloudflare (yobff-website.amykumar0725.workers.dev, and yobffclub.in once the domain is connected).

## Media

Lounge photos, screens and videos come from Yo! BFF's own reels and the TableTally videos. Nothing is AI generated. The PS4 and café panels use free Pexels photos (Pexels licence, marked "Representative photo" on the site): `assets/ps4.webp` (pexels.com/photo/4408312) and `assets/cafe.mp4` with `assets/cafe-poster.webp` (photos 30506288, 18803174, 10934498). Swap them for real lounge photos when available.

| Path | What it is |
| --- | --- |
| `assets/aman.webp`, `aman.jpg` | Founder photo (original, unedited) |
| `videos/reel1-4.mp4` | Lounge films |
| `videos/tabletally.mp4`, `videos/tabletally-story.mp4` | TableTally promo and story videos, with `.webp` posters |
| `assets/hero.mp4`, `assets/hero-poster*.webp` | Hero background cut from `videos/reel4.mp4` |
| `assets/card-*.webp` | Stills from the lounge reels |
| `assets/tt-*.webp`, `assets/story-*.webp` | TableTally screens and story frames from the TableTally videos |

## Rebuilding the media (optional)

Needs `ffmpeg`. The hero clip:

```bash
G="transpose=2,eq=contrast=1.1:brightness=-0.06:saturation=0.72:gamma=0.9,colorbalance=gs=-0.07:bs=0.03:rh=0.05:rm=0.03:gm=-0.06,vignette=PI/4"
ffmpeg -ss 4.8 -to 20.5 -i videos/reel4.mp4 -an -vf "$G,fps=25" -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -movflags +faststart assets/hero.mp4
ffmpeg -ss 4.9 -i videos/reel4.mp4 -frames:v 1 -vf "$G" -c:v libwebp -quality 72 assets/hero-poster.webp
```
