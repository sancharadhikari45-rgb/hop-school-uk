# Education for All

A learning game. You choose a country, then a school year. The United Kingdom is open first, and new countries are added in `content/countries.js`. It is plain HTML, CSS and JavaScript, so any static host can serve it. Open `index.html` to play. The Play button opens the next lesson by itself (`nextUp` in `game.js`).

- `content/` holds the questions. `course-*.js` files are the 39-week school years. Maths, English and science have 5 lessons a week. The other subjects have 1. `year1-*.js` and `year4-*.js` to `year11-*.js` files hold Years 1 and 4 to 11.
- `net.js` is the only file that connects players live. On a plain host it stays off, and races use score codes instead.
- `DAILY_MINUTES`, `NEW_A_DAY` and `NEW_A_WEEK` at the top of `game.js` set the time limit and the pace.

Pictures: Microsoft Fluent Emoji (flat), MIT License, Copyright (c) Microsoft Corporation.

- `cloud.js` keeps online accounts and circles in the owner's free Firebase project. `firestore.rules` holds the database rules.
- `content/load.js` brings in the lessons of one school year when a player chooses it, so the game opens fast. A new content file must be added to its lists, not to `index.html`. A file must not need another year's lessons, except maths and English, which may use earlier years.
