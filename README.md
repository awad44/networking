# Networking study space

© MOUTASEM-AWAD

This static site includes four course quizzes, a fundamentals guide and interactive concept maps. The course folders are `lab1/`, `lab2/`, `advance_network_403/` and `I3336/`. Keep `shared/` alongside them. It contains the quiz interface, progress tracking and study controls used by all four courses.

## Preview locally

From the repository root, run `py -m http.server 5173` on Windows or `python3 -m http.server 5173` on macOS or Linux. Visit [the local homepage](http://127.0.0.1:5173/). Run a web server so the browser can load the JavaScript modules and question files. No build step is required.

## Practice and review

1. Choose a difficulty or mix all three levels.
2. Open the lecture, part or module picker. Check any combination, then choose **Done**. Choose **All lectures**, **All parts** or **All modules** to reset it.
3. Optionally narrow the selection to a topic. Changing the lecture selection resets the topic. Pick 10, 20 or all matching questions, then start a practice session or exam.
4. Use the star on any question to save it. Open **Saved questions** to manage the list or practice it. **Retry missed questions** starts practice for questions you last answered incorrectly in a completed session.

The progress panel counts all answers in completed sessions, including retries. **Session history** keeps the latest 50 sessions with their answers. Each course has separate browser storage. Other devices, browser profiles and site addresses have separate records. Clearing site data removes local progress. When storage is blocked, progress lasts only until the page reloads.

## Publish to GitHub Pages

Keep the project files at the root of the repository, including `.nojekyll`, `index.html` and `shared/`. Commit and push the updated files to `main`. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. When the deployment finishes, share the URL shown in Pages settings.

## Maintain the quizzes

Edit a course’s `src/questions.json` to change its question bank. Keep question IDs stable and answer options in their original order, since bookmarks and history use the IDs and option indexes. Each `src/app.js` supplies course-specific source labels, resources and lecture grouping. The common quiz code lives in `shared/quiz.js`, `shared/progress.js` and `shared/study.css`.
