# Legacy Dealer Portal prototypes

Three redesign concepts for [legacydealers.com](https://legacydealers.com/), on one review board.

| Prototype | Idea | Best for |
|---|---|---|
| 1. Find it by home | Search for a home, get its photos, floor plan and files together | Selling one home at a time |
| 2. The folder wall | The same folders as pictures, grouped by task, opening in place | Browsing by picture |
| 3. The page they know, refreshed | Today's 18 boxes in the same order, with the 2026 brand and a small picture in each | Dealers who know the current page by heart |

It is plain HTML, CSS and JavaScript. There is nothing to install and nothing to build.

## Put it on GitHub

GitHub's website takes 100 files at a time, so this goes up in two uploads.

1. Unzip the project.
2. On github.com choose **New repository**. Name it `legacy-dealer-portal`, choose **Private**, and create it.
3. On the empty repository page choose **uploading an existing file**. Open the unzipped folder and drag in everything **except the `plans` folder**. Choose **Commit changes**.
4. Choose **Add file**, then **Upload files**. Drag in the `plans` folder. Choose **Commit changes**.

With GitHub Desktop or the command line you can add the whole folder at once.

## See it live

In the repository open **Settings**, then **Pages**. Under **Deploy from a branch** choose `main` and `/ (root)`, then save.

- Pages works for private repositories only on paid GitHub plans.
- A Pages site can normally be opened by anyone who has its link, even when the repository is private.

## Open it on a computer

Double-click `index.html`. Everything works except downloads, which browsers block for pages opened from a folder. To test downloads, run this in the project folder and open http://localhost:8000

```
python3 -m http.server
```

## What is where

| Path | What it is |
|---|---|
| `index.html` | The review board: a tab per prototype, Overview and Handoff |
| `prototypes/` | One HTML file per prototype, with its own layout CSS and script |
| `shared/brand.css` | Brand colors, fonts, buttons. Every prototype loads it |
| `shared/data.js` | 86 homes, 17 folders with their live links, 13 exterior colors |
| `shared/search.js` | The plain-words search used by prototype 2. Prototype 1 has the same code inside its own file |
| `shared/save.js` | Turns images into JPG or PNG, zips them and saves them |
| `fonts/` | Roboto Slab and Roboto |
| `img/`, `img/t/` | Home photos, logos, and small versions for lists |
| `plans/`, `plans-full/` | 82 floor plans, and 26 full sheets that also show options |
| `blueprint/` | Five plans redrawn as white lines for the blueprint look |
| `docs/` | Design system, launch checklist, and the current homepage for reference |
| `files.json`, `tools/` | The file list for the Handoff download button, and the script that rebuilds it |

## Add a prototype

1. Copy one of the files in `prototypes/` and name it `prototype-4.html`.
2. Add one line to the `PROTOS` list near the end of `index.html`. The tab and the overview card appear on their own.
3. Run `python3 tools/update-file-list.py`.

Before launch, go through [docs/launch-checklist.md](docs/launch-checklist.md).
