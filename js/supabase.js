/* ============================================
   ProTrade — Supabase Client & DB Helpers
   ============================================
   Project: ugbrcafhthzmguqbfqop
   URL:     https://ugbrcafhthzmguqbfqop.supabase.co
*/

// Production Supabase Configuration
const SUPABASE_URL = 'https://ugbrcafhthzmguqbfqop.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVnYnJjYWZodGh6bWd1cWJmcW9wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4MTExNjAsImV4cCI6MjA4OTM4NzE2MH0.2C-aMilSx0T-hy8mPmcYxes6pqH2g056oCl5trpn69Y';

// Initialize client (supabase-js must be loaded via CDN before this)
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log(`ProTrade connected to Supabase: ${SUPABASE_URL}`);

// ============================================================
// AUTH HELPERS
// ============================================================

const SupaAuth = {
  async signUp(email, password, displayName) {
    const { data, error } = await sb.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } }
    });
    if (error) throw error;
    return data;
  },

  async signIn(email, password) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signOut() {
    const { error } = await sb.auth.signOut();
    if (error) throw error;
    window.location.href = 'login.html';
  },

  async getSession() {
    const { data: { session } } = await sb.auth.getSession();
    return session;
  },

  async getUser() {
    const { data: { user } } = await sb.auth.getUser();
    return user;
  },

  async getProfile() {
    const session = await this.getSession();
    if (!session?.user) return null;
    return await SupaProfiles.fetch(session.user.id);
  },

  // Enforce login - redirects with current path preserved for after-login return
  async requireAuth() {
    const session = await this.getSession();
    if (!session) {
      const currentUrl = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `login.html?redirect_to=${currentUrl}`;
      return null;
    }
    return session.user;
  },

  // Listen to auth state changes
  onAuthChange(callback) {
    return sb.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
  },

  async signInWithGoogle() {
    // Preserve any redirect_to param the current page has
    const urlP = new URLSearchParams(window.location.search);
    const redirectToPath = urlP.get('redirect_to') || 'markets.html';
    
    const { data, error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + window.location.pathname.replace('login.html', redirectToPath)
      }
    });
    if (error) throw error;
    return data;
  },

  async isAdmin() {
    const session = await this.getSession();
    if (!session?.user) return false;
    const profile = await SupaProfiles.fetch(session.user.id);
    return profile?.is_admin === true;
  }
};

// ============================================================
// PROFILES
// ============================================================

const SupaProfiles = {
  async fetch(userId) {
    const { data, error } = await sb
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async upsert(userId, updates) {
    const { data, error } = await sb
      .from('profiles')
      .upsert({ id: userId, ...updates, updated_at: new Date().toISOString() })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateBuyingPower(userId, newAmount) {
    const { data, error } = await sb
      .from('profiles')
      .update({ buying_power: newAmount, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================
// WATCHLIST
// ============================================================

const SupaWatchlist = {
  async fetch(userId) {
    const { data, error } = await sb
      .from('watchlist')
      .select('symbol, added_at')
      .eq('user_id', userId)
      .order('added_at', { ascending: true });
    if (error) throw error;
    return data || [];
  },

  async add(userId, symbol) {
    const { data, error } = await sb
      .from('watchlist')
      .insert({ user_id: userId, symbol })
      .select()
      .single();
    if (error && error.code !== '23505') throw error; // ignore duplicate
    return data;
  },

  async remove(userId, symbol) {
    const { error } = await sb
      .from('watchlist')
      .delete()
      .eq('user_id', userId)
      .eq('symbol', symbol);
    if (error) throw error;
  },

  async symbols(userId) {
    const rows = await this.fetch(userId);
    return rows.map(r => r.symbol);
  }
};

// ============================================================
// ORDERS
// ============================================================

const SupaOrders = {
  async create(userId, { symbol, side, orderType, amountUsd, quantity, priceAtOrder }) {
    const { data, error } = await sb
      .from('orders')
      .insert({
        user_id: userId,
        symbol,
        side,
        order_type: orderType || 'market',
        amount_usd: amountUsd,
        quantity,
        price_at_order: priceAtOrder,
        status: 'filled'
      })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async fetch(userId, limit = 20) {
    const { data, error } = await sb
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  },

  async fetchBySymbol(userId, symbol) {
    const { data, error } = await sb
      .from('orders')
      .select('*')
      .eq('user_id', userId)
      .eq('symbol', symbol)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  }
};

// ============================================================
// PORTFOLIO POSITIONS
// ============================================================

const SupaPortfolio = {
  async fetch(userId) {
    const { data, error } = await sb
      .from('portfolio_positions')
      .select('*')
      .eq('user_id', userId)
      .gt('quantity', 0)
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  // Upsert position after a trade
  async upsertAfterOrder(userId, { symbol, side, quantity, priceAtOrder }) {
    // Fetch existing position
    const { data: existing } = await sb
      .from('portfolio_positions')
      .select('*')
      .eq('user_id', userId)
      .eq('symbol', symbol)
      .single();

    let newQty, newAvgCost;
    if (existing) {
      if (side === 'buy') {
        const totalCost = (existing.quantity * existing.avg_cost) + (quantity * priceAtOrder);
        newQty = existing.quantity + quantity;
        newAvgCost = newQty > 0 ? totalCost / newQty : 0;
      } else {
        // sell
        newQty = Math.max(0, existing.quantity - quantity);
        newAvgCost = existing.avg_cost;
      }
    } else {
      newQty = side === 'buy' ? quantity : 0;
      newAvgCost = priceAtOrder;
    }

    if (newQty === 0) {
      // Remove the position
      await sb.from('portfolio_positions').delete()
        .eq('user_id', userId).eq('symbol', symbol);
      return null;
    }

    const { data, error } = await sb
      .from('portfolio_positions')
      .upsert({
        user_id: userId,
        symbol,
        quantity: newQty,
        avg_cost: newAvgCost,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,symbol' })
      .select()
      .single();
    if (error) throw error;
    return data;
  }
};

// ============================================================
// PRICE ALERTS
// ============================================================

const SupaAlerts = {
  async fetch(userId) {
    const { data, error } = await sb
      .from('price_alerts')
      .select('*')
      .eq('user_id', userId)
      .eq('triggered', false)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },

  async create(userId, { symbol, targetPrice, direction }) {
    const { data, error } = await sb
      .from('price_alerts')
      .insert({ user_id: userId, symbol, target_price: targetPrice, direction })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async markTriggered(alertId) {
    const { error } = await sb
      .from('price_alerts')
      .update({ triggered: true })
      .eq('id', alertId);
    if (error) throw error;
  },

  async delete(alertId) {
    const { error } = await sb
      .from('price_alerts')
      .delete()
      .eq('id', alertId);
    if (error) throw error;
  }
};

// ============================================================
// REALTIME SUBSCRIPTIONS
// ============================================================

const SupaRealtime = {
  // Subscribe to watchlist changes for a user
  subscribeWatchlist(userId, onChange) {
    return sb
      .channel(`watchlist:${userId}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'watchlist',
        filter: `user_id=eq.${userId}`
      }, onChange)
      .subscribe();
  },

  // Subscribe to portfolio changes
  subscribePortfolio(userId, onChange) {
    return sb
      .channel(`portfolio:${userId}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'portfolio_positions',
        filter: `user_id=eq.${userId}`
      }, onChange)
      .subscribe();
  },

  unsubscribe(channel) {
    if (channel) sb.removeChannel(channel);
  }
};

// Export to window
window.sb = sb;
window.SupaAuth = SupaAuth;
window.SupaProfiles = SupaProfiles;
window.SupaWatchlist = SupaWatchlist;
window.SupaOrders = SupaOrders;
window.SupaPortfolio = SupaPortfolio;
window.SupaAlerts = SupaAlerts;
window.SupaRealtime = SupaRealtime;
