# ShopEase – E-Commerce Storefront

A modern, responsive online store built with React and Vite. Products come live from the [Fake Store API](https://fakestoreapi.com).

## Features
- Product grid with search, category filter (from the API) and price sorting
- Product details page (`/product/:id`) with quantity selector
- Shopping cart (`/cart`) with quantity controls, subtotals, grand total and live navbar badge
- Cart saved in LocalStorage and restored after refresh
- Loading skeletons, error handling with retry, empty states and a custom 404 page
- Fully responsive (mobile menu, 2-column mobile grid)

## Technologies
React, Vite, React Router DOM, Context API, Fetch API, plain CSS, LocalStorage

## Run locally
```bash
npm install
npm run dev
```

## API
- `GET /products`, `GET /products/categories`, `GET /products/:id` at https://fakestoreapi.com

## Screenshots
Add desktop and mobile screenshots here.

## Links
- Live demo: _add your Vercel/Netlify link_
- GitHub: _add your repository link_

## AI usage disclosure
AI assistance was used to generate the initial project code, structure and styling. I reviewed, tested and understand the code.
