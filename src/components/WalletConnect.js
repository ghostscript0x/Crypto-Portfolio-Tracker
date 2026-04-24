import { useState } from 'react';

export default function WalletConnect({ onConnect, onDisconnect, walletAddress, isConnected }) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError('');
    try {
      await onConnect();
    } catch (err) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  const copyAddress = () => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="wallet-connect">
      {isConnected ? (
        <div className="wallet-connected">
          <div className="wallet-info">
            <span className="wallet-label">Connected:</span>
            <span 
              className="wallet-address" 
              onClick={copyAddress}
              title="Click to copy"
            >
              {copied ? 'Copied!' : formatAddress(walletAddress)}
            </span>
          </div>
          <button className="btn-disconnect" onClick={onDisconnect}>
            Disconnect
          </button>
        </div>
      ) : (
        <div className="wallet-connect-prompt">
          <button 
            className="btn-connect" 
            onClick={handleConnect}
            disabled={isConnecting}
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
          {error && <p className="error-message">{error}</p>}
        </div>
      )}
    </div>
  );
}