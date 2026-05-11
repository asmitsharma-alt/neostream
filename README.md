# NeoStream

NeoStream is a polished React streaming interface for organizing and playing a private Google Drive media library. It presents movies, anime, and TV series in a responsive OTT-style experience with searchable catalogs, poster artwork, episode grouping, resume progress, downloads, and Netlify-ready password protection.

## Highlights

- Modern Vite + React + TypeScript frontend
- Responsive movie, anime, and TV series browsing
- Search across titles, metadata, years, ratings, series, and episodes
- Built-in HTML5 video playback with Google Drive iframe fallback
- Continue-watching rail powered by local playback progress
- Season and episode navigation for series
- Poster, backdrop, release date, genre, and TMDB rating support
- One-click Google Drive download links
- Share action with Web Share API and clipboard fallback
- Netlify Edge Function password gate for private deployments

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Motion
- Netlify Edge Functions
- Google Drive media links
- Optional TMDB metadata enrichment

## Project Structure

```txt
.
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── data/
│       └── videos.ts
├── netlify/
│   └── edge-functions/
│       └── site-auth.ts
├── scripts/
├── index.html
├── netlify.toml
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- Google Drive files configured for the access model you want

### Installation

```bash
npm install
```

Create a local environment file from the example:

```bash
cp .env.example .env
```

Update the values you need:

```env
TMDB_API_KEY="your_tmdb_api_key"
DRIVE_FOLDER_ID="your_google_drive_folder_id"
GOOGLE_SERVICE_ACCOUNT_KEY='{"type":"service_account",...}'
```

### Development

```bash
npm run dev
```

The app runs on:

```txt
http://localhost:3000
```

### Production Build

```bash
npm run build
```

### Type Check

```bash
npm run lint
```

## Media Data

The app reads its catalog from `src/data/videos.ts`. Each video entry can include:

- Google Drive file ID
- title and display title
- genre
- poster and backdrop URLs
- overview
- release date
- TMDB rating
- series and episode grouping metadata

Helper scripts in `scripts/` can be used to parse CSV data, sync Drive entries, and clean generated titles.

## Netlify Deployment

This repository includes `netlify.toml` and a Netlify Edge Function password gate.

Build settings:

```txt
Build command: npm run build
Publish directory: dist
```

Required Netlify environment variables for password protection:

```txt
SITE_PASSWORD=your_private_password
SITE_AUTH_SECRET=use_a_long_random_secret
```

See `NETLIFY_DEPLOY.md` for the full deployment checklist.

## Security Notes

- `.env` files are ignored by Git.
- Do not commit API keys, Google service account JSON, private Drive credentials, or production passwords.
- Password protection is handled before the React app loads when deployed on Netlify.
- Google Drive sharing permissions still control whether media can actually be streamed or downloaded.

## Scripts

```bash
npm run dev       # Start local development server
npm run build     # Build production assets
npm run preview   # Preview the production build locally
npm run lint      # Run TypeScript checks
```

## License

Private project. Add a license before distributing publicly.
