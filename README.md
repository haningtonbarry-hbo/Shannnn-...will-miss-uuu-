# hermosa — for Shan (v2)

A single-page romantic keepsake site. Pure HTML, CSS, and vanilla JavaScript —
no build step, no dependencies, works straight on GitHub Pages.

## Before you upload: add your media

Drop these 6 files into the **same folder** as `index.html` (root of the repo),
named exactly like this — lowercase, no spaces:

- `song1.mp3`, `song2.mp3`, `song3.mp3`
- `reel1.mp4`, `reel2.mp4`, `reel3.mp4`

The site is already wired to look for those exact filenames. If a file is
missing, that section just won't play — nothing breaks.

## Files

- `index.html` — structure and content
- `style.css` — all visual design and animation
- `script.js` — loader, countdown, player, scroll reveals, reels, finale
- `song1.mp3` / `song2.mp3` / `song3.mp3` — **you add these**
- `reel1.mp4` / `reel2.mp4` / `reel3.mp4` — **you add these**

## What's inside

- **Tap-to-open lock screen** — she taps once, and song 1 starts right away.
  (Browsers block true autoplay-with-sound until someone interacts with the
  page, so the "tap to open" moment doubles as that first tap.)
- **Ambient player** — a small bar pinned to the bottom with a play/pause
  button and 01 / 02 / 03 track switcher, so she can pick whichever song
  fits the moment.
- **Three message chapters**, styled like real texts arriving one at a time
  (typing dots → bubble), using your words exactly as you wrote them.
- **Three reels**, full-width between the chapters, muted by default with a
  tap-to-unmute button (browsers also block unmuted autoplaying video).
- **Live countdown** in the top-right corner counting down to when she's
  back — currently set to **November 17, 2026**. To change it, open
  `script.js` and edit this line near the top:
  ```js
  const COUNTDOWN_TARGET = new Date('2026-11-17T00:00:00');
  ```
- **Finale** — floating 🫂💕🥰😘💗 rising up the screen, ending on the
  signature "Barry 💍 and shan 💍".

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `hermosa`).
2. Upload all files — `index.html`, `style.css`, `script.js`, the 3 songs,
   and the 3 reels — to the root of the repo (drag-and-drop on the GitHub
   website works fine, or use git):
   ```bash
   git init
   git add .
   git commit -m "hermosa v2"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. Wait a minute or two — GitHub will give you a live link that looks like:
   `https://<your-username>.github.io/<repo-name>/`

That link is the finished site — safe to send privately.

## Notes

- Video files can get large — GitHub has a 100 MB per-file limit and repos
  work best under ~1 GB total. If your reels are heavy, compress them first
  (e.g. with HandBrake) so the site loads quickly on her phone.
- Fonts used: Fraunces (headings), Inter (UI text), Caveat (the handwritten
  signature at the end) — loaded from Google Fonts.
- Respects `prefers-reduced-motion` and is fully responsive down to small
  phones.
