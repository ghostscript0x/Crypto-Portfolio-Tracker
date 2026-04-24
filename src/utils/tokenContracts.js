export const TOKENS = [
  {
    name: 'Ethereum',
    symbol: 'ETH',
    address: '0x0000000000000000000000000000000000000000',
    isNative: true
  },
  {
    name: 'Wrapped Ether',
    symbol: 'WETH',
    address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    isNative: false,
    coingeckoId: 'ethereum'
  },
  {
    name: 'USD Coin',
    symbol: 'USDC',
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    isNative: false,
    decimals: 6,
    coingeckoId: 'usd-coin'
  },
  {
    name: 'Tether USD',
    symbol: 'USDT',
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    isNative: false,
    decimals: 6,
    coingeckoId: 'tether'
  },
  {
    name: 'Dai Stablecoin',
    symbol: 'DAI',
    address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    isNative: false,
    decimals: 18,
    coingeckoId: 'dai'
  },
  {
    name: 'Chainlink Token',
    symbol: 'LINK',
    address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    isNative: false,
    decimals: 18,
    coingeckoId: 'chainlink'
  },
  {
    name: 'Uniswap',
    symbol: 'UNI',
    address: '0x1f9840a85d5aF5bf1D1762F925dADdC6181F3ad',
    isNative: false,
    decimals: 18,
    coingeckoId: 'uniswap'
  }
];

export const getTokenByAddress = (address) => {
  return TOKENS.find(token => token.address.toLowerCase() === address.toLowerCase());
};

export const getTokenBySymbol = (symbol) => {
  return TOKENS.find(token => token.symbol.toLowerCase() === symbol.toLowerCase());
};

export const getSupportedCoingeckoIds = () => {
  return TOKENS.filter(token => token.coingeckoId).map(token => token.coingeckoId);
};