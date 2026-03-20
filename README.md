# ProTrade - Professional Trading Platform

A modern trading platform for crypto, stocks, forex, and commodities with real-time data, watchlists, and portfolio management.

## Features

- **Markets Dashboard** - View all assets with real-time prices and charts
- **Trading Interface** - Buy/sell with interactive charts and order placement
- **Portfolio Management** - Track your positions and P&L
- **Watchlists** - Save favorite assets for quick access
- **Price Alerts** - Get notified when prices hit targets
- **News Feed** - Latest market news and analysis
- **Admin Panel** - Platform analytics and user management

## Tech Stack

- **Frontend:** Vanilla JavaScript, HTML, CSS
- **Backend:** Supabase (Auth, Database, Realtime)
- **Charts:** Custom Canvas-based charting
- **Icons:** SVG icons

## Getting Started

### Prerequisites

- Node.js (for development server)
- Supabase account

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env.local` and add your Supabase credentials
3. Run the SQL schema in your Supabase dashboard
4. Start the development server:

```bash
npm install
npx serve . -p 3000
```

5. Open http://localhost:3000

## Supabase Setup

1. Create a project at https://supabase.com
2. Run the SQL from `supabase/schema.sql` in the SQL Editor
3. For admin features, run `supabase/admin-schema.sql`
4. Copy your API keys to `.env.local`

## Project Structure

```
ProTrade/
├── index.html          # Landing/redirect page
├── login.html          # Authentication
├── markets.html        # Markets dashboard
├── trade.html         # Trading interface
├── portfolio.html      # Portfolio management
├── news.html          # News feed
├── charts.html         # Chart viewer
├── admin.html          # Admin dashboard
├── admin-users.html   # User management
├── admin-trades.html   # Trade viewer
├── admin-analytics.html # Analytics
├── styles/
│   ├── main.css       # Main styles
│   └── admin.css      # Admin panel styles
├── js/
│   ├── supabase.js    # Supabase client
│   ├── admin.js       # Admin functions
│   ├── user-profile.js # User profile helpers
│   └── utils.js       # Utilities & market data
└── supabase/
    ├── schema.sql     # Database schema
    └── admin-schema.sql # Admin features
```

## Admin Panel

Access the admin panel at `/admin.html` (requires admin account).

Credentials format:
- Email: `admin@protrade.com`
- Password: Set during setup

## License

MIT
