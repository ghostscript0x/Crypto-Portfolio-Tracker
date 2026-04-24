# 🎭 GhostScript Portfolio Tracker

A next-generation Web3 portfolio dashboard built with React, ethers.js, and Chart.js. Track your ERC-20 token balances, fetch real-time prices from CoinGecko, and visualize your portfolio allocation with beautiful charts.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-blue)
![ethers.js](https://img.shields.io/badge/ethers.js-6.9-purple)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4-pink)

## ✨ Features

- **MetaMask Integration** - One-click wallet connection with auto-reconnect
- **Multi-Token Support** - ETH + 6 popular ERC-20 tokens (WETH, USDC, USDT, DAI, LINK, UNI)
- **Real-Time Prices** - Live price data from CoinGecko API
- **Portfolio Analytics** - Total value calculation with per-token breakdown
- **Interactive Charts** - Pie chart (allocation) + Bar chart (balances)
- **Search & Filter** - Find tokens quickly by name or symbol
- **Refesh Data** - Manual refresh button to reload balances
- **Dark Mode UI** - Sleek dark theme with glassmorphism effects
- **Responsive Design** - Works on desktop and mobile

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MetaMask browser extension installed

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Opens at `http://localhost:3000`

### Production Build

```bash
npm run build
```

## 🏗️ Architecture

```
src/
├── App.js                 # Main app - state, data fetching
├── App.css                # Global styles (dark theme)
├── components/
│   ├── WalletConnect.js   # MetaMask connection UI
│   ├── TokenList.js      # Token balances table
│   ├── PortfolioSummary.js # Total value & stats
│   └── Charts.js         # Pie & Bar charts
└── utils/
    ├── wallet.js         # ethers.js wallet utils
    ├── tokenContracts.js # Token addresses & metadata
    └── api.js           # CoinGecko API calls
```

### Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| ethers.js 6 | Ethereum interaction |
| Chart.js 4 | Data visualization |
| CoinGecko API | Price data |
| CSS3 | Styling |

## 📋 Supported Tokens

| Token | Symbol | Contract Address |
|-------|--------|------------------|
| Ethereum | ETH | Native |
| Wrapped Ether | WETH | `0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2` |
| USD Coin | USDC | `0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48` |
| Tether USD | USDT | `0xdAC17F958D2ee523a2206206994597C13D831ec7` |
| Dai Stablecoin | DAI | `0x6B175474E89094C44Da98b954EedeAC495271d0F` |
| Chainlink Token | LINK | `0x514910771AF9Ca656af840dff83E8264EcF986CA` |
| Uniswap | UNI | `0x1f9840a85d5aF5bf1D1762F925dADdC6181F3ad` |

## 🔧 How It Works

### 1. Wallet Connection
```javascript
// Uses ethers.js BrowserProvider to connect MetaMask
const provider = new ethers.BrowserProvider(window.ethereum);
const accounts = await provider.send('eth_requestAccounts', []);
```

### 2. Balance Fetching
```javascript
// ETH balance
const ethBalance = await provider.getBalance(walletAddress);

// ERC-20 balance via contract
const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
const balance = await contract.balanceOf(walletAddress);
```

### 3. Price Fetching
```javascript
// CoinGecko API
const response = await axios.get('https://api.coingecko.com/api/v3/simple/price', {
  params: { ids: 'ethereum,usd-coin,...', vs_currencies: 'usd' }
});
```

### 4. Portfolio Calculation
```javascript
// Total = Σ(balance × price) for all tokens
const totalValue = tokens.reduce((sum, token) => {
  return sum + (parseFloat(token.balance) * parseFloat(token.price));
}, 0);
```

## 🎨 Design System

### Colors

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#6366f1` | Buttons, accents |
| Accent | `#22d3ee` | Highlights, values |
| Success | `#10b981` | Positive changes |
| Danger | `#ef4444` | Errors, negative |
| BG Primary | `#0a0a0f` | Main background |
| BG Card | `#0f0f14` | Card backgrounds |
| Text | `#f8fafc` | Primary text |
| Muted | `#64748b` | Secondary text |

### Typography

- **Font**: Outfit (Google Fonts)
- **Monospace**: JetBrains Mono (addresses)
- **Heading**: 700 weight
- **Body**: 400 weight

## 🤝 Contributing

Contributions welcome! Please open an issue first to discuss changes.

## 📄 License

MIT License - see LICENSE for details.

---

Built with 🔥 by **GhostScript** | Powered by React + ethers.js