# PocoCash website: guide for AI agents

One page in English for PocoCash (Philippine lending). [README.md](README.md) says how to look at it, what is where, what comes from the app and what is missing before it goes public.
The owner (Sam) is a designer: answer in plain language, in the language he writes in. Change only what he asked for; report anything else you notice.

## Words and facts

- **The app decides every fact**: ₱500 to ₱50,000 in steps of ₱100, 180 days, 3, 6 or 8 payments every 15 days and a small final payment on day 180, one loan at a time, Copperstone Lending Inc. and its numbers. Never type one from memory: `node tools/from-app.mjs <the app's folder> --check` compares them.
- "Pay", never "repay". Never "credit limit". Never an example of what a loan costs. Never say or suggest that the full amount is paid out. No numbers of users and no ratings that we don't have.
- “Pay a little at a time” is about the 3, 6 or 8 payments. The 180 days are one very small line with a star under the ring (owner).
- How that ring answers is settled: a piece pointed at is lit at once, with a ring of light that stays while it is pointed at; the light takes the nearer way (clockwise or back) and stops at the middle of its outer edge; the number turns with inertia; pieces already paid are `lime50`. Don't change it on the way to something else.
- Plain, short, friendly English for the Philippines. The phone pictures show no payment amount and no cost either.
- Every fact is there without JavaScript.

## Look

- Colours, spacing, corners and type are the app's tokens (`from-app/tokens/tokens.css`). A value with no token is a named `--s-*` in `site.css`, with a note. Sizes in rem.
- Nothing in `from-app/` is changed here; the tool leaves out the comments of the app's own files. The SEC card is the app's component: change it in the app, then bring it over.
- Lime marks a small piece and the main button, never words on white.
- People: real-looking Filipinos in smart casual, in whole scenes. No dark gradient inside a picture or film: it is CSS.
- The room between the parts of the page: larger on a computer, smaller on a phone (`--s-y`).

## Motion

- It may show off a little and cost more than the app's. No background animations: the film in the first view is the picture there, not a background. Everything stands still with reduced motion.
- No confetti anywhere, and no message that pops up over the first view.
- The film has no pause button. On a phone it fills the first view and the words stand on it, over a black veil; never picture above, words below.
- The photo at the end and the wordmark in the footer have no entrance animation. The wordmark is filled with Pixel Blast, the brand's green only, no outline; that is allowed there and nowhere else.
- The page never asks a phone for its movement (the gyroscope): iPhones show a question for that.
- A logo under the mouse: its shadow is whole, and lies over the other row.

## Slow lines (owner, 2026-12-30: the network in the Philippines may be weak, above all the film has to cope)

- What README.md says under “On a slow line” stays true whatever is changed: the words and the photo come first, the film shot by shot, the rest when somebody gets near. Nothing new may come before the photo.
- The app's styles (`cs-ui.css`) come after the page, for the SEC card and the picture of step 4: always through `appStyles()` (the head of `index.html`). The moving card waits for them, without them it would grow without end.
- A new film: four shots of about 3.5 seconds without a sound, H.264, the index first; the last fifth of a second of each turns into the next one (`--s-t-film`). `wide-N.mp4` 1920 × 1080 at 2,400 kbit/s, `wide-N-light.mp4` 1280 × 720 at 650, `tall-N.mp4` 960 × 1080 at 1,250, `tall-N-light.mp4` 640 × 720 at 420. `photo-hero*.webp` is the very first picture of the first shot, or it jumps when the film begins.
- Look at it on a slow line too: Chrome's developer tools → Network → Slow 4G (the light film comes) and 3G (so slow that the photo stays).

## Safari on an iPhone or iPad (iOS 26)

- Nothing that can stand still (`sticky`, a fixed layer) may touch the top or the foot of the screen: Safari then fills its bars with one solid colour and cuts the page off. So the first view and the four steps go along with the page there.
- A 3D child that is added late lies flat without `translateZ(0)`; a round `<svg>` with padding is cut off.

## Before you commit

- Look at the page at 320, 390, 768 and 1440 wide, with a mouse and with touch, with reduced motion and without JavaScript; no errors in the console, never wider than the screen.
- `node tools/from-app.mjs <the app's folder> --check`, and `node --check` on every script you changed.
- No keys, no passwords, no private data in this repository.
