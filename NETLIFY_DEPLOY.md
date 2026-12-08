# Deploy SMOC Play to Netlify with Password Protection

This project uses a Netlify Edge Function password gate. It works on Netlify without the built-in Pro password protection feature.

## 1. Push the project to GitHub

Commit and push the repo that contains:

- `netlify.toml`
- `netlify/edge-functions/site-auth.ts`
- `package.json`
- `src/`

## 2. Create the Netlify site

1. Open Netlify.
2. Click **Add new site**.
3. Choose **Import an existing project**.
4. Connect your GitHub repo.
5. Use these build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

The included `netlify.toml` also defines these settings.

## 3. Add password environment variables

In Netlify:

1. Open your site.
2. Go to **Site configuration**.
3. Go to **Environment variables**.
4. Add:

```txt
SITE_PASSWORD=<choose-a-strong-password>
SITE_AUTH_SECRET=<choose-a-long-random-secret>
```

You can also use `.env.netlify.example` as the reference for the exact variable names.

`SITE_PASSWORD` is the password users enter.

`SITE_AUTH_SECRET` is used to sign the browser cookie. Use any long random value and do not share it.

## 4. Deploy

Trigger a deploy from Netlify or push a new commit to GitHub.

After deploy, opening the site should show a password page before the React app loads.

## 5. Change the password later

1. Update `SITE_PASSWORD` in Netlify environment variables.
2. Trigger a new deploy.

Users will need the new password after the deploy.

## Notes

- The old React password screen has been removed.
- This protects the deployed Netlify site before the app loads.
- Keep Google Drive file sharing permissions correct, otherwise videos may still fail to play after login.
