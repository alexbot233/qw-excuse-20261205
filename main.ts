const fs = require('fs');
const path = require('path');

const joke = "Okay, okay, relax—I ran it against staging, triple-checked the dropdown... wait. Why is staging pointing at prod's database?";

function validateJoke(value) {
  if (typeof value !== 'string') {
    throw new Error('Joke must be a string.');
  }
  // Ensure UTF-8 by round-tripping through Buffer
  const utf8 = Buffer.from(value, 'utf8').toString('utf8');
  if (utf8 !== value) {
    throw new Error('Joke must be valid UTF-8.');
  }
  const len = Array.from(value).length;
  if (len < 1 || len > 140) {
    throw new Error(`Joke must be 1-140 characters, got ${len}.`);
  }
  if (value.trim().length === 0) {
    throw new Error('Joke must not be only whitespace.');
  }
}

validateJoke(joke);

const outDir = process.env.OUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), joke + '\n', 'utf8');
