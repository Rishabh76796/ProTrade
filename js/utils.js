/* ============================================
   ProTrade - Shared JS Utilities
   ============================================ */

// ---- Market Data (Simulated) ----
const MARKET_DATA = {
  BTC:  { name: 'Bitcoin',       price: 64231.50, change: 2.45,  icon: 'B', class: 'btc',  volume: '$35.2B', mcap: '$1.26T', supply: '19.72M BTC', maxSupply: '21M BTC',  high52: '$73,750.00', low52: '$24,900.00', type: 'Crypto'  },
  ETH:  { name: 'Ethereum',      price: 3421.12,  change: -0.82, icon: 'E', class: 'eth',  volume: '$12.8B', mcap: '$418.5B', supply: '120M ETH',  maxSupply: '∞',        high52: '$4,891.70', low52: '$1,550.00',  type: 'Crypto'  },
  SOL:  { name: 'Solana',        price: 142.45,   change: -6.4,  icon: 'S', class: 'sol',  volume: '$4.1B',  mcap: '$61.2B',  supply: '430M SOL',  maxSupply: '∞',        high52: '$260.00',   low52: '$8.72',      type: 'Crypto'  },
  AAPL: { name: 'Apple Inc.',    price: 182.31,   change: 1.45,  icon: 'A', class: 'aapl', volume: '$5.1B',  mcap: '$2.82T',  supply: '15.6B',     maxSupply: 'N/A',      high52: '$198.23',   low52: '$124.17',    type: 'Stocks'  },
  TSLA: { name: 'Tesla, Inc.',   price: 193.57,   change: 2.31,  icon: 'T', class: 'tsla', volume: '$8.4B',  mcap: '$612.4B', supply: '3.18B',     maxSupply: 'N/A',      high52: '$299.29',   low52: '$101.81',    type: 'Stocks'  },
  NVDA: { name: 'NVIDIA Corp.',  price: 726.13,   change: 8.2,   icon: 'N', class: 'nvda', volume: '$22.4B', mcap: '$1.79T',  supply: '2.47B',     maxSupply: 'N/A',      high52: '$974.00',   low52: '$222.97',    type: 'Stocks'  },
  EURUSD:{ name: 'EUR / USD',   price: 1.0824,   change: 0.00,  icon: '€', class: 'eur',  volume: 'N/A',    mcap: 'N/A',     supply: 'N/A',       maxSupply: 'N/A',      high52: '$1.13',     low52: '$1.03',      type: 'Forex'   },
  DOGE: { name: 'Dogecoin',      price: 0.081,    change: -6.4,  icon: 'D', class: 'default', volume: '$1.2B', mcap: '$11.5B', supply: '143B DOGE', maxSupply: '∞',       high52: '$0.22',     low52: '$0.055',     type: 'Crypto'  },
  PYPL: { name: 'PayPal Holdings',price: 58.12,   change: -11.2, icon: 'P', class: 'default', volume: '$2.1B', mcap: '$61.4B', supply: '1.06B',    maxSupply: 'N/A',      high52: '$98.71',    low52: '$50.25',     type: 'Stocks'  },
  AVAX: { name: 'Avalanche',     price: 38.90,    change: 5.7,   icon: 'A', class: 'default', volume: '$780M', mcap: '$15.8B', supply: '406M AVAX',maxSupply: '720M',     high52: '$62.77',    low52: '$9.34',      type: 'Crypto'  },
  XAU:  { name: 'Gold Ounce',    price: 2384.10,  change: 0.0,   icon: 'G', class: 'default', volume: '$3.2B', mcap: 'N/A',   supply: 'N/A',       maxSupply: 'N/A',      high52: '$2,431.00', low52: '$1,810.00',  type: 'Commodities' },
  COIN: { name: 'Coinbase',      price: 212.80,   change: -4.2,  icon: 'C', class: 'default', volume: '$1.8B', mcap: '$53.2B', supply: '250M',     maxSupply: 'N/A',      high52: '$283.89',   low52: '$51.38',     type: 'Stocks'  }
};

const NEWS_DATA = [
  {
    id: 1, featured: true,
    impact: 'HIGH IMPACT',
    source: 'Bloomberg', time: '4m ago',
    title: 'Federal Reserve Signals Potential for Rate Adjustments as Inflation Cools More Rapidly Than Projected',
    summary: 'Market participants are recalibrating their expectations for September after the latest FOMC...',
    sentiment: 'BULLISH', sentimentClass: 'news-tag-green',
    tags: ['#Macro', '#InterestRates'], category: 'Macro',
    imageEmoji: '📊'
  },
  {
    id: 2, featured: false,
    impact: null,
    source: 'CoinTelegraph', time: '15m ago',
    title: 'Ethereum ETF Net Inflows Hit Record High as Institutional Demand Surges',
    summary: '',
    sentiment: null,
    tags: ['#Crypto', '#ETH'], category: 'Crypto',
    imageEmoji: '🪙'
  },
  {
    id: 3, featured: false,
    source: 'Reuters', time: '42m ago',
    title: 'NVIDIA Shares Face Volatility Ahead of Q3 Earnings Call: What Analysts Expect',
    summary: '',
    sentiment: null,
    tags: ['#Stocks', '#Tech'], category: 'Stocks',
    imageEmoji: '💻'
  },
  {
    id: 4, featured: false,
    source: 'MarketWatch', time: '1h ago',
    title: 'Yen Strengthens as Bank of Japan Discusses Potential Policy Normalization',
    summary: '',
    sentiment: null,
    tags: ['#Forex', '#JPY'], category: 'Forex',
    imageEmoji: '🏦'
  },
  {
    id: 5, featured: false,
    source: 'Bloomberg', time: '2h ago',
    title: 'Bitcoin Breaks Above $65,000 Resistance Level as Spot ETF Inflows Continue',
    summary: '',
    sentiment: 'BULLISH', sentimentClass: 'news-tag-green',
    tags: ['#Crypto', '#BTC'], category: 'Crypto',
    imageEmoji: '₿'
  },
  {
    id: 6, featured: false,
    source: 'Reuters', time: '3h ago',
    title: 'Global Equities Mixed as Tech Sector Weighs on US Markets, Europe Rises',
    summary: '',
    sentiment: 'NEUTRAL', sentimentClass: 'news-tag-gray',
    tags: ['#Stocks', '#Macro'], category: 'Stocks',
    imageEmoji: '📈'
  }
];

// ---- Utilities ----
const ProTrade = {
  // Format large numbers
  formatPrice(num, digits = 2) {
    if (num >= 1000) return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (num >= 1) return '$' + num.toFixed(digits);
    return '$' + num.toFixed(4);
  },
  formatChange(pct) {
    const sign = pct >= 0 ? '+' : '';
    return `${sign}${pct.toFixed(2)}%`;
  },
  formatLargeNum(str) { return str; },
  changeClass(pct) { return pct >= 0 ? 'text-green' : 'text-red'; },
  changeSign(pct) { return pct >= 0 ? '↑' : '↓'; },

  // Generate candlestick data
  generateCandles(count = 60, basePrice = 64000, volatility = 800) {
    const candles = [];
    let price = basePrice;
    const now = Date.now();
    for (let i = 0; i < count; i++) {
      const open = price;
      const change = (Math.random() - 0.48) * volatility;
      const close = Math.max(open + change, open * 0.9);
      const high = Math.max(open, close) + Math.random() * volatility * 0.4;
      const low = Math.min(open, close) - Math.random() * volatility * 0.4;
      const volume = Math.random() * 1000 + 200;
      candles.push({ open, high, low, close, volume, time: now - (count - i) * 3600000 });
      price = close;
    }
    return candles;
  },

  // Generate line data (smooth)
  generateLine(count = 60, basePrice = 64000, volatility = 800) {
    const data = [];
    let price = basePrice;
    for (let i = 0; i < count; i++) {
      price += (Math.random() - 0.48) * volatility;
      price = Math.max(price, basePrice * 0.7);
      data.push(price);
    }
    return data;
  },

  // Get current active page
  activePage() { return window.location.pathname.split('/').pop() || 'markets.html'; },
};

// ---- Chart Drawing ----
const ChartDraw = {
  // Draw candlestick chart on a canvas
  drawCandles(canvas, data, options = {}) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    const H = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, W, H);

    const padL = 8, padR = 60, padT = 20, padB = 40;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    const prices = data.flatMap(c => [c.high, c.low]);
    const minP = Math.min(...prices);
    const maxP = Math.max(...prices);
    const range = maxP - minP || 1;

    const scaleY = p => padT + chartH - ((p - minP) / range) * chartH;
    const candleW = Math.max(2, (chartW / data.length) * 0.65);
    const gap = chartW / data.length;

    // Grid lines
    ctx.strokeStyle = 'rgba(50,50,60,0.8)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (chartH / 4) * i;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      const price = maxP - (range / 4) * i;
      ctx.fillStyle = 'rgba(144,144,168,0.7)';
      ctx.font = `${10 * (window.devicePixelRatio||1)}px JetBrains Mono, monospace`;
      ctx.textAlign = 'left';
      ctx.fillText('$' + price.toLocaleString('en-US', {maximumFractionDigits: 0}), W - padR + 5, y + 4);
    }

    // Volume bars
    const maxVol = Math.max(...data.map(c => c.volume));
    data.forEach((c, i) => {
      const x = padL + i * gap + gap / 2;
      const volH = (c.volume / maxVol) * chartH * 0.2;
      ctx.fillStyle = c.close >= c.open ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)';
      ctx.fillRect(x - candleW / 2, H - padB - volH, candleW, volH);
    });

    // Candles
    data.forEach((c, i) => {
      const x = padL + i * gap + gap / 2;
      const bullish = c.close >= c.open;
      const color = bullish ? '#22c55e' : '#ef4444';
      const openY = scaleY(c.open), closeY = scaleY(c.close);
      const highY = scaleY(c.high), lowY = scaleY(c.low);

      // Wick
      ctx.strokeStyle = color;
      ctx.lineWidth = 1 * (window.devicePixelRatio || 1);
      ctx.beginPath();
      ctx.moveTo(x, highY); ctx.lineTo(x, Math.min(openY, closeY));
      ctx.moveTo(x, Math.max(openY, closeY)); ctx.lineTo(x, lowY);
      ctx.stroke();

      // Body
      const bodyH = Math.max(1, Math.abs(openY - closeY));
      ctx.fillStyle = color;
      ctx.fillRect(x - candleW / 2, Math.min(openY, closeY), candleW, bodyH);
    });

    // Last price line
    const lastPrice = data[data.length - 1].close;
    const lastY = scaleY(lastPrice);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,107,43,0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(padL, lastY); ctx.lineTo(W - padR, lastY); ctx.stroke();
    ctx.setLineDash([]);

    // Price tag
    ctx.fillStyle = '#ff6b2b';
    ctx.fillRect(W - padR + 2, lastY - 9, padR - 2, 18);
    ctx.fillStyle = 'white';
    ctx.font = `bold ${10 * (window.devicePixelRatio||1)}px JetBrains Mono, monospace`;
    ctx.textAlign = 'center';
    ctx.fillText('$' + Math.round(lastPrice).toLocaleString(), W - padR + padR/2, lastY + 4);
  },

  // Draw line chart
  drawLine(canvas, data, color = '#ff6b2b', fillGradient = true) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    const H = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, W, H);

    if (!data || data.length < 2) return;

    const padL = 8, padR = 8, padT = 10, padB = 10;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;

    const minP = Math.min(...data);
    const maxP = Math.max(...data);
    const range = maxP - minP || 1;

    const scaleX = i => padL + (i / (data.length - 1)) * chartW;
    const scaleY = p => padT + chartH - ((p - minP) / range) * chartH;

    // Gradient fill
    if (fillGradient) {
      const grad = ctx.createLinearGradient(0, padT, 0, H - padB);
      const c = color;
      grad.addColorStop(0, c.replace(')', ', 0.25)').replace('rgb', 'rgba'));
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.moveTo(scaleX(0), scaleY(data[0]));
      data.forEach((p, i) => { if (i > 0) ctx.lineTo(scaleX(i), scaleY(p)); });
      ctx.lineTo(scaleX(data.length - 1), H - padB);
      ctx.lineTo(scaleX(0), H - padB);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Line
    ctx.beginPath();
    ctx.moveTo(scaleX(0), scaleY(data[0]));
    data.forEach((p, i) => { if (i > 0) ctx.lineTo(scaleX(i), scaleY(p)); });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2 * (window.devicePixelRatio || 1);
    ctx.lineJoin = 'round';
    ctx.stroke();
  },

  // Mini spark line
  drawSpark(canvas, data, color) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.offsetWidth * (window.devicePixelRatio || 1);
    const H = canvas.height = canvas.offsetHeight * (window.devicePixelRatio || 1);
    ctx.clearRect(0, 0, W, H);
    if (!data || data.length < 2) return;
    const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
    const sx = i => (i / (data.length - 1)) * W;
    const sy = p => H - ((p - min) / range) * H;
    ctx.beginPath();
    data.forEach((p, i) => i === 0 ? ctx.moveTo(sx(i), sy(p)) : ctx.lineTo(sx(i), sy(p)));
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5 * (window.devicePixelRatio || 1);
    ctx.lineJoin = 'round';
    ctx.stroke();
  },

  // Draw semicircle gauge
  drawGauge(canvas, value, label, colorFrom, colorTo) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.width = canvas.offsetWidth * dpr;
    const H = canvas.height = canvas.offsetHeight * dpr;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.9;
    const r = Math.min(W * 0.42, H * 0.82);

    // Track
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0, false);
    ctx.strokeStyle = 'rgba(50,50,70,0.8)';
    ctx.lineWidth = 14 * dpr;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Value arc
    const angle = Math.PI + (value / 100) * Math.PI;
    const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
    grad.addColorStop(0, colorFrom);
    grad.addColorStop(1, colorTo);
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, angle, false);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 14 * dpr;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Needle
    const needleAngle = Math.PI + (value / 100) * Math.PI;
    const nx = cx + r * Math.cos(needleAngle);
    const ny = cy + r * Math.sin(needleAngle);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2 * dpr;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 5 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
};

// ---- Live Price Simulation ----
let priceIntervals = {};
function simulateLivePrices(callback, interval = 2000) {
  const id = setInterval(() => {
    const updates = {};
    Object.keys(MARKET_DATA).forEach(sym => {
      const d = MARKET_DATA[sym];
      const nudge = (Math.random() - 0.5) * d.price * 0.002;
      d.price = Math.max(d.price + nudge, 0.001);
      updates[sym] = { price: d.price, change: d.change + (Math.random() - 0.5) * 0.1 };
    });
    callback(updates);
  }, interval);
  return id;
}

// ---- DOM Helpers ----
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

async function renderNavbarAvatar() {
  if (typeof sb === 'undefined') return;
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return;
  const user = session.user;
  const avatarEls = $$('.navbar-avatar');
  const initial = user.user_metadata?.display_name ? user.user_metadata.display_name[0] : (user.email ? user.email[0] : 'U');
  avatarEls.forEach(el => { el.textContent = initial.toUpperCase(); });
}

function setupDropdown(toggleEl, menuEl) {
  if (!toggleEl || !menuEl) return;
  toggleEl.addEventListener('click', e => {
    e.stopPropagation();
    menuEl.classList.toggle('open');
  });
  document.addEventListener('click', () => menuEl.classList.remove('open'));
}

function setupSearch(inputEl, resultsEl, onSelect) {
  if (!inputEl || !resultsEl) return;
  inputEl.addEventListener('input', () => {
    const q = inputEl.value.trim().toLowerCase();
    if (q.length < 1) { resultsEl.classList.remove('open'); resultsEl.innerHTML = ''; return; }
    const matches = Object.entries(MARKET_DATA).filter(([sym, d]) =>
      sym.toLowerCase().includes(q) || d.name.toLowerCase().includes(q)
    ).slice(0, 6);
    if (!matches.length) { resultsEl.classList.remove('open'); return; }
    resultsEl.innerHTML = matches.map(([sym, d]) => `
      <div class="search-result-item" data-sym="${sym}">
        <div class="asset-icon asset-icon-${d.class}">${d.icon}</div>
        <div>
          <div class="search-result-name">${sym}</div>
          <div class="search-result-sub">${d.name}</div>
        </div>
        <div class="ml-auto font-mono text-sm">${ProTrade.formatPrice(d.price)}</div>
      </div>
    `).join('');
    resultsEl.classList.add('open');
    $$('.search-result-item', resultsEl).forEach(el => {
      el.addEventListener('click', () => {
        onSelect(el.dataset.sym);
        inputEl.value = '';
        resultsEl.classList.remove('open');
      });
    });
  });
  document.addEventListener('click', e => {
    if (!inputEl.contains(e.target) && !resultsEl.contains(e.target))
      resultsEl.classList.remove('open');
  });
}

// Export
window.MARKET_DATA = MARKET_DATA;
window.NEWS_DATA = NEWS_DATA;
window.ProTrade = ProTrade;
window.ChartDraw = ChartDraw;
window.simulateLivePrices = simulateLivePrices;
window.$ = $;
window.$$ = $$;
window.renderNavbarAvatar = renderNavbarAvatar;
window.setupDropdown = setupDropdown;
window.setupSearch = setupSearch;
