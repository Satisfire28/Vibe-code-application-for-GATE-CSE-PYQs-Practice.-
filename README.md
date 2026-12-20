# GATE CSE PYQ practice app (installable web app)

## Put it on your phone's home screen
1. Upload this whole folder to any free static host, for example Netlify Drop (drag the folder onto app.netlify.com/drop), GitHub Pages or Vercel.
2. Open the site's link in Chrome on your phone.
3. Tap ⋮ and then "Add to Home screen" (or "Install app"). On iPhone, open the link in Safari and use Share, then "Add to Home Screen".
It then opens full-screen like an app and works offline after the first visit.

## What's included
- GATE CS official papers: 2023, 2022, 2021 (Set 1), 2020, 2019 (Set 2), 2018, 2017 (Sets 1 and 2) and 2016 (Sets 1 and 2): 610 questions. Answers come from the official keys (2019 answers were worked out because no key was supplied), and the explanations were written for this app. Questions that need a diagram, and questions marked "marks to all", are left out.
- 45 original GATE-style practice questions (year filter: "Practice").
- `source/` holds the Python files the questions were written in. You don't need them to run the app; the easiest way to add or fix questions is to edit `questions.js` directly.

## Add official GATE PYQs
Edit `questions.js` (or edit `make_questions.py` and run `python3 make_questions.py`).
Each question looks like this:

    {
      "id": "2023-17",                 // unique
      "year": "2023",                  // e.g. "2024 Set 1"; the year filter fills itself
      "subject": "Operating Systems",  // must match a name in window.SUBJECTS
      "type": "MCQ",                   // MCQ | MSQ | NAT
      "marks": 1,
      "q": "Question text. Supports ```c code blocks```, `inline code`, $LaTeX$, **bold**, - lists and | tables |",
      "options": ["...", "...", "...", "..."],  // leave out for NAT
      "answer": 2,                     // MCQ: 0-3 | MSQ: [0, 2] | NAT: [3.32, 3.34]
      "exp": "Explanation, same formatting as q",
      "qno": 17,                       // optional: shown as "GATE 2023 · Q17"
      "alt": [[0, 2, 3]],              // optional: other answers the official key also accepts (MCQ/MSQ)
      "note": "..."                    // optional: small line shown under the question
    }

NAT answers can also list several accepted ranges: "answer": [[13.3, 13.3], [13.5, 13.5]]

After changing files on your host, bump `VERSION` in `sw.js` so installed copies update.

## Controls
- Swipe left or right, or use the Prev and Next buttons or the ← and → keys.
- Use 1-4 or A-D to pick an option and Enter to submit.
- Tap the star to save a question. "★ Saved" in the subject menu shows only saved questions.
- Order is shuffled each time you open the app. Questions you've answered don't come back until you've answered every question in the current filter.
