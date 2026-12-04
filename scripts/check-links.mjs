import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { promisify } from 'node:util';
import markdownLinkCheck from 'markdown-link-check';

const check = promisify(markdownLinkCheck);
const files = execFileSync('git', ['ls-files', '-z', '--', '*.md', '.honey'], { encoding: 'utf8' })
  .split('\0').filter(Boolean);
let count = 0;
for (const file of files) {
  const results = await check(await readFile(file, 'utf8'), {
    baseUrl: 'file://' + resolve(dirname(file)) + '/',
    ignorePatterns: [{ pattern: '^https?://' }],
  });
  for (const result of results) {
    if (result.status === 'ignored') continue;
    count++;
    if (result.status !== 'alive') {
      console.error(`${file}: broken link ${result.link}`);
      process.exitCode = 1;
    }
  }
}
console.log(`Checked ${count} local links in ${files.length} documents.`);
