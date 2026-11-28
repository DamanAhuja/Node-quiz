# Node Quiz

A four-question terminal quiz in Node.js: asks your name, shows coloured questions, scores you.

- **On desktop:** `npm install`, then `npm start`.

**Tests in Olive:** a **Node.js terminal program** using `readline` (`rl.question`), **chalk** colours, and a
second file loaded with `require('./questions')`. It runs on the runner (not on the phone) and talks to the
card's terminal. Each `[a/b/c/d]` question should show four big answer buttons, `[y/n]` should show Yes / No,
and the name question should show a text box. Colours (yellow title, green/red marks) should show.
