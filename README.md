# shortlink — URL Shortener (Next.js)

A URL shortener web app (package name: `shortlink-nextjs`) built with Next.js 16, React 19 and TypeScript. Short codes are generated with `shortid`, links and users are stored with Mongoose (MongoDB), authentication uses JSON Web Tokens with bcryptjs password hashing, and QR codes can be generated with the `qrcode` package. An `.env.example` file is included for configuration.

## Tech stack

- Next.js 16 + React 19
- TypeScript
- MongoDB via Mongoose
- Auth: `jsonwebtoken` + `bcryptjs`
- Short codes: `shortid`; QR codes: `qrcode`
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
- Framer Motion, Lucide React icons
- Vercel Analytics and Speed Insights
- ESLint (Next.js config)

## How to run

```bash
git clone https://github.com/ApnaShashank/shortlink.git
cd shortlink
npm install
```

Copy `.env.example` to `.env` and fill in the values it asks for (for example the MongoDB connection and JWT secret), then:

```bash
npm run dev
```

Open http://localhost:3000 in your browser. Other scripts:

```bash
npm run build  # production build
npm start      # run the production build
npm run lint   # lint
```

## Project structure

- `src/` — application source (Next.js app)
- `public/` — static assets
- `.env.example` — example environment configuration
- `next.config.ts`, `tsconfig.json`, `jsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs` — project configuration
- `vercel.json` — Vercel deployment configuration

## Author

**Shashank Gupta** — [GitHub](https://github.com/ApnaShashank) · [Portfolio](https://shashankqoder.vercel.app)
