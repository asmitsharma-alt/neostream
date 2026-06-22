/**
 * Unified script for fetching Google Drive file titles by ID.
 * Replaces the duplicate fetch.js, fetch_special.js, and fetch_new_special.js files.
 *
 * Usage:
 *   node scripts/fetch-drive-title.js <id1> [id2] [id3] ...
 *
 * Or pipe IDs one per line:
 *   echo "1abc\n2def" | node scripts/fetch-drive-title.js
 */

async function fetchTitle(id) {
  try {
    const res = await fetch(`https://drive.google.com/file/d/${id}/view`);
    const text = await res.text();
    const match = text.match(/<title>(.*?)<\/title>/);
    return match ? match[1].replace(' - Google Drive', '') : 'Unknown';
  } catch {
    return 'Error';
  }
}

async function main() {
  let ids = process.argv.slice(2);

  if (ids.length === 0) {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    const input = Buffer.concat(chunks).toString().trim();
    ids = input.split(/\s+/).filter(Boolean);
  }

  if (ids.length === 0) {
    console.error('Usage: node scripts/fetch-drive-title.js <id1> [id2] ...');
    process.exit(1);
  }

  for (const id of ids) {
    const title = await fetchTitle(id);
    console.log(`${id} | ${title}`);
  }
}

main();
