# SATU

A monastery information website. The wording and photographs are samples until the real logo, pictures, and text are ready.

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replacing sample content

- Wording is in `lib/content.ts`
- Photographs are in `public/images`, using the filenames already listed there
- Set `logo` in `lib/content.ts` to a public path when the logo file is ready

## GitHub Pages

Pushes to `main` build a static site and deploy it with GitHub Actions.
