# Yalora
React + Vite + Tailwind. `npm i && npm run dev`.
- Images: `public/images/products/<slug>.jpg`, `public/images/looks/look-1.jpg`, optional `public/images/loom.mp4`.
- Data/API: `src/data/products.js` and `src/lib/api.js` (swap for WooCommerce REST; fields mirror Woo).
- Hidden sections are toggled by FLAGS in `src/pages/Others.jsx`.
- SEO: per-page title/description (`useSEO`), JSON-LD, robots.txt. For full SEO later, add pre-rendering (vite-ssg / Next.js).
