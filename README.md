# Cosmo Connect

A community marketplace for discovering, booking, and connecting with local
businesses in Cosmo City, South Africa. Static site — plain HTML, CSS, and
JavaScript, no build step, no backend required to run.

## Folder structure

```
cosmoconnect/
├── index.html      Page structure (all screens/pages of the app)
├── styles.css       All styling, including dark mode
├── app.js           All app logic: state, rendering, auth, admin, bookings
├── favicon.svg       Browser tab icon
├── .nojekyll         Tells GitHub Pages to serve files as-is
└── README.md         This file
```

All five files must stay in the same folder. `index.html` loads `styles.css`
and `app.js` by relative path — if you only copy `index.html` on its own,
the site will load with no styling and no functionality.

## Deploy to GitHub Pages

1. Create a new repository on GitHub (public, so Pages can serve it on the
   free tier).
2. Upload all files in this folder to the root of that repository
   (drag-and-drop on the GitHub web UI works, or `git add . && git commit
   && git push`).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Under **Branch**, choose `main` (or whichever branch you pushed to) and
   folder `/ (root)`. Save.
6. GitHub gives you a URL shaped like
   `https://yourusername.github.io/your-repo-name/`. It can take a minute
   or two to go live the first time.

## Before you rely on Google Sign-In

The Google button is wired up with the real Google Identity Services SDK,
but it needs your own credentials to work:

1. Go to **console.cloud.google.com/apis/credentials**.
2. Create an OAuth Client ID (type: **Web application**).
3. Under **Authorized JavaScript origins**, add your GitHub Pages URL
   exactly, e.g. `https://yourusername.github.io` (no trailing slash, no
   path after it).
4. Copy the Client ID it gives you.
5. Open `app.js`, search for `GOOGLE_CLIENT_ID` near the top, and replace
   the placeholder value with your real Client ID.
6. Re-upload `app.js` to your repository.

Until you do this, the Google button shows a message explaining it needs a
Client ID instead of failing silently.

**Testing locally first:** Google Identity Services requires a real
`http://` or `https://` origin — opening `index.html` by double-clicking it
(a `file://` URL) won't let the Google button initialize properly. To test
locally before pushing, run a local server from this folder, e.g.:

```
python3 -m http.server 8000
```

then open `http://localhost:8000` in your browser (and add
`http://localhost:8000` as an extra Authorized JavaScript origin in step 3
above if you want Google Sign-In to work locally too).

## Admin access

The Admin Dashboard is restricted to one email address, hardcoded in
`app.js` as `ADMIN_EMAIL`. Search for that constant if you need to change
which account can see it.

## What is and isn't persistent

This is a static front-end with no server or database. That means:

- Signed-up accounts, bookings, reviews, and admin changes only last for
  the current browser tab — refreshing the page resets them.
- This is a hard limit of a plain static file, not a bug.
- If you want accounts and data to actually persist across visits and
  devices, the next step is wiring in a real backend such as
  **Firebase Authentication + Firestore** or **Supabase** — both have
  generous free tiers and are built for exactly this kind of app.

## Debugging

If something breaks after you edit the code, a full-screen error message
will appear on the page itself showing the exact error and line number —
no need to dig through browser dev tools unless you want to.
