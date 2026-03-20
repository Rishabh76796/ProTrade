# ProTrade Workspace Instructions

## Project Overview

**ProTrade** is a professional trading platform web application. Users can view market data (stocks, crypto, forex, commodities), manage their portfolio, read news, view charts, and execute trades.

**Tech Stack:**
- **Frontend:** Vanilla HTML, CSS (custom design system), JavaScript (no framework)
- **Backend:** Supabase (authentication, database)
- **Deployment:** Vercel (uses `serve.json` for rewrites)
- **Additional:** Chart.js or similar for market visualizations

## Architecture & File Organization

```
ProTrade/
├── *.html              # Page files (index, login, markets, portfolio, news, charts, trade)
├── js/
│   ├── supabase.js     # Supabase client initialization & auth helpers
│   └── utils.js        # Shared utilities, market data, news data (mostly static)
├── styles/
│   └── main.css        # Design system with CSS variables, dark theme
├── assets/             # Images, icons, etc.
├── serve.json          # Vercel deployment config
└── instruction.md      # User guide (not for AI, ignore)
```

## Key Files & Their Roles

| File | Purpose |
|------|---------|
| `index.html` | Entry point; redirects to login or markets based on auth state |
| `login.html` | Authentication page; uses `SupaAuth` helpers |
| `markets.html` | Main dashboard; displays market data with filters/sorting |
| `portfolio.html` | User's holdings; shows balances, returns, watchlist |
| `news.html` | Market news feed; tagged by category/impact |
| `trade.html` | Trading interface; buy/sell functionality |
| `charts.html` | Interactive market charts and technical analysis |
| `js/supabase.js` | Client setup + auth (signUp, signIn, signOut, getSession, getUser) |
| `js/utils.js` | Market data store, news data, shared DOM helpers |
| `styles/main.css` | Global styles; defines 50+ CSS variables (colors, spacing, shadows) |

## Design System & Theming

**Color Palette:**
- Primary: `--orange: #ff6b2b` (accent)
- Dark backgrounds: `--bg-primary: #0d0d0f`, `--bg-card: #1a1a1e`
- Status: Green (`--green: #22c55e`), Red (`--red: #ef4444`), Blue (`--blue: #3b82f6`)

**Type:**
- Font: Inter (weights 300–800) for UI, JetBrains Mono for data
- CSS Variables: 20+ color vars, spacing, radius, shadow presets

**Common Patterns:**
- Always use CSS variables for colors/sizing (avoid hardcoded hex)
- Cards use `.bg-card` + shadow (`--shadow-sm`, `--shadow-md`)
- Navbar height: `--navbar-height: 60px`; Sidebar: `--sidebar-width: 220px`

## Authentication & Backend Flow

**Auth Helpers** (`supabase.js`):
- `SupaAuth.signUp(email, password, displayName)` → creates user with custom metadata
- `SupaAuth.signIn(email, password)` → logs in, sets session
- `SupaAuth.signOut()` → logs out, redirects to login
- `SupaAuth.getSession()` → returns current session or null
- `SupaAuth.getUser()` → returns current user object

**Database Tables** (from code hints):
- `users` — email, display_name, balance, portfolio
- `watchlist` — user_id, symbol, added_at
- `trades` — user_id, symbol, qty, price, side (buy/sell), date
- `market_data` (reference) — symbol, price, change, volume, etc.

**Key Pattern:** Every auth check should use `await SupaAuth.getSession()` to verify user before allowing actions.

## Data & Market Data

**Market Data** (`utils.js` → `MARKET_DATA` object):
```javascript
const MARKET_DATA = {
  BTC: { name: 'Bitcoin', price: 64231.50, change: 2.45, type: 'Crypto', ... },
  ETH: { name: 'Ethereum', price: 3421.12, change: -0.82, type: 'Crypto', ... },
  AAPL: { name: 'Apple Inc.', price: 182.31, change: 1.45, type: 'Stocks', ... },
  // ... 10+ more assets including forex, commodities
};
```

**News Data** (`utils.js` → `NEWS_DATA` array):
```javascript
{ id, featured, impact, source, time, title, summary, sentiment, tags, category, imageEmoji }
```

**Common Operations:**
- Filter by asset type: crypto/stocks/forex/commodities
- Sort by change % (price movers)
- Calculate portfolio totals: sum holdings × price
- Format large numbers: `$1.26T`, `$35.2B`, `19.72M` (use locale formatting or custom helpers)

## Common Development Tasks

### Adding a new page
1. Create `newpage.html` with the same structure (navbar, sidebar, main content)
2. Import `supabase.js` and `utils.js` in `<script>` tags
3. Add rewrite to `serve.json` if needed
4. Use CSS variables from `main.css` for consistent styling
5. Protect routes: verify auth with `await SupaAuth.getSession()`

### Styling UI components
1. Use CSS variables for colors: `background: var(--bg-card);`
2. Add hover states: `background: var(--bg-hover);`
3. Borders: `border: 1px solid var(--border);`
4. Text: `color: var(--text-primary);` or `--text-secondary` (muted)
5. Shadows: `box-shadow: var(--shadow-md);`

### Fetching/updating data
1. Use Supabase client: `const { data, error } = await sb.from('table').select().eq('id', val);`
2. Insert: `await sb.from('trades').insert([{ user_id, symbol, qty, ... }]);`
3. Always check `error` and optionally `data`
4. Update UI after successful mutation

### Adding authentication
1. Import `supabase.js`
2. Call `SupaAuth.signIn()` or `SupaAuth.signUp()` with email, password
3. Handle errors (user exists, wrong password, etc.)
4. Redirect on success (e.g., `window.location.href = 'markets.html'`)

## Conventions

- **Naming:** Assets use uppercase (BTC, ETH); functions are camelCase (`removeFromWatchlist`)
- **Comments:** Use `/* ---- Section Name ---- */` for file sections
- **Error Handling:** Always catch and display auth/DB errors to user (toast, modal, or alert)
- **Performance:** Limit data fetches; cache market data in memory where possible
- **Responsiveness:** Use CSS media queries (`@media (max-width: 768px)`) for mobile views

## Deployment

**Vercel rewrites** (`serve.json`):
- `/asset/**` → `trade.html` (asset detail page)
- `/trade/**` → `trade.html` (trading interface)
- `/markets` → `markets.html`
- `/portfolio` → `portfolio.html`
- `/news` → `news.html`
- `/charts` → `charts.html`

**Deploy:** Push to GitHub → Vercel auto-builds and deploys.

## Common Pitfalls

1. **Forgot to import supabase.js** → `sb` undefined error. Always add `<script src="js/supabase.js"></script>`
2. **Hardcoding colors** → Not using CSS variables. Use vars for consistency and dark mode support.
3. **Not checking auth** → Users can bypass login. Always start pages with `const session = await SupaAuth.getSession();` and redirect if null.
4. **Blocking data fetches** → Await Supabase calls and show loading state to users.
5. **Mixing unit types** → Use consistent spacing (use CSS vars like `--radius-md`) and sizing.

---

**Questions?** Refer to `instruction.md` for user guide. For tech questions, check `supabase.js` for auth details and `main.css` for available variables.
