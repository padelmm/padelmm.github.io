# Blue Lions · Padel Mix & Match

> Mix & Match for padel evenings — by Alex K.

A tiny web app to run a Padel **Mix & Match avond** on one phone.
Random or ranked teams, configurable scoring, live ranking — Americano,
Mexicano, or Mix Americano.

**Open it:** <https://padelmm.github.io/>

## Features

See **[docs/features.md](./docs/features.md)** for the full feature list
(editable on GitHub without touching app code). The welcome / About
tagline is in **[docs/about-tagline.txt](./docs/about-tagline.txt)** and
is bundled at build time.

No account, no install required, no data leaves your phone.

---

## Install on your phone (optional, recommended)

The app works from any browser, but installing it gets you a real home-screen
icon and offline support.

- **iPhone (Safari)** — Share → *Add to Home Screen*.
- **Android (Chrome)** — ⋮ menu → *Install app* / *Add to Home screen*.

After installing, opening the icon launches it like a normal app, even with no
internet.

---

## Quick start (60 seconds to your first game)

1. **Open the app.** Tap **Tap to start** on the welcome screen.
2. **Add players.** Type a name, tap **Add**. The field stays focused, so
   the next name can be typed immediately. Repeat for everyone (at least 4).
3. (Optional) Pick **Number of courts** (1–12) and toggle *Avoid same partners
   in consecutive rounds*. **Max players** follows the courts — courts × 4 + 4,
   so at most four rest each round (2 courts → 12) — but you can set any
   number from 4 to 80, or tap **Back to auto**.
4. Tap **Start session**.
5. Tap **Generate first round** to draw teams. Set each court's score and
   tap **Save score**. When every court is saved, tap **Generate next
   round** and keep going.

### Taking over from another host

Did the previous host hand you a `PADELMM/...` share code? On the Setup
screen tap **Import session** at the top, paste the code into the box,
and tap **Replace current session with this**. The app jumps straight
to the Round view with all players, scores, and ranking already in
place — no need to add any players manually.

If the previous host sent you multiple messages labelled *part 1 of N*,
*part 2 of N*, etc., paste them all into the same box (any order, with
or without other chat in between) and the app will reassemble them.

---

## The screens

Once a session is running, five tabs sit along the bottom. The Blue Lions
strip at the top stays visible everywhere so you always know which app
you're in.

### 🎾 Round

This is where you play.

- **Generate first round / Generate next round** — draws teams across as
  many courts as you have players for (4 players per court). Anyone over
  capacity sits out; the app rotates rests so playing time stays even
  (nobody sits out twice in a row while others keep playing), and it
  spreads partnerships across the night. In Mexicano the same rotation
  picks who rests, and courts are seeded by ranking among those playing. The button stays disabled
  (*"Save all scores to continue"*) until every court in the current round
  is saved.
- **⟳ Re-shuffle teams** — re-rolls the *current* round's teams. Only
  available before you've saved any scores for the round (otherwise the
  data you've already saved would be lost).
- **Tap a player chip** — opens a **Swap** sheet. Pick any other player
  (playing on another court, or resting) to swap places. You can't swap
  someone in a game whose score is already saved.

#### Entering scores

Each court shows a compact `A : B` scorebar. The two numbers always add up
to 24, and a fresh game opens at **12 : 12** with the slider centered.

- **Slide toward a side to award that side points.** Drag right and the
  right team's score climbs (24 at the far right). Drag left and the left
  team climbs.
- The two **+** buttons next to the digits do the same thing one point at
  a time: left **+** awards a point to the left team, right **+** to the
  right team.
- Enter just one side — the other auto-fills to make 24 (so if you set 17,
  the other team gets 7).
- Tap **Save score** when the score is final. To fix a mistake, tap
  **Edit score** on that court to re-open the slider.

The colours follow the score live:

- **Digits** glow per their own value — 0 is cyan, 12 yellow, 24 red.
- **Slider track** is a live two-stop gradient: left end takes the colour
  of the left team's score, right end takes the colour of the right
  team's score. A blowout (24 : 0) shows red on the winning side and
  cyan on the losing side; a balanced 12 : 12 turns the whole track
  yellow.
- **Thumb glow** picks up the same colour at its current position, so it
  cools from red toward cyan as the score evens out.
- The scale under the slider reads **24 · 0 · 24** — the centre is a
  balanced draw, both edges are a maximum lead.

### 👥 Players

Manage the roster mid-session without leaving the game.

- **Add player** — same as in Setup. The name field stays focused after
  each add, and new joiners start playing from the next round.
- **Rename** — type in the name field (last letter can be deleted).
  Names stay unique (same rule as Add). The list only re-sorts after
  a valid unique name is committed, so focus is not lost while typing.
- **Status**:
  - **Active** — included in upcoming rounds.
  - **Paused** — sits out the next rounds, but stays on the leaderboard.
    Use this for water breaks, phone calls, etc.
  - **Left** — has gone home. Skipped from rounds; their existing points
    stay on the board.

- **Delete** — swipe a player's card left, tap **Delete**, then
  **Sure?** within ~3 s. Their past games stay in History as
  *Deleted player* and still count for the other three players; they
  disappear from the Ranking. Blocked while they're on a court whose
  score isn't saved yet (swap them out first). Use **Left** instead if
  you want to keep their points on the board.

Toggle status back to **Active** at any time to bring someone back in.
Late arrivals and returning players play the very next round, then
join the normal rest rotation. Rounds they missed are not "banked", so
they don't take games away from the players who stayed.

### 🏆 Ranking

Always-on leaderboard. A pill toggle at the top right lets you switch
between two ranking modes on the fly — the list re-sorts immediately:

- **Points** *(default)* — the big number is **total points** (sum of
  game scores + bonus). Ties break by wins, then points-against, then
  games played, then name. Best for averaging out partner-luck across
  many rounds.
- **Wins** — the big number is the **win count**. Ties break by total
  points, then points-against, then games played, then name. Best when
  you want to celebrate decisive results.

The choice is per-phone (stored locally) and survives session imports,
so each host can read the standings the way they prefer. The mode you
pick also seeds the **Start final round** preview, so the leaderboard
and the final draw always agree.

Tap a player row to expand it and use **−1 / +1** buttons to add or
subtract **bonus points** manually. Useful for "best dressed," lateness
penalties, or settling a disputed point.

#### Start final round

When you're ready to crown the avond, scroll to the bottom of the Ranking
tab and tap the gold **Start final round** button. It opens a preview
sheet showing exactly how the courts will be drawn, so you can eyeball
the matches before committing.

How the final is seeded:

- **Who plays.** The top `4 × Max courts` active players (so 12 with 3
  courts, 8 with 2, 4 with 1) according to the ranking mode the host
  has selected. The rest sit out for the round; their ranking and
  points are untouched.
- **Which court.** Strongest 4 share **Court 1** (the championship
  court), the next 4 share Court 2, and so on.
- **Which side.** Within each court the top and bottom seed pair up
  against the middle two — so on Court 1 it's `(rank 1 + rank 4)` vs
  `(rank 2 + rank 3)`, on Court 2 `(rank 5 + rank 8)` vs
  `(rank 6 + rank 7)`, and so on. That keeps each two-on-two match
  evenly weighted.
- **Mode follows the leaderboard.** Whichever pill (Points or Wins) is
  active on the Ranking screen is the one used to seed the final. Flip
  the toggle to re-roll the seeding preview before you confirm.

After you confirm, the final lands as a new round with a gold accent and
a **FINAL** badge — visible on the Round tab while you play it and in
History afterwards. Final scores count toward the leaderboard exactly
like any other round.

Conditions for the button to be enabled (it tells you which one is
missing if it's disabled):

- the session is running,
- at least one game has been saved (so a ranking actually exists),
- enough active players for `4 × Max courts`,
- no final has been played in this session yet.

Only **one final per session.** If you want another one with the same
group, use **Session → Clear games** to wipe scores while keeping the
roster, then play and finalise again.

### 📜 History

Scroll through every round of the session in reverse order, with
timestamps, who rested, and every saved score. The current round is
highlighted at the top.

Each game row has two small action buttons on the right:

- **✎ Edit** — expands an inline editor with tappable player chips and
  the score slider. Tap any chip to swap that player with anyone in the
  session (including players who were resting in that round). Score
  changes save instantly. Tap **Done** to collapse the editor.
- **🗑 Delete** — first tap turns the icon into **Sure?** for ~3 s; a
  second tap removes the game from the round entirely. Useful when a
  court fell through, or a game was recorded by mistake.

### ⚙️ Session

Tools for managing the session itself.

- **Copy session** — captures everything (players, scores, rounds,
  settings) and copies a compressed `PADELMM/v2/...` code to your
  clipboard. Paste it into any messenger to hand the session over.
    - When the code is too long for a single chat message (typical for
      sessions with many recorded games), the Session menu splits it
      into smaller *part 1 of N*, *part 2 of N*, … pieces and shows a
      per-part **Copy** button. Send each part as its own message.
    - A **Show share code text** drawer below lets you inspect or copy
      the raw text directly.
- **Import session** — paste any combination of share parts into the
  text box and tap **Replace current session with this**. The form
  tolerates extra chat around the code and tells you which parts are
  still missing if it's incomplete. **Warning:** importing overwrites
  whatever is on the current phone.
- **Finish session (keeps ranking visible)** — locks the session as
  read-only. You can still browse Ranking and History; just no more
  rounds. Requires a two-tap confirm to prevent misfires.
- **Resume session (keeps all players & scores)** — shown *only* when
  the current session is already finished. Flips it back to running
  with all players, rounds, scores, and ranking intact. Useful when
  someone tapped Finish by accident, or you want to add one more round
  after announcing the standings.
- **Clear games (keep players)** — wipes all rounds and scores but keeps
  the player list and settings. Handy for starting a fresh avond with the
  same group. Tap twice to confirm.
- **New mix & match (clear data)** — wipes everything and goes back to
  the Setup screen. Tap twice to confirm.
- **Reload app (keep all data)** — forces the latest version of the app
  to be fetched and activated. Players, scores, rounds, and settings are
  kept (they live in browser storage, not in the JS bundle). Useful when
  a new feature has been released and you want it right now.
- **Text size** — Default, Large, Larger, or Largest. Makes player
  names and small labels easier to read; scores and the court layout
  keep their size. Saved on this phone only (also on the Setup screen).
- **About** — re-opens the Blue Lions welcome panel (logo, name,
  version) and exposes a **Send feedback** button that opens a public
  GitHub issue. Filing requires a GitHub account (this is what keeps
  spam out — no captcha or backend involved). Please don't include
  player names or other personal info in the issue.
  Useful when handing the phone to someone for the first time, or just to
  re-check the app version.

#### Automatic update notice

When a new version of the app finishes downloading in the background, a
small cyan **"Update ready · Reload"** banner appears across the top of
every screen. Tap **Reload** to switch to the new version (data stays);
tap **×** to keep playing and update later. The app also re-checks for
updates whenever you bring it back from the background and once an hour
while it's open.

---

## Tips

- **One phone at a time.** The app saves to the phone it's running on.
  Two hosts on two phones will drift apart. Use **Copy session** to hand
  off between phones.
- **No internet needed** once the page has loaded once. The PWA caches
  itself; the next host can connect from court-side Wi-Fi or not at all.
- **Re-shuffle vs. swap.** Re-shuffle when the whole table feels off and
  nothing has been scored yet. Swap when you just want to move one or two
  people around.
- **Pausing.** Paused players step out of the rotation completely. When
  they un-pause they slot back in with whatever rest count they had
  before — no penalty, no freebie.
- **Final round vs. last normal round.** The Final is deterministic
  (best 4 on Court 1, top + bottom pair on each court). A normal round
  is randomly shuffled. If you'd rather end on a random round, just keep
  hitting *Generate next round* — the Final button is opt-in.

---

## Privacy

Everything lives in your browser's `localStorage`. The app has no server,
no analytics, no telemetry. The only way data leaves your phone is the
share-code you choose to copy and send.

To wipe a phone clean, use **Session → New mix & match** (or clear the
site data in your browser settings).

---

## For developers

Stack: Vite + React + TypeScript, Tailwind CSS, Zustand (with `persist`),
`vite-plugin-pwa`. Hosted on GitHub Pages, deployed automatically by
GitHub Actions from `.github/workflows/deploy.yml` on every push to
`main`.

```bash
npm install
npm run dev        # local dev server on http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # tsc --noEmit only
```

For Pages deployment to work, the repo's **Settings → Pages → Source**
must be set to **GitHub Actions**.

### Versioning

The app uses [Semantic Versioning](https://semver.org/) — the source of
truth is `package.json#version`, surfaced into the About panel at build
time via `__APP_VERSION__` (see `vite.config.ts`).

- **PATCH** for bug fixes only.
- **MINOR** for new features — *batched per "day's work"* into a single
  release, not bumped per commit.
- **MAJOR** reserved for `1.0.0` (stable schema + IA) or any breaking
  change to the share-code format.

See [`CHANGELOG.md`](./CHANGELOG.md) for what shipped in each release,
and the `.cursor/skills/versioning-and-releases/` skill for the full
workflow.

### Project skills

The repo ships three [Cursor Agent
Skills](https://docs.cursor.com/) under `.cursor/skills/` that
document maintenance-critical knowledge: the Blue Lions design system,
the versioning workflow, and the overall app architecture. Any agent
working in this repo can read them; humans are also welcome.

---

## Credits & License

Made by **Alex K** ([github.com/sedoychel](https://github.com/sedoychel))
for the Blue Lions padel club.

Released under the [MIT License](./LICENSE) — you're welcome to fork it
and adapt it for your own club (tennis, squash, anything where players
rotate every round). If you do, a small note pointing back to this repo
is appreciated but not required.

Want to send feedback, suggest an idea, or report a bug? Use
**Session → About → Send feedback** in the app, which opens a public
GitHub issue. No email addresses to scrape; GitHub authentication
handles spam protection.
