/* ============================================
   ProTrade - Real-Time Price Service
   Uses CoinGecko API for live crypto data
   ============================================ */

const PriceService = {
    // CoinGecko API configuration
    API_BASE: 'https://api.coingecko.com/api/v3',
    
    // Symbol mapping: Our symbols -> CoinGecko IDs
    SYMBOL_MAP: {
        'BTC': 'bitcoin',
        'ETH': 'ethereum',
        'SOL': 'solana',
        'DOGE': 'dogecoin',
        'AVAX': 'avalanche-2',
        'COIN': 'coinbase',
        'XAU': 'gold' // Not on CoinGecko
    },
    
    // Cache for price data
    cache: {},
    lastFetch: null,
    fetchInterval: 60000, // 1 minute between API calls
    
    // Initialize price service
    async init() {
        console.log('[PriceService] Initializing...');
        await this.fetchPrices();
        this.startRealtimeUpdates();
    },
    
    // Fetch prices from CoinGecko
    async fetchPrices() {
        try {
            const coinIds = Object.values(this.SYMBOL_MAP).filter(v => v !== 'gold');
            const ids = coinIds.join(',');
            
            const response = await fetch(
                `${this.API_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true`
            );
            
            if (!response.ok) throw new Error(`API error: ${response.status}`);
            
            const data = await response.json();
            
            // Update cache
            this.updateCache(data);
            this.lastFetch = Date.now();
            
            console.log('[PriceService] Prices updated from CoinGecko');
            return this.cache;
        } catch (error) {
            console.error('[PriceService] Fetch error:', error);
            return this.cache;
        }
    },
    
    // Update local cache with CoinGecko data
    updateCache(data) {
        // Update crypto prices from CoinGecko
        Object.entries(this.SYMBOL_MAP).forEach(([symbol, coinId]) => {
            if (data[coinId] && MARKET_DATA[symbol]) {
                const coinData = data[coinId];
                this.cache[symbol] = {
                    price: coinData.usd,
                    change24h: coinData.usd_24h_change || 0,
                    volume24h: coinData.usd_24h_vol || 0,
                    lastUpdated: Date.now()
                };
                
                // Update MARKET_DATA for UI
                MARKET_DATA[symbol].price = coinData.usd;
                MARKET_DATA[symbol].change = coinData.usd_24h_change || 0;
                MARKET_DATA[symbol].volume = this.formatVolume(coinData.usd_24h_vol);
            }
        });
        
        // Notify listeners
        this.notifyListeners();
    },
    
    // Format volume for display
    formatVolume(vol) {
        if (!vol) return 'N/A';
        if (vol >= 1e9) return `$${(vol / 1e9).toFixed(1)}B`;
        if (vol >= 1e6) return `$${(vol / 1e6).toFixed(1)}M`;
        if (vol >= 1e3) return `$${(vol / 1e3).toFixed(1)}K`;
        return `$${vol.toFixed(0)}`;
    },
    
    // Start simulated real-time updates
    startRealtimeUpdates() {
        // Fetch from API every minute
        setInterval(() => this.fetchPrices(), this.fetchInterval);
        
        // Simulated micro-updates every 5 seconds
        setInterval(() => this.simulatePriceUpdates(), 5000);
        
        console.log('[PriceService] Real-time updates started');
    },
    
    // Simulate small price fluctuations
    simulatePriceUpdates() {
        const symbols = ['BTC', 'ETH', 'SOL'];
        
        symbols.forEach(symbol => {
            if (MARKET_DATA[symbol]) {
                const currentPrice = MARKET_DATA[symbol].price;
                // Random fluctuation between -0.5% and +0.5%
                const fluctuation = (Math.random() - 0.5) * 0.01 * currentPrice;
                const newPrice = currentPrice + fluctuation;
                
                // Update MARKET_DATA
                MARKET_DATA[symbol].price = newPrice;
                
                // Update cache
                if (this.cache[symbol]) {
                    const change = this.cache[symbol].change24h;
                    this.cache[symbol].price = newPrice;
                    this.cache[symbol].lastUpdated = Date.now();
                }
            }
        });
        
        // Notify listeners
        this.notifyListeners();
    },
    
    // Listeners for price updates
    listeners: [],
    
    onPriceUpdate(callback) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(cb => cb !== callback);
        };
    },
    
    notifyListeners() {
        this.listeners.forEach(cb => {
            try {
                cb(this.cache);
            } catch (e) {
                console.error('[PriceService] Listener error:', e);
            }
        });
    },
    
    // Get current price
    getPrice(symbol) {
        return this.cache[symbol]?.price || MARKET_DATA[symbol]?.price || 0;
    },
    
    // Get 24h change
    getChange(symbol) {
        return this.cache[symbol]?.change24h || MARKET_DATA[symbol]?.change || 0;
    },
    
    // Manual refresh
    async refresh() {
        return this.fetchPrices();
    }
};

// ============================================
// UI UPDATE HELPERS
// ============================================

const PriceUI = {
    // Update price display elements
    updatePriceElement(elementId, symbol) {
        const el = document.getElementById(elementId);
        if (!el) return;
        
        const price = PriceService.getPrice(symbol);
        const change = PriceService.getChange(symbol);
        
        el.textContent = ProTrade.formatPrice(price);
        el.className = change >= 0 ? 'text-green font-semibold' : 'text-red font-semibold';
    },
    
    // Update all price elements on page
    updateAllPrices() {
        document.querySelectorAll('[data-price]').forEach(el => {
            const symbol = el.dataset.price;
            el.textContent = ProTrade.formatPrice(PriceService.getPrice(symbol));
        });
        
        document.querySelectorAll('[data-change]').forEach(el => {
            const symbol = el.dataset.change;
            const change = PriceService.getChange(symbol);
            const sign = change >= 0 ? '+' : '';
            el.textContent = `${sign}${change.toFixed(2)}%`;
            el.className = change >= 0 ? 'text-green' : 'text-red';
        });
    },
    
    // Initialize price update listeners
    init() {
        // Update UI when prices change
        PriceService.onPriceUpdate(() => {
            this.updateAllPrices();
        });
        
        // Initial update
        this.updateAllPrices();
    }
};

// ============================================
// AUTO-UPDATE PRICE DISPLAYS
// ============================================

// Extend ProTrade with price update capability
ProTrade = {
    ...ProTrade,
    
    updatePrices(prices) {
        if (!prices) return;
        
        // Update MARKET_DATA
        Object.keys(prices).forEach(symbol => {
            if (MARKET_DATA[symbol]) {
                MARKET_DATA[symbol].price = prices[symbol].price;
                MARKET_DATA[symbol].change = prices[symbol].change24h;
            }
        });
        
        // Update DOM elements
        this.refreshPriceDisplays();
    },
    
    refreshPriceDisplays() {
        // Update ticker
        document.querySelectorAll('[id^="tick-"]').forEach(el => {
            const symbol = el.id.replace('tick-', '');
            if (MARKET_DATA[symbol]) {
                el.textContent = ProTrade.formatPrice(MARKET_DATA[symbol].price);
            }
        });
        
        // Update table prices
        document.querySelectorAll('[id^="price-"]').forEach(el => {
            const symbol = el.id.replace('price-', '');
            if (MARKET_DATA[symbol]) {
                el.textContent = ProTrade.formatPrice(MARKET_DATA[symbol].price);
            }
        });
        
        // Update change indicators
        document.querySelectorAll('[id^="change-"]').forEach(el => {
            const symbol = el.id.replace('change-', '');
            if (MARKET_DATA[symbol]) {
                const change = MARKET_DATA[symbol].change;
                const sign = change >= 0 ? '+' : '';
                el.textContent = `${sign}${change.toFixed(2)}%`;
                el.className = change >= 0 ? 'text-green font-semibold' : 'text-red font-semibold';
            }
        });
    }
};

// Export
window.PriceService = PriceService;
window.PriceUI = PriceUI;
