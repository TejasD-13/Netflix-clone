# Netflix Clone (React + Vite)

A minimal Netflix-style UI built with React and Vite, demonstrating a responsive streaming-style layout, navigation, Firebase auth integration, and simple media player support.

**Status:** Prototype / learning project

**Table of contents**
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder structure](#folder-structure)
- [Prerequisites](#prerequisites)
- [Setup & Run](#setup--run)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)

## Features

- Responsive home page with title cards
- Navbar and footer components
- Simple player page for embedded media
- Firebase integration for authentication (email/password or provider)

## Tech Stack

- React (JSX)
- Vite (dev server / build)
- Firebase (auth + optional storage)
- Plain CSS modules for component styling

## Folder structure

Key files and folders (under `client/`):

- `src/` — application source
  - `components/` — reusable UI components (`Navbar`, `Footer`, `TitleCards`)
  - `pages/` — top-level views (`Home`, `Login`, `Player`)
  - `firebase.js` — Firebase initialization
  - `main.jsx` / `App.jsx` — app entry
- `public/` — static assets

## Prerequisites

- Node.js (recommend LTS >= 16)
- npm (or use yarn / pnpm)

## Setup & Run

1. Open a terminal and change to the client folder:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Create environment variables (see next section), then start the dev server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
# preview production build locally
npm run preview
```

## Environment variables

This project uses Firebase and expects environment variables. Create a `.env` file in the `client/` directory with Vite-compatible keys. Example:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Notes:
- Preface env vars with `VITE_` so they are available via `import.meta.env` in the client.
- Restart the dev server after editing the `.env` file.

## Available scripts

Common npm scripts (from `package.json`):

- `npm run dev` — start Vite dev server
- `npm run build` — create production build
- `npm run preview` — locally preview production build

If your `package.json` differs, adapt accordingly.

## Notes & Troubleshooting

- If `npm run dev` fails, check the console for errors; common causes:
  - missing or invalid `.env` Firebase keys
  - port already in use (Vite will suggest another port or you can set `PORT`)
- Ensure you have network access for Firebase services.

## Contributing

Contributions and improvements are welcome. Open an issue or submit a PR with a clear description of changes.

## License

This project is provided as-is for learning purposes. Add a license if you plan to publish or share widely.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
