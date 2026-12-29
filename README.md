# World Champions

[Open the reel feed](https://www.mananagarwal.in/ai-tinkering/cricket/)

A fan-made collection of 13 Instagram reels about India’s 2024 T20 World Cup win. Browse in a shuffled order, swipe left or right outside the player, save favourites in your browser, or share a link to a specific reel.

## Run locally

Use a current Node.js 22, 24 or 26 release with npm. Run all commands at the repository root.

```sh
git clone https://github.com/manan0308/cricket-highlights.git
cd cricket-highlights
npm ci
npm test
npm run dev
```

Open the local URL Vite prints. The test suite exercises navigation, saved reels, sharing, request-free initial rendering and the optional Node API. It uses a simulated DOM and a loopback server. It does not contact Instagram.

## Publish the static site

```sh
npm run build
```

Copy the **contents of `frontend/build/`** to a static web directory. The same build works at the domain root or under a path such as `/champions/`. Redirect requests missing the trailing slash to the directory URL. Assets use relative paths, and links like `/champions/?reel=13` open the requested reel. If the host sets Content Security Policy, allow frames from `https://www.instagram.com`.

To serve the built site and the original JSON endpoints locally, run `npm start` after building and visit [localhost:5002](http://127.0.0.1:5002/). Optional `HOST` and `PORT` variables change the loopback binding. The Node server also exposes `/health`, `/api/video-count`, `/api/video` and `/api/video?videoId=13`. The static app does not require the server.

## What loads and what gets saved

- The posters are photos from the original project. They illustrate the collection and are not video previews.
- **Watch reel** enables Instagram frames for the visit. Instagram hosts the videos, may require sign-in, and can disable or remove any embed. Use **Open on Instagram** or skip to another reel if one is unavailable.
- Favourites stay in the current browser’s local storage. Share links contain a reel ID and no saved-list data.
- Add entries to [the catalogue](frontend/src/reels.json) with a unique numeric ID, a public Instagram reel shortcode and a poster filename from [the image directory](frontend/public/images). Rebuild after changes.

Curated by [Manan Agarwal](https://x.com/manan_0308). Credit for the photos and reels belongs to their respective creators.
