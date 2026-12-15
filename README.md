# Hana — Korean Learning Space

A dependency-free static site with an English-only interface for practicing Hangul, Korean numbers, and vocabulary. It can be opened locally or deployed to GitHub Pages.

## Features

- Hangul-to-romanization typing quiz.
- Hangul-to-romanization multiple-choice quiz.
- Romanization-to-Hangul typing quiz.
- Sino-Korean number quiz from 1 to 9,999,999 and native Korean number quiz from 1 to 99.
- Sino-Korean number prompts: 1–99 gets 10%; the hundreds, thousands, and ten-thousands bands equally share 70%; hundred-thousands and millions each get 10%.
- A randomized 1,000-word quiz sampled from NIKL’s official Elementary-level vocabulary, with English glosses.
- Current/max streaks, correct answers, wrong attempts, vocabulary words played, and win rate in the quiz panel.
- Draggable floating quiz panel; uses Document Picture-in-Picture where supported and an in-page draggable fallback otherwise.
- Light and dark themes saved in the browser.
- Official TOPIK, King Sejong Institute, and National Institute of Korean Language references, clearly separated from supplementary sources.
- Responsive layout and keyboard-accessible quiz controls.

## Local Preview

Open `index.html` directly, or serve the project root with Python:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.

No build step or runtime dependency is required.

## Vocabulary and Open Data

The quiz includes 1,000 unique Hangul headwords sampled randomly (seed `20261216`) from the **Elementary level** of the National Institute of Korean Language’s [Basic Korean Dictionary](https://krdict.korean.go.kr/eng/), filtered to entries with a matching romanization. This is an official learner-level classification, but the sample is **not frequency-ranked**. English meanings come from the same NIKL entries. Matching romanizations come from the independent [Kaikki Korean dictionary](https://kaikki.org/dictionary/Korean/index.html), which is derived from English Wiktionary.

Metric definitions: streaks and correct/wrong totals cover all quiz modes; “Words played” counts answered vocabulary questions; win rate is correct answers divided by all submitted answers.

Attribution: National Institute of Korean Language, *Basic Korean Dictionary* (Elementary-level headwords and English meanings); English Wiktionary contributors and [Kaikki.org](https://kaikki.org/dictionary/Korean/index.html) (romanization, extracted with Wiktextract; source snapshot dated 2026-10-30). NIKL’s [copyright policy](https://krdict.korean.go.kr/eng/kboardPolicy/copyRightTermsInfo) requires attribution and share-alike use of its text. Kaikki data is under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes include matching, filtering, random selection, and formatting for the quiz. The site’s separately authored code is not included in those data licenses.

To reproduce the bundled file, download the Kaikki Korean JSONL data and run `python3 tools/build_vocabulary.py <source.jsonl> vocabulary-data.js`. The builder fetches the NIKL Elementary-level list from its public search pages and needs no API key. The app itself remains dependency-free and works from the repository root.

## Learning References

- [TOPIK](https://www.topik.go.kr/) — official Korean proficiency exam information and resources.
- [Nuri King Sejong Institute](https://nuri.iksi.or.kr/front/main/main.do?language=en) — learning platform from the King Sejong Institute Foundation.
- [Korean-English Learners’ Dictionary](https://krdict.korean.go.kr/) — learner’s dictionary from the National Institute of Korean Language.
- [National Institute of Korean Language](https://www.korean.go.kr/) — Korean language and standards reference.
- [Learning Korean PDF materials](https://learning-korean.com/pdf/) — independent supplementary materials.
