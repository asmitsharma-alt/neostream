import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { google } from 'googleapis';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DRIVE_FOLDER_ID = process.env.DRIVE_FOLDER_ID;
const SERVICE_ACCOUNT_KEY = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;

if (!DRIVE_FOLDER_ID) {
  console.error('Missing DRIVE_FOLDER_ID env var');
  process.exit(1);
}

let credentials;
if (SERVICE_ACCOUNT_KEY) {
  try {
    credentials = JSON.parse(SERVICE_ACCOUNT_KEY);
  } catch (e) {
    console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY:', e.message);
    process.exit(1);
  }
} else {
  const keyPath = path.join(__dirname, '..', 'service-account.json');
  if (fs.existsSync(keyPath)) {
    credentials = JSON.parse(fs.readFileSync(keyPath, 'utf-8'));
  } else {
    console.error('Missing GOOGLE_SERVICE_ACCOUNT_KEY env var or service-account.json file');
    process.exit(1);
  }
}

const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ['https://www.googleapis.com/auth/drive.readonly'],
});

const drive = google.drive({ version: 'v3', auth });

const csvPath = path.join(__dirname, '..', 'Copy of Untitled spreadsheet - Sheet1.csv');

function escapeCsvField(value) {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return '"' + value.replace(/"/g, '""') + '"';
  }
  return value;
}

// Drive URL construction — mirrors src/utils/driveUrls.ts
function getDriveUrl(file) {
  if (file.mimeType === 'application/vnd.google-apps.folder') {
    return `https://drive.google.com/drive/folders/${file.id}`;
  }
  return `https://drive.google.com/file/d/${file.id}/view?usp=drivesdk`;
}

async function listAllFiles(folderId, results = []) {
  let pageToken = null;
  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and trashed=false`,
      fields: 'nextPageToken, files(id, name, mimeType)',
      pageSize: 1000,
      pageToken,
    });

    for (const file of res.data.files || []) {
      results.push(file);
      if (file.mimeType === 'application/vnd.google-apps.folder') {
        await listAllFiles(file.id, results);
      }
    }

    pageToken = res.data.nextPageToken;
  } while (pageToken);

  return results;
}

async function main() {
  console.log(`Fetching files from Drive folder: ${DRIVE_FOLDER_ID}`);
  const files = await listAllFiles(DRIVE_FOLDER_ID);
  console.log(`Found ${files.length} items`);

  const lines = ['Name,MIME Type,URL,ID'];
  for (const file of files) {
    const name = escapeCsvField(file.name);
    lines.push(`${name},${file.mimeType},${getDriveUrl(file)},${file.id}`);
  }

  fs.writeFileSync(csvPath, lines.join('\n'));
  console.log(`Wrote ${lines.length - 1} entries to ${csvPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
