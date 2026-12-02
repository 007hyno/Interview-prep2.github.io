# Interview Practice

Static quiz app: pick a section, read a question, answer in your head, tap Next. Hints show resume keywords.
Questions never repeat until a section is finished (progress saved in your browser).

## Deploy on GitHub Pages
1. Create a public repo, e.g. `interview-practice`, and upload all files from this folder to the root.
2. Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.
3. Open `https://<your-username>.github.io/interview-practice/`.

## Edit questions
Open `questions.js`. Each entry is `["Question", ["keyword", ...], "Full answer"]`. Add a new section by copying a block
(unique `id`). Existing progress is kept when you add questions; editing a question's text makes it count as new.

Run locally by opening `index.html` in a browser.
