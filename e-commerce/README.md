# Rose & Co. E-commerce

Next.js storefront for browsing products, brands, and categories; managing a cart and wishlist; and placing cash or online orders through the Route E-commerce API.

## Requirements

- Node.js compatible with the installed Next.js 16 release
- npm
- Network access to `https://ecommerce.routemisr.com`

## Setup

Install the project dependencies:

```bash
npm install
```

Copy `.env.example` to `.env.local` if you need a different API base URL. The default points to the Route E-commerce API v1 endpoint.

Start the development server:

```bash
npm run dev
```

The development and production build commands use Webpack to avoid the Windows Turbopack file-rename issue encountered by this project. Open [http://localhost:3000](http://localhost:3000).

## Available commands

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npx tsc --noEmit --incremental false` — type-check without emitting files
- `npm run build` — create a production build
- `npm run start` — serve the production build

## Features

- Authentication, registration, password recovery, and password changes
- Homepage, product search/listing/details, brand pages, and category pages
- Cart and wishlist operations
- Cash and online checkout, plus order history

Account creation, authenticated cart operations, and checkout require a reachable API and a valid user session.
