# Movie portal: a front-end prototype for a streaming site

A 12-page movie and TV portal written in plain HTML, CSS and JavaScript. It was a web course project: the goal was to lay out a complete streaming product flow (browse, search, details, watchlist, subscription) without a backend, and to keep the navigation coherent across every page.

State lives in the browser's `localStorage`, so the prototype runs from a file path and resets per browser profile.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home: hero, rows of titles, entry points |
| `search.html` | Search and filter over the local catalogue |
| `movie-details.html` | Single title page with synopsis and actions |
| `watchlist.html` | Per-user saved titles |
| `subscription.html` | Plan comparison |
| `compare.html` | Side-by-side comparison of two titles |
| `news.html` | News and announcements list |
| `forum.html` | Discussion threads |
| `login.html`, `register.html` | Account screens |
| `contact.html` | Contact form |
| `admin.html` | Add and edit catalogue entries |

## How it works

- `styles.css` is the shared design system; `scripts.js` holds the catalogue data and the behaviour every page reuses.
- `localStorage` keys: `movies` (the catalogue, editable from the admin page), `users`, `loggedInUser`, `userWatchlists`, `contactMessages` and `theme`.
- The watchlist is per user, keyed by the logged-in account, so switching accounts switches lists.
- Search and compare read the same `movies` array the admin page writes, so a title added in admin shows up everywhere.

## Run it

No dependencies, no build:

```bash
git clone https://github.com/ahmedrp-tech/movie-portal.git
cd movie-portal
```

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Limits

- No backend, no real streaming, no real accounts: passwords and sessions are client-side values in `localStorage`.
- The catalogue is a small hard-coded set written for the demo, not a real API such as TMDB.
- Pages are layout and interaction prototypes; form submissions write locally and send nothing.
