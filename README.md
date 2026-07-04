# Seize The (Birth)Day — A Countdown 🎬✈️🎂

A pastel, ticket-themed birthday countdown site. Tap the movie-ticket to "board,"
watch travel + birthday emoji bubbles float up (tap one to burst it into confetti),
and read a heartfelt note underneath — all with your ZNMD tune playing in the background.

## 1. Add your files

- Drop your mp3 into `assets/` and name it **exactly** `znmd.mp3`
  (or change the filename in `script.js`, see below).

## 2. Customize

Open `script.js` and edit the `CONFIG` block at the top:

```js
const CONFIG = {
  friendName: "Yaar",                     // her name
  fromName: "Your Name",                  // your name
  birthdayDate: "2026-11-03T00:00:00",    // her birthday, local time
  audioFile: "assets/znmd.mp3",           // your mp3's filename
};
```

That's it — everything else on the page updates automatically.

Want to personalize the letter further, or tweak the "not to overhype it, but this is
going to be maddd" status line? Open `index.html` and edit the text inside the
`<p class="note__body">` and `<p class="countdown__status">` elements.

## 3. Preview locally

Just open `index.html` in a browser — no build step, no dependencies.
(For local testing, some browsers are picky about audio autoplay on `file://` URLs;
it'll behave normally once deployed.)

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "birthday site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 5. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Framework preset: **Other** (it's a static site, no build command needed).
3. Deploy. Done — you'll get a shareable `https://your-project.vercel.app` link.

## Notes

- The music won't autoplay until she taps the ticket — that's a browser rule, not a bug,
  and it doubles as the "opening the invite" moment.
- A small ⏸︎ toggle (styled like a spinning film reel) sits top-right if she wants to
  pause/replay the song.
- Bubbles cap at ~10 on screen at once so it stays elegant rather than chaotic.
- The countdown shows no numbers at all — just a single static hype line
  ("not to overhype it, but this is going to be maddd"), which flips to a
  birthday message once the actual day arrives.
- The BELIEVE badge tears and re-tapes itself in a quick, readable forever loop
  (~7s cycle) — a small Ted Lasso nod.
- Tuned and tested for iPhone 15 (safe areas for the Dynamic Island and home indicator,
  dynamic viewport height so Safari's toolbar doesn't cause jumps, 44px+ tap targets,
  no tap-flash/zoom quirks) — but it's responsive and works on any modern phone or desktop.
