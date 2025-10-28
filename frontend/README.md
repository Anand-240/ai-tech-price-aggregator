# AI Tech Price Aggregator (Frontend)

- **Stack**: React (Vite) + TailwindCSS + React Router + Lucide icons.
- **Theme**: Dark, teal brand color. Matches the provided mock.

## Scripts
- **dev**: Start local dev server.
- **build**: Build for production.
- **preview**: Preview the production build.

## Setup
```bash
# from repository root
cd frontend
npm install
npm run dev
```

If you prefer pnpm or yarn, use the respective install/run commands.

## Structure
- `src/App.jsx` routes and navbar
- `src/pages/` Home, Dashboard, Login, Signup
- `src/components/` SearchBar, Filters, Chips, Sidebar, StatCard
- `src/index.css` Tailwind layers and design tokens

## Notes
- UI is static; wire your APIs/auth later. Update colors in `tailwind.config.js`.
