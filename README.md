FreshKart
A responsive grocery shopping homepage built with React 19, TypeScript, Vite, Tailwind CSS, and Lucide icons.
Features
- Search products by name with a friendly empty state
- Browse products by category
- Add items to a cart, adjust quantities, and view the subtotal
- Add or remove products from your wishlist
- Subscribe to the newsletter with email validation
- Responsive mobile navigation
- Grocery photography and responsive product layouts
Run locally
You’ll need Node.js and npm installed.
npm install
npm run dev
Open the local URL printed in the terminal, usually http://localhost:5173.
Production build
npm run build
To preview the production build locally:
npm run preview
Tech stack
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
Product information is in src/data.ts. The homepage and shopping interactions are in src/App.tsx; styles are in src/styles.css.

Product and category images load from Unsplash.
