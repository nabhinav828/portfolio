# Portfolio (React + MUI + Firebase Hosting)

Single-page personal portfolio built with **React**, **Material UI**, hosted on **Firebase Hosting**, and deployed via **GitHub Actions**.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content editing

Update your content in:

- `src/data/profile.ts`

## Firebase Hosting (setup)

1. Create a Firebase project in the Firebase console.
2. Replace `REPLACE_WITH_YOUR_FIREBASE_PROJECT_ID` in `.firebaserc` with your project id..
3. Install Firebase CLI and log in:

```bash
npm i -g firebase-tools
firebase login
```

4. Deploy:

```bash
firebase deploy --only hosting
```

## GitHub Actions deploy

Workflow file: `.github/workflows/deploy.yml`

You’ll need these repo secrets:

- `FIREBASE_PROJECT_ID`: your Firebase project id
- `FIREBASE_SERVICE_ACCOUNT`: a Firebase service account JSON (paste the full JSON as the secret value)
