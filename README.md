# LeakFinder — Subscription Spend Tracker

People silently lose ₹500–₹2,000 every month on forgotten subscriptions (OTT, apps, gym).
LeakFinder lists your subscriptions, marks the ones you rarely use or forgot about as a **leak**, and shows how much you would save by cancelling them.
Built for the 1-Month Core OJT (**Frontend Development Basics**), inspired by Rocket Money.

**Tech:** HTML, CSS, JavaScript, Bootstrap 5, Chart.js (for graphs). Data is saved in the browser with `localStorage`.

## Pages
| Page | File | What it does |
|------|------|--------------|
| 1. Login / Sign Up | `index.html` | Create an account or log in. |
| 2. Main page | `dashboard.html` | OTT platform banners with **Add Subscription**, a **popular subscriptions** drop-down, summary cards, the subscription table and the **Load Demo Data (.json)** button. |
| 3. Analytics | `analytics.html` | Doughnut chart of spend by category and a bar chart of each subscription's monthly cost (leaks in red). |

## Files
```text
LeakFinder/
├── index.html         Page 1: Login / Sign up
├── dashboard.html     Page 2: Main page
├── analytics.html     Page 3: Charts
├── css/styles.css     Custom styles
├── js/
│   ├── config.js      Lists: categories, billing cycles, statuses, OTT platforms, popular subscriptions
│   ├── common.js      Shared helpers: localStorage, login session, calculations, navbar
│   ├── login.js       Page 1 logic
│   ├── dashboard.js   Page 2 logic
│   └── analytics.js   Page 3 logic
└── sample-data.json   Demo data
```

## How it works
- **Login:** users are saved in `localStorage` (`lf_users`). The logged-in user is saved as `lf_current_user`. Dashboard and Analytics call `requireLogin()` and go back to the login page if no one is logged in. *(Demo only. A real app would check passwords on a server.)*
- **Subscriptions:** each user's list is saved under `lf_subs_<email>`.
- **Monthly cost** = amount ÷ months in the billing cycle (Monthly 1, Quarterly 3, Yearly 12).
- **Leak** = any subscription whose status is "Rarely Used" or "Forgotten".
- **Load Demo Data (.json)** reads `sample-data.json` with `fetch()`.

## Run it
`fetch()` does not work when the HTML file is opened by double-clicking it, so use **VS Code Live Server** or the deployed site.

## Adding more features later
- **New OTT banner / popular subscription / category:** add one line in `js/config.js`.
- **New billing cycle** (e.g. Half-yearly): add `"Half-yearly": 6` to `BILLING_CYCLES`.
- **New chart:** add a `<canvas>` in `analytics.html` and a `drawXxxChart()` function in `analytics.js`.
- **New page:** create `newpage.html`, load `config.js` + `common.js`, call `requireLogin()` and `renderNavbar("newpage")`, then add a link in `renderNavbar()` in `common.js`.
- **Ideas for week 3:** edit a subscription, search/filter, export to CSV, renewal reminders.
