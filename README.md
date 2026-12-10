# Portfolio

My personal portfolio site: one page that introduces me and links to all my
GitHub projects. It is plain HTML and CSS with React loaded from a CDN, so
there is nothing to install or build.

Live demo: https://akshatgade28.github.io/portfolio/ (once GitHub Pages is enabled)

## What it does

- Hero section with a small typing animation that cycles through what I work with
- About, Skills, Projects and Contact sections
- A card for each of my ten repositories, with a link to the code and a
  "Live demo" link for the ones that are web pages
- Dark/light theme button; the choice is remembered in `localStorage`
- Works on a phone-width screen

## Run it

The page uses ES modules, so open it through a local server rather than by
double-clicking the file:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/ in a browser. It needs an internet
connection the first time, to load React from esm.sh.

To change the name shown on the page, edit the first constant in `app.js`:

```js
const NAME = "Your Name";
```

## How it works

- `index.html` is an empty shell with a `<div id="root">`.
- `app.js` imports React and `htm` from esm.sh. `htm` lets me write
  HTML-like templates in plain JavaScript, so there is no JSX and no bundler.
- The skills and projects are arrays at the top of `app.js`; the page is
  built by mapping over them.
- The typing effect is a small `useTyping` hook built on `setTimeout`. It is
  switched off if the system asks for reduced motion.
- `style.css` keeps every colour in a CSS variable. The theme button only
  changes `data-theme` on `<html>`, and the light theme overrides the variables.

## Try next

- Put my real name in `NAME` and add a photo
- Load the project list from the GitHub API instead of a hard-coded array
- Add a screenshot to each project card
- Add a short write-up page for each project

## Learning

Built while learning HTML, CSS, JavaScript and React — AI student at
Shah & Anchor Kutchhi Engineering College (SAKEC), Mumbai.
