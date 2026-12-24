// Usage: npm run new -- "My post title" tag1,tag2
// Creates src/content/posts/YYYY-MM-DD-my-post-title.md with today's date.
import { existsSync, writeFileSync } from 'node:fs';

const [title, tagArg = ''] = process.argv.slice(2);
if (!title) {
  console.error('Usage: npm run new -- "My post title" tag1,tag2');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
  .map((n) => String(n).padStart(2, '0'))
  .join('-');
const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[^\w\s-]/g, '')
  .trim()
  .replace(/[\s_]+/g, '-');
const tags = tagArg.split(',').map((t) => t.trim()).filter(Boolean);
const file = `src/content/posts/${date}-${slug}.md`;

if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

writeFileSync(
  file,
  `---\ntitle: ${JSON.stringify(title)}\ndate: ${date}\ntags: [${tags.join(', ')}]\ndraft: true\n---\n\nStart writing here.\n`,
);
console.log(`Created ${file}\nIt's a draft: change "draft: true" to false (or delete the line) to publish.`);
