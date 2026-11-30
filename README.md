# Birthday Surprise Site

A cute birthday surprise website that works on phones and laptops.

**Flow:** Question (YES / NO → "Why did u click no!?" → TRY AGAIN) → Happy Birthday + confetti → gift menu (camera / envelope / cassette)
- 📷 Camera → "To my love," photo + message → photo collage
- 💌 Envelope → "The sweet Letter" with a stamp-framed photo
- 📼 Cassette → song player (YouTube)

## Personalise it
Everything you'd change lives in **`config.js`**:
- **Text**: every heading, button label, message line and letter paragraph.
- **Photos**: put new images in `assets/photos/` and update the paths (`mainPhoto`, `collage`, `letter.photo`). Any number of collage photos works.
- **Song**: set `music.youtubeId` to the ID from a YouTube link (`youtube.com/watch?v=THIS_PART`) and change `music.label`.

The bears and gift icons are drawn in `art.js` (SVG). Colours and fonts are in `style.css` (`:root` variables at the top).

## Preview locally
```bash
python3 birthday-site/serve.py
```
Then open http://localhost:5173. Use a local server rather than double-clicking `index.html`, because YouTube won't play from a `file://` page.

Tip: add `#s-letter`, `#s-music`, `#s-photos`, `#s-collage`, `#s-menu` or `#s-bday` to the URL to jump straight to that screen while editing.

## Share it
It's a plain static site, so you can host the `birthday-site` folder for free anywhere. For example, drag the folder onto https://app.netlify.com/drop, or use GitHub Pages or Vercel, then send the link.

## After editing
When you change any file, bump the `?v=` number on the file links in `index.html` (for example `?v=3` to `?v=4`) so phones load the new version instead of an old saved copy.

## Song file only on this computer
`config.local.js` and the videos in `assets/media/` are not uploaded to GitHub (see `.gitignore`). On this laptop the song screen plays `assets/media/okhuda.mp4`; the public link uses the YouTube video from `config.js`.
