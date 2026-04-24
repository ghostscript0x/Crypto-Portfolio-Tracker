export default function TokenList({ tokens, loading }) {
  const formatNumber = (num) => {
    if (!num && num !== 0) return '0';
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return '0';
    if (parsed === 0) return '0';
    if (parsed < 0.0001) return parsed.toExponential(2);
    if (parsed < 1) return parsed.toFixed(6);
    return parsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  };

  const formatUSD = (num) => {
    if (!num && num !== 0) return '$0.00';
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return '$0.00';
    return `$${parsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  if (loading) {
    return (
      <div className="token-list loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading token balances...</p>
        </div>
      </div>
    );
  }

  if (!tokens || tokens.length === 0) {
    return (
      <div className="token-list empty">
        <p>No tokens found. Connect your wallet to view balances.</p>
      </div>
    );
  }

  return (
    <div className="token-list">
      <table className="token-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Symbol</th>
            <th className="text-right">Balance</th>
            <th className="text-right">Price</th>
            <th className="text-right">Value</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token, index) => (
            <tr key={token.address || index} className="token-row">
              <td className="token-name">
                <div className="token-info">
                  <span className="token-title">{token.name}</span>
                  <span className="token-address">{truncateAddress(token.address)}</span>
                </div>
              </td>
              <td className="token-symbol">{token.symbol}</td>
              <td className="token-balance text-right">
                {formatNumber(token.balance)}
              </td>
              <td className="token-price text-right">
                {token.price ? formatUSD(token.price) : 'N/A'}
              </td>
              <td className="token-value text-right">
                {formatUSD(token.value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}