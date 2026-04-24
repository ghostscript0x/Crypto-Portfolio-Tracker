import axios from 'axios';
import { getSupportedCoingeckoIds } from './tokenContracts';

const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';

export const fetchTokenPrices = async () => {
  try {
    const ids = getSupportedCoingeckoIds();
    const idsString = ids.join(',');
    
    const response = await axios.get(`${COINGECKO_API_URL}/simple/price`, {
      params: {
        ids: idsString,
        vs_currencies: 'usd'
      },
      timeout: 10000
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching token prices from CoinGecko:', error);
    return null;
  }
};

export const fetchEthPrice = async () => {
  try {
    const response = await axios.get(`${COINGECKO_API_URL}/simple/price`, {
      params: {
        ids: 'ethereum',
        vs_currencies: 'usd'
      },
      timeout: 10000
    });
    
    return response.data?.ethereum?.usd || null;
  } catch (error) {
    console.error('Error fetching ETH price:', error);
    return null;
  }
};