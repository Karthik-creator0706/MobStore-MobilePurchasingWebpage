# 📱 MobStore — Smartphone E-commerce Store

A full-featured online phone store built with **React 19** and **Redux Toolkit**. It has 79 phones from 11 brands, with filters, search, a side-by-side compare tool, cart and checkout, order tracking, and an admin dashboard.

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

Use the one-click **Customer** or **Admin** buttons on the login page, or log in manually:

| Role     | Email                | Password   |
| -------- | -------------------- | ---------- |
| Customer | `demo@mobstore.com`  | `demo123`  |
| Admin    | `admin@mobstore.com` | `admin123` |

**Suggested tour:** log in as the customer, filter the shop, compare two phones, and place an order. Then log out, log in as the admin, and mark that order as shipped. Log back in as the customer to see the tracking update.

---

## ✨ Features

### Shopping
- **Shop with smart filters:** brand, price range, RAM, storage, release year and features (foldable, gaming, zoom camera, big battery, compact, fast charging). Each option shows a live count of matching phones.
- **Filters stored in the URL:** every filtered view can be shared, bookmarked and restored with the back button.
- **Sorting and pagination**, and a slide-in filter drawer on mobile.
- **Search with autocomplete:** keyboard navigation (↑ ↓ Enter Esc), suggestions with images and prices, and a full results page.
- **Product pages:** image zoom on hover, full specifications, "more from this brand", "similar price", and a recently viewed list.
- **Compare up to 3 phones** side by side. The best value in each row is highlighted, and you can show only the rows that differ.
- **Browse by category:** brand, budget or feature.

### Cart & orders
- Cart with quantity limits, "save for later" and a saved delivery address.
- Free delivery over ₹10,000, and order totals.
- **Order tracking:** Placed → Shipped → Delivered, with dates for each step. Customers can cancel before shipping or buy a past order again.
- Wishlist, with "move all to cart".

### Accounts
- Register and log in with validation, a password strength meter, a Caps Lock warning and "remember me".
- Passwords are stored as SHA-256 hashes (Web Crypto API), never as plain text.
- Protected routes redirect to login and return you to the page you wanted afterwards.
- Cart, wishlist and compare list are saved **separately for each account**.

### Admin dashboard
- **Orders:** stats (total orders, to ship, revenue), filter by status, search, and change an order's status.
- **Customer messages:** an inbox for the Contact form, with new/read/replied status, topic filter, search, a pre-filled email reply and delete.

### UI
- Light and dark theme, applied before the first paint so there's no flash.
- Responsive from phone to desktop.
- Accessible: semantic HTML, ARIA labels, keyboard support and live regions.

---

## 🛠 Tech stack

| Area       | Tools |
| ---------- | ----- |
| UI         | React 19, CSS (custom properties for theming) |
| State      | Redux Toolkit (slices, `createAsyncThunk`), React Redux |
| Routing    | React Router 7 (nested protected routes, URL search params) |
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
│   ├── store.js            # Redux store + per-account saving to localStorage
│   └── Router/             # routes, RequireAuth, RequireAdmin
├── Features/               # Redux slices: auth, cart, wishlist, compare; orders API
├── Component/              # pages and UI (Shop, ProductDetail, Cart, Compare, Orders, Admin, …)
├── Pages/                  # route-level wrappers
├── Data/Products/          # product catalogue, specs, brands
└── Assets/                 # images
```

### How the data layer works

`src/App/api.js` works like a small version of [json-server](https://github.com/typicode/json-server) that runs in the browser. The rest of the app calls it like a REST API:

```js
request("/orders?customer.email=demo%40mobstore.com&_sort=createdAt&_order=desc");
postJson("/orders", order);
patchJson(`/orders/${id}`, { status: "shipped" });
```

To move to a real backend later, you only need to change this one file, because every component already uses these REST-style calls.

> **Note:** this is a portfolio demo. Each visitor's data lives only in their own browser, and admin checks happen in the browser. A production store would do authentication and authorization on a server.

---

## ☁️ Deployment

The project is ready for **Vercel** or **Netlify**. `vercel.json` and `public/_redirects` send every URL to `index.html`, so refreshing any page works.

**Vercel:** push to GitHub → go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo → **Deploy**. The default settings work.

---

## 👤 Author

**Karthikeyaan**

<!-- Add your links: -->
<!-- GitHub: https://github.com/your-username · LinkedIn: https://linkedin.com/in/your-profile -->
