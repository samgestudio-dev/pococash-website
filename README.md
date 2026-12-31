# PocoCash website

The website of PocoCash, in English: one page, no build step, nothing to install. It is a draft and not public yet.

## Look at it

```bash
python3 -m http.server 8000
```

Run that in this folder, then open http://localhost:8000. Opened as a file (double click) the page is there too, but its film isn't: a browser only loads that from a server.

Any static host can serve the folder as it is. The film comes in small files, each fetched whole, so the server needn't send files in parts.

## On a slow line

Many people will open this page on a weak connection, so what they came for comes first:

1. The words and the photo in the first view, about 115 KB in all on a phone.
2. The film, one shot after the other. Each is a file of its own, played only when all of it is there: the film starts early and never stops to wait. How fast the page itself came decides between a good and a light version (a third of the data). With a data saver, on a very slow line or with reduced motion there is no film: the photo stays.
3. Everything further down when somebody gets near it. React, 130 KB only for the moving light on the SEC card, doesn't come at all on a slow line: the same card stands there without the light.
4. A stylesheet or a picture that gets lost on the way is asked for twice more, a picture once again when the line is back. A shot of the film is tried again after 4, 15 and 60 seconds; one that is broken is left out and the others go on. A script that never comes: the page is there without what moves.

The host has a part in it: compress HTML, CSS, JavaScript and SVG (Brotli), speak HTTP/2 or HTTP/3, let browsers keep `img/` and `from-app/` for a long time, and have a server near Manila.

## What is where

| | |
|---|---|
| `index.html` | every word of the page, but for the ring of payments: its words and the sentence under the choice of payments are in `site.js` (`index.html` has that sentence for a page without JavaScript) |
| `site.css` | the look: the app's tokens, and the page's own sizes and times as `--s-*` |
| `site.js` | what answers: the menu, the film, the ring of payments, the SEC card |
| `bits.js` | the animations, adapted from [React Bits](https://reactbits.dev); its first lines say which. `licence-react-bits.txt` has to stay with it |
| `img/` | the film of the first view (`film/`: four shots, `tall-` for a phone and `wide-` for the rest, each also `-light` for a slow line) and its first picture, the photo at the end, both also for phones; four pictures of the app |
| `from-app/` | pieces copied from the app, its own ones without their comments: tokens, font, icons, logos, the SEC card, React and Motion. **Never change them here** |
| `tools/from-app.mjs` | brings those pieces over again and checks the numbers |
| `components.json` | tells an AI with shadcn's MCP server where React Bits is; the page doesn't use it |

The people in the film and in the photo are generated: they don't exist.

## When the app changes

The app is another repository, `samgestudio-dev/pococash`. A colour, a logo, the SEC card, an amount, the company or one of the four screens in the steps changed there? With both folders next to each other (Node 22 or newer, and Google Chrome for the pictures):

```bash
node tools/from-app.mjs ../pococash
```

It copies the pieces, takes the four pictures of the app again and checks that the amounts, the days and the company facts on the page are the app's. Then look at the page, above all at the four pictures. With `--check` at the end it only checks.

## Before it goes public

- **Get the app** (three buttons, marked `data-get` in `index.html`) opens the demo, which asks for a sign-in. Put the Google Play address there, and an App Store one if there is an iPhone version.
- **Terms and Privacy**: the pages don't exist yet, so the footer has no links to them.
- **help@pococash.ph** is the demo's address. Is somebody reading it?
- **The site's own address**: put it into a `canonical` link and `og:url`, and add a picture for shared links (`og:image`), which needs that address.
- **The licence**: look up Copperstone Lending Inc. in the SEC's own list once more; the page links to it.
- **Legal** reads the page once, also about generated people next to a loan offer.
- **A real iPhone and a real Android phone**: so far it was only tested in browsers on a computer and in Apple's simulator.
