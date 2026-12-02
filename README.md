# Re-Source Tech: Mock E-Commerce Site

A clickable **demo** store for a fictional company, built for a college business plan project.
Nothing works behind the scenes. There are no real payments, accounts, backend or database.
Refreshing the page resets the cart and any demo orders.

## Run it

```bash
npm install
npm run dev      # open the URL it prints (usually http://localhost:5173)
```

To make a static copy you can host anywhere (GitHub Pages, Netlify, a USB stick):

```bash
npm run build    # output goes to /dist; open dist/index.html through any static web server
```

## Tech
- React 18 (function components + hooks), React Router (HashRouter), Tailwind CSS 3, Vite
- All data is hard-coded in `src/data/mockData.js`
- Cart and orders are kept in memory only (`src/store/StoreContext.jsx`). No localStorage.

## Where things live
| Path | What it is |
|---|---|
| `src/data/mockData.js` | Products, laptop models, donor units, sample account, orders, wipe certificates, FAQ |
| `src/utils/pricing.js` | Volume pricing, trade discount, shipping and totals math |
| `src/store/StoreContext.jsx` | In-memory cart, orders, toast messages |
| `src/components/` | Header (banner + search), footer, product card, badges, modal, icons |
| `src/pages/` | One file per page |

## Pages
Home · Shop by Model · Product Listing (filters + sort) · Product Detail · Donor Units · Cart ·
Checkout (mock) · Order Confirmation · My Account / Trade Account · Trade Account Application ·
Part Sourcing Request · Sell to Us · Help Center · About / Sustainability · Privacy · Terms · Accessibility

## Editing sample data
To add a product, copy any object in the `products` array in `mockData.js`, then change its `id`, `sku`,
`name`, `category`, `grade` (`'A'`, `'B'`, `'C'` or `'For Parts'`), `price`, `stock`, `compatible`
(model ids) and `testResults`. It will show up in search, Shop by Model and the category pages automatically.

## Product photos
Product photos in `public/images/parts/` are openly licensed images (CC0, CC BY, CC BY-SA) found through
[Openverse](https://openverse.org), from Wikimedia Commons, Flickr and WordPress Photos. They are
*representative* photos, not pictures of the actual items. Authors and licenses are listed in
`src/data/imageCredits.js` and shown on the site's **Image Credits** page (footer link) and under each product photo.
Keep those credits if you reuse the images. CC BY and CC BY-SA require attribution.

To change which photo a product uses, edit the `productImages` map near the bottom of `src/data/mockData.js`.
Products with no photo fall back to the gray placeholder box.

## Live site (GitHub Pages)
https://normichii.github.io/BIS375WebsiteDemo/

To publish your latest changes, run:

```bash
npm run deploy
```

This builds the site and pushes it to the `gh-pages` branch, which GitHub Pages serves.
It usually updates within a minute or two. Commit and push your source changes to `main` separately.
