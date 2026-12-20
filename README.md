FRESHKART
Fresh picks. Happier kitchens.
========================================

FreshKart is a premium grocery storefront concept built for a quick, friendly shopping experience. The responsive homepage brings together product discovery, category browsing, wishlist controls, and a working basket in a clean, fresh visual style.

Built with React 19, TypeScript, Vite, Tailwind CSS, and Lucide React.


CONTENTS
--------
1. Experience
2. Features
3. Design direction
4. Technology
5. Run locally
6. Project structure
7. How the interactions work
8. Build and preview
9. Deploy to GitHub Pages
10. Current scope
11. Image credits and loading


1. EXPERIENCE
-------------
The homepage is organized around the way people shop for groceries:

1. Discover the brand and delivery promise in the hero.
2. Jump into a grocery category or search for a specific item.
3. Compare product prices and add items to the basket.
4. Review quantities and subtotal in the cart drawer.
5. Browse deals, learn about the service, and subscribe for updates.

The interface uses a warm off-white canvas, fresh green accents, grocery photography, compact product details, and responsive layouts.


2. FEATURES
-----------

Product discovery
- Search products by name or category.
- Filter the product list by selecting a category.
- Show a friendly empty state when a search has no matches.
- Display product quantities, prices, original prices, and discount percentages.

Basket
- Add products to the basket.
- Increase or decrease quantities.
- Remove products from the cart drawer.
- Calculate the subtotal and item count as the basket changes.
- Show a free-delivery progress message based on the subtotal.

Wishlist
- Add or remove products from favourites.
- Show the current favourites count in the header.

Newsletter
- Validate email addresses.
- Show success or error feedback after submission.

Responsive navigation
- Sticky header for quick access to shopping controls.
- Mobile menu with links to key homepage sections.
- Responsive category and product grids for smaller screens.


3. DESIGN DIRECTION
-------------------
Primary green:    #168B45
Forest green:     #104B2A
Warm accent:      #FFD45A
Page background:  #F8FAF5
Typography:       DM Sans and Manrope
Interface style:  Spacious, photo-led, rounded, and understated

The layout adapts from a multi-column desktop storefront to compact tablet and mobile views. Reduced-motion preferences are respected.


4. TECHNOLOGY
-------------
- React 19 for interactive, component-based UI
- TypeScript for typed application code
- Vite for local development and production builds
- Tailwind CSS for project styling configuration
- Lucide React for interface icons


5. RUN LOCALLY
--------------
Prerequisites:
- Node.js
- npm

Install dependencies:

    npm install

Start the development server:

    npm run dev

Vite prints the local address in the terminal. Open it in your browser; the default is:

    http://localhost:5173


6. PROJECT STRUCTURE
--------------------
freshkart/
|-- .github/
|   `-- workflows/
|       `-- deploy.yml       Build and deploy to GitHub Pages
|-- src/
|   |-- App.tsx              Homepage sections and interactions
|   |-- data.ts              Product and category data
|   |-- main.tsx             React entry point
|   `-- styles.css           Responsive styles and visual system
|-- index.html               HTML entry point and page metadata
|-- package.json             Scripts and dependencies
|-- postcss.config.js        PostCSS configuration
|-- tailwind.config.js       Tailwind content and theme configuration
|-- tsconfig.app.json        Application TypeScript settings
|-- tsconfig.json            TypeScript project references
`-- vite.config.ts           Vite and GitHub Pages base path

Where to make changes:
- Products and categories: src/data.ts
- Homepage content and behavior: src/App.tsx
- Colors, spacing, and responsive styles: src/styles.css
- GitHub Pages base path: vite.config.ts
- Deployment workflow: .github/workflows/deploy.yml


7. HOW THE INTERACTIONS WORK
----------------------------
The app uses local React state for search, category selection, basket quantities, wishlist items, and newsletter feedback.

Search field       Filters products as the query changes
Category card      Filters the product grid to that category
Product add button Adds one item to the basket
Quantity controls  Adjust the product quantity in the basket
Cart header button Opens the basket drawer
Heart button       Adds or removes a product from favourites
Newsletter form    Validates the email and displays feedback
Mobile menu        Opens section links for smaller screens


8. BUILD AND PREVIEW
--------------------
Create a production build:

    npm run build

Preview the generated build locally:

    npm run preview

Vite writes the production files to the dist/ folder.


9. DEPLOY TO GITHUB PAGES
-------------------------
The Vite base path is set for this repository URL:

    https://rutvikraut15.github.io/Freshkart/

The workflow in .github/workflows/deploy.yml builds the app and publishes the dist/ folder when changes are pushed to main.

To enable deployment:
1. In the GitHub repository, open Settings > Pages.
2. Set Build and deployment > Source to GitHub Actions.
3. Push your changes to main.
4. Check the Actions tab for a successful Deploy FreshKart to GitHub Pages run.

Git commands:

    git add .
    git commit -m "Describe your changes"
    git push


10. CURRENT SCOPE
-----------------
FreshKart is a frontend demo. Basket and wishlist data live in React state, so they reset when the page reloads. Newsletter submission displays local validation and feedback; it does not send email to a mailing service. Account and checkout actions are interface demonstrations and are not connected to an authentication or payment backend.


11. IMAGE CREDITS AND LOADING
----------------------------
Grocery photography is loaded from Unsplash. Images require an internet connection and may load after the surrounding page content.
