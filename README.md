# 📱 MobStore — Phone & Accessories Store

A full-featured online phone store built with **React 19** and **Redux Toolkit**. It has **79 phones from 11 brands** and **41 accessories from 8 companies**, with filters, search, a side-by-side compare tool, cart and checkout, order tracking, and an admin dashboard.

It runs **entirely in the browser**, with no backend to set up. Data is saved in `localStorage` through a small json-server-style database layer, so the site can be hosted free on any static host.

**🔗 Live demo:** _add your Vercel link here_

<!-- Screenshots: save images in a docs/screenshots folder, then uncomment:
![Home page](docs/screenshots/home.png)
![Shop with filters](docs/screenshots/shop.png)
![Compare phones](docs/screenshots/compare.png)
![Admin orders](docs/screenshots/admin.png)
-->

---

## 🔑 Try it

No sign-up or login: the store opens straight on the home page.

**Suggested tour:** filter the shop, compare two phones, add a charger or earphones, and place an order. Then open **Store Admin** (link in the footer) and mark that order as shipped. Go to **Orders** (the box icon in the header, or in the menu on a phone) to see the tracking update.

---

## ✨ Features

### Shopping
- **Shop with smart filters:** brand, price range, RAM, storage, release year and features (foldable, gaming, zoom camera, big battery, compact, fast charging). Each option shows a live count of matching phones.
- **Filters stored in the URL:** every filtered view can be shared, bookmarked and restored with the back button.
- **Sorting and pagination**, and a slide-in filter drawer on mobile.
- **Search with autocomplete:** keyboard navigation (↑ ↓ Enter Esc), suggestions with images and prices, and a full results page. It finds phones and accessories, by name or by everyday words like "charger" or "earphones".
- **Product pages:** image zoom on hover, full specifications, "more from this brand", "similar price", and a recently viewed list.
- **Compare up to 3 phones** side by side. Phones are chosen in a picker window with photos, brands and search. The best value in each row is highlighted, and you can show only the rows that differ.
- **Browse by category:** brand, budget, feature, or accessories by company.

### Accessories
- Earphones and headphones, chargers and cables, power banks, watches and bands, and trackers.
- Filter by **company** (Apple, Samsung, OnePlus, Google, Oppo, Xiaomi, Asus, Nothing) and by **type**, and sort by price.
- HD product photos with zoom, and a photo credit on every accessory page.

### Cart & orders
- Cart with quantity limits, "save for later" and a saved delivery address.
- Free delivery over ₹10,000, and order totals.
- **Order tracking:** Placed → Shipped → Delivered, with dates for each step. Customers can cancel before shipping or buy a past order again.
- Wishlist, with "move all to cart".

### No login needed
- Anyone can shop straight away. The cart, wishlist, compare list, delivery address and orders are saved in the visitor's own browser.

### Admin dashboard (footer → Store Admin)
- **Orders:** stats (total orders, to ship, revenue), filter by status, search, and change an order's status.
- **Customer messages:** an inbox for the Contact form, with new/read/replied status, topic filter, search, a pre-filled email reply and delete.

### UI
- Shop menu with a categories panel, a cart preview and a slide-in menu on phones.
- Light and dark theme, applied before the first paint so there's no flash.
- Responsive from small phones (320px) to large monitors (2560px).
- If a page ever fails, visitors see a friendly message with "Try again" instead of a blank screen. Damaged saved data is repaired automatically.
- Accessible: semantic HTML, ARIA labels, keyboard support and live regions.

---

## 🛠 Tech stack

| Area       | Tools |
| ---------- | ----- |
| UI         | React 19, CSS (custom properties for theming) |
| State      | Redux Toolkit (slices), React Redux |
| Routing    | React Router 7 (redirects for old links, URL search params) |
| Data       | localStorage database with a REST-style API (`src/App/api.js`) |
| Carousels  | react-slick |
| Icons      | react-icons |
| Testing    | Jest, React Testing Library |
| Build      | Create React App |

---

## 🚀 Getting started

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
npm start          # http://localhost:3000
```

Other scripts:

```bash
npm test           # run the tests
npm run build      # production build in /build
```

---

## 📂 Project structure

```
src/
├── App/
│   ├── api.js              # in-browser database (GET/POST/PATCH/DELETE, filtering, sorting)
│   ├── store.js            # Redux store + saving to localStorage
│   └── Router/             # routes
├── Features/               # Redux slices: cart, wishlist, compare; orders API
├── Component/              # pages and UI (Shop, ProductDetail, Cart, Compare, Orders, Admin, …)
├── Pages/                  # route-level wrappers
├── Data/Products/          # phones, accessories, specs, brands (catalog.js joins them)
└── Assets/                 # images
```

### How the data layer works

`src/App/api.js` works like a small version of [json-server](https://github.com/typicode/json-server) that runs in the browser. The rest of the app calls it like a REST API:

```js
request("/orders?_sort=createdAt&_order=desc");
postJson("/orders", order);
patchJson(`/orders/${id}`, { status: "shipped" });
```

To move to a real backend later, you only need to change this one file, because every component already uses these REST-style calls.

> **Note:** this is a portfolio demo. Each visitor's data lives only in their own browser, and the admin pages have no password. A production store would add logins and keep admin pages behind them on a server.

---

## ☁️ Deployment

The project is ready for **Vercel** or **Netlify**. `vercel.json` and `public/_redirects` send every URL to `index.html`, so refreshing any page works.

**Vercel:** push to GitHub → go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo → **Deploy**. The default settings work.

---

## 📷 Photo credits

The accessory photos are free-licence pictures. The photographer, licence and source of each one are listed in [`src/Assets/Accessories/SOURCES.md`](src/Assets/Accessories/SOURCES.md) and shown on the product page. Brand names and logos belong to their owners.

---

## 👤 Author

**Karthik**

<!-- Add your links: -->
<!-- GitHub: https://github.com/your-username · LinkedIn: https://linkedin.com/in/your-profile -->
