# Education for All

A learning game. You choose a country, then a school year. The United Kingdom is open first, and new countries are added in `content/countries.js`. It is plain HTML, CSS and JavaScript, so any static host can serve it. Open `index.html` to play. The Play button opens the next lesson by itself (`nextUp` in `game.js`).

- `content/` holds the questions. `course-*.js` files are the 39-week school years. Maths, English and science have 5 lessons a week. The other subjects have 1. `year1-*.js` and `year4-*.js` to `year11-*.js` files hold Years 1 and 4 to 11.
- `net.js` is the only file that connects players live. On a plain host it stays off, and races use score codes instead.
- `DAILY_MINUTES`, `NEW_A_DAY` and `NEW_A_WEEK` at the top of `game.js` set the time limit and the pace.

Pictures: Microsoft Fluent Emoji (flat), MIT License, Copyright (c) Microsoft Corporation.

- `cloud.js` keeps online accounts and circles in the owner's free Firebase project. `firestore.rules` holds the database rules.
- `content/load.js` brings in the lessons of one school year when a player chooses it, so the game opens fast. A new content file must be added to its lists, not to `index.html`. A file must not need another year's lessons, except maths and English, which may use earlier years.

## Countries

The United Kingdom has Years 1 to 11 (39 weeks a year). Nepal has Classes 1 to 12 (32 weeks each; Classes 11 and 12 have the science stream subjects), and more countries will follow.

- `content/countries.js`: the countries. `open:1` opens one, `next:1` marks the one that comes next, `both:1` gives it an English and Nepali switch, `word` and `terms` name its school years and terms.
- A school year is saved by its number: the country's place in that list times 100, plus the class. Nepal Class 1 is 101, Class 2 is 102, and so on. The United Kingdom keeps 1 to 11.
- To add a class: write its files in `content/`, list them under that number in `NEW` in `content/load.js`, and add a line to `GRADES` in `content/grades.js`.
- `content/nepal-kit.js` explains the short way to write Nepal's weeks. Never move a week after it is online, because saved progress uses its number.
- A race code with five numbers starts with the country (1 is Nepal).
- `content/icons.js` holds the small menu pictures.

Nepal Classes 1 to 3 follow the English themes of the Curriculum Development Centre's curriculum for each class. The maths and Hamro Serofero topics follow its primary curriculum document. The Nepali weeks were planned for this game, because the official Nepali list could not be read.

Nepal Classes 4 to 8 have six subjects: maths, English, Nepali, science and technology, social studies and human values, and health, physical and creative arts. Its weeks follow the units of the class books. No unit list was found for the Class 5 or Class 6 health books, so those subjects follow the Class 4 areas one step harder each year. The Class 8 health and sport weeks follow a Class 8 health and physical education book. Classes 9 and 10 have the five compulsory subjects and computer science, which is optional in Nepal and follows the government curriculum. The passages and questions were written for this game.
