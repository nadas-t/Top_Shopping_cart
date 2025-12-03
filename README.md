# Top Shopping Cart

This project is a React-based shopping cart built as a solution to The Odin Project's Shopping Cart lesson (https://www.theodinproject.com/lessons/node-path-react-new-shopping-cart#project-solution). It demonstrates a small e-commerce UI with product listing, a persistent shopping cart, and a checkout interaction.

**Repository**: `Top_Shopping_cart`

**Link to preview**:
https://top-shopping-cart-one.vercel.app/shop

**Summary**

- A small React app that fetches product data from a public API, displays products in a responsive card grid, and lets users add/remove items from a cart.
- The cart is stored in memory (Map) and shared through the app using React Context via `Outlet` context from the routing layout.
- The UI includes a Home page, Shop page, Cart page with a checkout panel and modal confirmation, and a persistent NavBar.

**Technologies Used**

- **React**: UI library used for building components and stateful UI.
- **React Router (react-router-dom)**: client-side routing with nested routes and `RouterProvider`/`createBrowserRouter` pattern.
- **Vite**: dev server and build tool (fast HMR during development).
- **Fetch API**: to load product data from `https://fakestoreapi.com/products`.
- **CSS**: plain CSS files for component/page styling located under `src/styles/`.
- **Icons**: small icon components (e.g., `lucide-react`) for cart iconography (optional).

**Key Files / Structure**

- `src/pages/Home.jsx` — Landing page / hero and feature blocks.
- `src/pages/ShopPage.jsx` — Product fetch + grid of product cards.
- `src/components/Card.jsx` — Product card component showing title, price, category and add-to-cart controls.
- `src/pages/Cart.jsx` — Cart view that lists items and shows the Checkout panel.
- `src/components/CartItemContainer.jsx` — Individual cart item row with quantity controls.
- `src/components/Checkout.jsx` — Checkout panel (order summary + action buttons) including confirmation modal.
- `src/pages/RootLayout.jsx` — App layout that provides `NavBar` and cart state via `Outlet` context.
- `src/styles/` — CSS files for components and pages (`Card.css`, `Cart.css`, `Home.css`, etc.).

**Functionality**

- Fetch and display products in a responsive grid.
- Persistent-looking cart state shared across the app using `Outlet` context from the root layout.
- Add a product to the cart; increment/decrement quantity; remove items.
- Cart page shows items (left) and a Checkout panel (right) with totals and actions.
- Checkout displays a confirmation modal that clears the cart when confirmed.
- Responsive layout: grid-based shop and stacked cart/checkout on small screens.

**How to run**

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in your browser (Vite will show the local URL, typically `http://localhost:5173`).

**What I learned building this**

- How to use React Router's nested routes and `Outlet` context to share state (cart) from a root layout down into pages/components.
- Managing local component state (quantity) in sync with global cart state (Map) and the importance of immutability when updating Maps for React reactivity.
- Practical UI & UX decisions for a shopping cart: persistent navbar, checkout panel placement, empty state messaging, and accessible modal dialogs.
- Styling patterns for responsive layouts: CSS grid for a product catalog, sticky side panels, and mobile stacking.
- Using `Intl.NumberFormat` for consistent currency formatting.

**Design / Implementation Notes**

- The app currently uses a `Map` to store cart items keyed by `id`. This works well for O(1) lookups. If you plan to persist the cart to `localStorage`, consider converting to a plain object or using `Object.fromEntries` / `Object.entries` when serializing.
- The Checkout confirmation modal clears the cart by default when confirmed; you can change that behavior to only show a message instead.
- Styling is done with plain CSS and component-scoped files under `src/styles/`. Consider switching to CSS modules, Tailwind, or a design system if the project grows.

**Possible Improvements / Next Steps**

- Persist cart state in `localStorage` so the cart survives reloads.
- Replace the `Map` with a `useReducer` + context provider for clearer action-based updates (ADD, REMOVE, INCREMENT, DECREMENT) and easier testing.
- Add a product details page with more information and an improved product image gallery.
- Add real checkout flow integration (payment provider sandbox) and address form.
- Add tests for reducers and key components (Cart, Checkout, Card behavior).

**Credits**

- This project is based on the lesson solution from The Odin Project: https://www.theodinproject.com/lessons/node-path-react-new-shopping-cart#project-solution
- Product data used for demo purposes comes from `https://fakestoreapi.com`.

If you'd like, I can:

- Persist the cart to `localStorage` and patch the app to load from it on startup.
- Replace the Map-based cart with a `useReducer` implementation and a `CartProvider` for clearer action APIs.
- Add a "Featured products" section to the Home page that fetches and displays a small selection from the API.

If you want me to write the README into your repo as `README.md` I already added it. Want changes to the wording, or additional sections (contributors, license, screenshots)?
