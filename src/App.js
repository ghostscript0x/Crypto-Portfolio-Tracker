import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import WalletConnect from './components/WalletConnect';
import TokenList from './components/TokenList';
import PortfolioSummary from './components/PortfolioSummary';
import Charts from './components/Charts';
import { getEthBalance, getTokenBalance } from './utils/wallet';
import { TOKENS } from './utils/tokenContracts';
import { fetchTokenPrices, fetchEthPrice } from './utils/api';
import './App.css';

function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [provider, setProvider] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [tokens, setTokens] = useState([]);
  const [totalValue, setTotalValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchAllData = useCallback(async (currentProvider, address) => {
    if (!currentProvider || !address) return;
    
    setLoading(true);
    setError('');
    
    try {
      const [ethBal, prices, ethPriceData] = await Promise.all([
        getEthBalance(currentProvider, address),
        fetchTokenPrices(),
        fetchEthPrice()
      ]);

      const tokenDataPromises = TOKENS.slice(1).map(async (token) => {
        try {
          const balance = await getTokenBalance(currentProvider, token.address, address);
          const price = prices?.[token.coingeckoId]?.usd || 
                     (token.symbol === 'WETH' ? ethPriceData : null) || 
                     0;
          const value = parseFloat(balance) * parseFloat(price);
          
          return {
            ...token,
            balance,
            price,
            value: isNaN(value) ? 0 : value
          };
        } catch (err) {
          console.error(`Error fetching data for ${token.symbol}:`, err);
          return {
            ...token,
            balance: '0',
            price: 0,
            value: 0
          };
        }
      });

      const tokenData = await Promise.all(tokenDataPromises);
      
      const ethValue = parseFloat(ethBal) * parseFloat(ethPriceData || 0);
      const ethWithPrice = {
        name: 'Ethereum',
        symbol: 'ETH',
        address: '0x0000000000000000000000000000000000000000',
        balance: ethBal,
        price: ethPriceData || 0,
        value: isNaN(ethValue) ? 0 : ethValue
      };
      
      const allTokens = [ethWithPrice, ...tokenData];
      setTokens(allTokens);
      
      const total = allTokens.reduce((sum, token) => {
        return sum + (parseFloat(token.value) || 0);
      }, 0);
      setTotalValue(total);
      
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to fetch token data. Please try again.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  const handleConnect = useCallback(async () => {
    if (typeof window.ethereum === 'undefined') {
      setError('MetaMask is not installed. Please install MetaMask to use this application.');
      return null;
    }

    try {
      const browserProvider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send('eth_requestAccounts', []);
      
      if (accounts.length === 0) {
        throw new Error('No accounts found. Please unlock MetaMask.');
      }
      
      setProvider(browserProvider);
      setWalletAddress(accounts[0]);
      setIsConnected(true);
      localStorage.setItem('walletAddress', accounts[0]);
      
      await fetchAllData(browserProvider, accounts[0]);
      return browserProvider;
    } catch (err) {
      console.error('Connection error:', err);
      setError(err.message || 'Failed to connect wallet');
      return null;
    }
  }, [fetchAllData]);

  const handleDisconnect = useCallback(() => {
    setWalletAddress(null);
    setProvider(null);
    setIsConnected(false);
    setTokens([]);
    setTotalValue(0);
    localStorage.removeItem('walletAddress');
  }, []);

  const handleRefresh = useCallback(async () => {
    if (!provider || !walletAddress) return;
    setIsRefreshing(true);
    await fetchAllData(provider, walletAddress);
  }, [provider, walletAddress, fetchAllData]);

  useEffect(() => {
    const checkExistingConnection = async () => {
      if (typeof window.ethereum !== 'undefined') {
        try {
          const browserProvider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await browserProvider.send('eth_accounts', []);
          if (accounts.length > 0) {
            setProvider(browserProvider);
            setWalletAddress(accounts[0]);
            setIsConnected(true);
            localStorage.setItem('walletAddress', accounts[0]);
            await fetchAllData(browserProvider, accounts[0]);
          }
        } catch (err) {
          console.error('Error checking existing connection:', err);
        }
      }
    };
    
    checkExistingConnection();
  }, [fetchAllData]);

  useEffect(() => {
    const handleAccountsChanged = () => {
      handleDisconnect();
    };
    
    const handleChainChanged = () => {
      window.location.reload();
    };

    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (typeof window.ethereum !== 'undefined') {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [handleDisconnect]);

  const filteredTokens = tokens.filter(token => 
    token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Portfolio Tracker<span className="brand-tag">GhostScript</span></h1>
          <div className="header-actions">
            <WalletConnect 
              onConnect={handleConnect}
              onDisconnect={handleDisconnect}
              walletAddress={walletAddress}
              isConnected={isConnected}
            />
          </div>
        </div>
      </header>

      <main className="app-main">
        {!isConnected ? (
          <div className="welcome-section">
            <div className="welcome-card">
              <h2>Welcome to Portfolio Tracker</h2>
              <p>Connect your MetaMask wallet to view your token balances and portfolio value.</p>
              <div className="features-list">
                <div className="feature">
                  <span className="feature-icon">📊</span>
                  <span>View token balances</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">💰</span>
                  <span>Track portfolio value</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">📈</span>
                  <span>Visualize allocation</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="dashboard">
            <div className="dashboard-header">
              <PortfolioSummary 
                totalValue={totalValue} 
                tokens={tokens}
                loading={loading}
              />
              <div className="dashboard-actions">
                <button 
                  className="btn-refresh" 
                  onClick={handleRefresh}
                  disabled={isRefreshing || loading}
                >
                  {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
            </div>

            {error && (
              <div className="error-banner">
                <p>{error}</p>
                <button onClick={() => setError('')}>×</button>
              </div>
            )}

            <div className="search-bar">
              <input
                type="text"
                placeholder="Search tokens..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="dashboard-content">
              <section className="token-section">
                <h2>Token Balances</h2>
                <TokenList tokens={filteredTokens} loading={loading} />
              </section>

              <section className="charts-section">
                <Charts tokens={tokens} totalValue={totalValue} />
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;