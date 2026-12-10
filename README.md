# Product Explorer App (React)

A mini e-commerce product explorer built with React, React Router, Context API + `useReducer`, and a custom `useDebounce` hook.

## Features
- Product listing with loading & error handling
- Debounced search (`500ms`) using custom `useDebounce` hook + category filter
- Dynamic product detail route (`/product/:id`)
- Shopping cart managed with Context API + `useReducer` (add, remove, update quantity)
- `localStorage` persistence so cart items remain after page refresh

## Setup Steps
1. Clone the repository:
   ```bash
   git clone `[https://github.com/eman-toor/react-product-explorer.git](https://github.com/eman-toor/react-product-explorer.git)`
   cd react-product-explorer
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Screenshots
![Product List](products%20(2).png)
![Product Detail](products-detail.png)
![Shopping Cart](cart.png)
