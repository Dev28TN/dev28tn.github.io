# Nafise Tehrani, portfolio

Next.js (App Router, static) with English, Persian and Arabic, light and dark themes.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm start       # serves out/
```

| To change | Edit |
| --- | --- |
| Texts and projects in any language | `src/i18n/dictionaries.ts` |
| Email, phone, LinkedIn, résumé file | `src/i18n/config.ts` |
| Colours, layout, animations | `src/app/globals.css` |
| Project screens (sample data) | `src/components/Shot.tsx` |

Every push to `main` is deployed to GitHub Pages by `.github/workflows/deploy.yml`, which also sets `NEXT_PUBLIC_SITE_URL`.
