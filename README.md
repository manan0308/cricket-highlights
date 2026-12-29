# World Champions · India’s 2024 T20 World Cup

**[Open the reel feed](https://www.mananagarwal.in/ai-tinkering/cricket/)** · [All apps](https://www.mananagarwal.in/apps/)

I collected 13 Instagram reels about India’s World Cup win so I could revisit those moments without searching for each link. You can browse the photos, pick favourites and share an individual reel. The photos illustrate the collection and may differ from the video.

## Try it

1. **Browse.** Tap **Next reel**, swipe across a photo or use the left and right arrow keys. The feed shuffles after the first reel.
2. **Watch.** Select **Watch reel** to enable Instagram’s player. **Hide player** returns to local photos. If a reel is unavailable, try **Open on Instagram** or skip ahead.
3. **Keep or share.** Tap the heart to add or remove a favourite. **Saved** shows your list. The share button sends or copies a link like [this one](https://www.mananagarwal.in/ai-tinkering/cricket/?reel=13) that opens the same reel.

While the player is open, use the buttons outside the frame to change reels. **Esc** hides the player when focus is on the surrounding page.

## Privacy and availability

- Browsing starts with photos served by this site. Choosing **Watch reel** contacts Instagram for that reel and subsequent reels until you hide the player or reload. Opening the original goes directly to Instagram. Instagram may require sign-in or remove a video.
- **Saved** stores only reel IDs in this browser. Clearing site data removes them. If storage is blocked, changes last for the current page. The share link contains just the selected ID.

## Run locally

Use Node.js 22.22.2+ on the 22.x line, 24.15+ on the 24.x line, or 26+, with npm.

```sh
git clone https://github.com/manan0308/cricket-highlights.git
cd cricket-highlights
npm ci
npm run dev
```

Open the local address Vite prints. Run `npm test` from the repository root to check browsing, touch and keyboard controls, player consent, photo fallback, saved reels, sharing and the optional API. The tests use a simulated browser and a loopback server without contacting Instagram.

## Publish or extend

Run `npm run build` and serve the **contents of `frontend/build/`** from a static directory such as `/ai-tinkering/cricket/`. Keep the trailing slash so relative paths resolve. If you set a Content Security Policy, allow `https://www.instagram.com` in `frame-src`.

For the optional Node server, run `npm start` after building and open [127.0.0.1:5002](http://127.0.0.1:5002/). Set `HOST` or `PORT` to change the binding. The server exposes `/health`, `/api/video-count`, `/api/video` and `/api/video?videoId=13`. Requests under `/api` are limited to 100 per IP every 15 minutes. The static site reads the bundled catalogue directly.

To add a reel, put a photo in [the image directory](frontend/public/images), then add a unique numeric ID, public Instagram shortcode and original filename to [the catalogue](frontend/src/reels.json). Keep the original as a fallback and create a smaller WebP alongside it with a current version of `cwebp`. Rebuild after changes.

```sh
poster=frontend/public/images/photo.jpeg
cwebp -mt -m 5 -q 76 -metadata none -resize 0 1100 -resize_mode down_only "$poster" -o "$poster.webp"
```

Curated by [Manan Agarwal](https://x.com/manan_0308). Credit for the photos and reels belongs to their respective creators.
