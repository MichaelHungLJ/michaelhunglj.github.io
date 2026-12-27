# How to publish a new post

Two ways to post. **Option A** is for when you're at your Mac. **Option B** works from any browser, including your phone, and needs no setup.

Either way, the site rebuilds by itself about a minute after the post lands on `main`.

---

## Option A: from your Mac (recommended)

### 1. Open the blog folder and get the latest version

Open Terminal and run:

```bash
cd ~/Desktop/github/michaelhunglj.github.io
git switch main
git pull
```

### 2. Create the post

```bash
npm run new -- "Your post title" Android,Coding
```

- The text in quotes is the title.
- After it come the tags, separated by commas with **no spaces**. Leave them out if the post has none.
- Each tag gets its own filter button on the home page automatically.
- Spell tags the same way every time: `Android` and `android` would show up as two separate filters.

This creates a file like `src/content/posts/2026-12-24-your-post-title.md` with today's date, already filled in like this:

```markdown
---
title: "Your post title"
date: 2026-12-24
tags: [Android, Coding]
draft: true
---

Start writing here.
```

### 3. Write it and preview it

Start the local preview:

```bash
npm run dev
```

Open **http://localhost:4321** in your browser. Open the new `.md` file in any editor and write below the second `---` line. The preview updates each time you save. Drafts show up here but **not** on the live site.

Press `Ctrl + C` in Terminal to stop the preview.

### 4. Publish

1. In the file, **delete the line `draft: true`** (or change it to `draft: false`).
2. In Terminal, run:

```bash
git add src/content/posts
git commit -m "Add post: Your post title"
git push
```

3. Wait about a minute, then open **https://michaelhunglj.github.io**.

To watch it deploy, open the repo on GitHub and go to the **Actions** tab. The newest **Deploy blog to GitHub Pages** run turns green when it's live.

---

## Option B: from the GitHub website (no setup, works on your phone)

1. Go to **github.com/MichaelHungLJ/michaelhunglj.github.io**.
2. Open the folders **`src` → `content` → `posts`**.
3. Click **Add file → Create new file**.
4. Name the file `YYYY-MM-DD-short-title.md`, for example `2026-12-24-year-in-review.md`.
5. Paste this at the top and fill it in:

   ```markdown
   ---
   title: "Year in review"
   date: 2026-12-24
   tags: [Personal]
   ---

   Your writing here…
   ```

6. Click **Commit changes…**, keep **Commit directly to the main branch** selected, and confirm.
7. The site updates in about a minute.

No `draft` line means it publishes straight away.

---

## Writing in Markdown: quick reference

| You type | You get |
|---|---|
| `## Heading` | A section heading |
| `**bold**` and `*italic*` | **bold** and *italic* |
| `[link text](https://example.com)` | A link |
| `- item` | A bullet point |
| `1. item` | A numbered list |
| `> quote` | A quote |
| `` `code` `` | Inline code |
| Three backticks, then `kotlin` on the same line, then your code, then three backticks | A highlighted code block |
| `![description](/assets/images/photo.webp)` | An image |

**Adding an image:** put the file in `public/assets/images/` (on GitHub: open that folder, then **Add file → Upload files**), then link it as `/assets/images/your-file.webp`.

There's a longer example with every element in `src/content/posts/_template.md`. Files starting with `_` are never published.

---

## Changing or deleting a post

- **Fix a typo:** edit the `.md` file, then commit and push (or click the pencil icon on GitHub). The site updates in about a minute.
- **Unpublish:** add `draft: true` back to the top block, or delete the file.
- **Careful with renames:** a post's address comes from its date and file name, for example `/2026/12/24/year-in-review.html`. Changing either one changes the link.

---

## Other things you can change

| What | Where |
|---|---|
| Site name, description, GitHub link | `src/site.ts` |
| About page text | `src/pages/about.astro` |
| Colours and fonts | `src/styles/global.css` (light colours at the top, dark below) |

---

## If something goes wrong

- **The site didn't update:** open the **Actions** tab on GitHub. A red ❌ on **Deploy blog to GitHub Pages** means the build failed. Open it and read the red step. The most common cause is a mistake in the top block of a post, such as a missing `title`, a date not written as `YYYY-MM-DD`, or tags not inside `[ ]`.
- **`npm run dev` says a command isn't found:** run `npm install` once in the blog folder, then try again.
- **`git push` is rejected:** someone (probably you, on GitHub) changed `main` in the meantime. Run `git pull`, then `git push` again.
