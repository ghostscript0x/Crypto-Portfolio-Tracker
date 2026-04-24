export default function PortfolioSummary({ totalValue, tokens, loading }) {
  const formatUSD = (num) => {
    if (!num && num !== 0) return '$0.00';
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return '$0.00';
    return `$${parsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  if (loading) {
    return (
      <div className="portfolio-summary loading">
        <div className="summary-card">
          <div className="summary-value">
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const portfolioChange24h = tokens?.reduce((acc, token) => {
    if (token.change24h) {
      return acc + (token.value * token.change24h / 100);
    }
    return acc;
  }, 0) || 0;

  const portfolioChangePercent = totalValue > 0 
    ? ((portfolioChange24h / (totalValue - portfolioChange24h)) * 100 || 0)
    : 0;

  return (
    <div className="portfolio-summary">
      <div className="summary-card total-value-card">
        <div className="summary-label">Total Portfolio Value</div>
        <div className="summary-value">
          {formatUSD(totalValue)}
        </div>
        {portfolioChange24h !== 0 && (
          <div className={`summary-change ${portfolioChange24h >= 0 ? 'positive' : 'negative'}`}>
            {portfolioChange24h >= 0 ? '+' : ''}{formatUSD(portfolioChange24h)} ({portfolioChangePercent.toFixed(2)}%)
          </div>
        )}
      </div>

      <div className="summary-stats">
        <div className="stat-card">
          <div className="stat-label">Assets</div>
          <div className="stat-value">{tokens?.length || 0}</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-label">Tokens with Balance</div>
          <div className="stat-value">
            {tokens?.filter(t => parseFloat(t.balance) > 0).length || 0}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Largest Holding</div>
          <div className="stat-value">
            {tokens?.length > 0 
              ? tokens.reduce((max, token) => 
                  (parseFloat(token.value) > parseFloat(max.value) ? token : max), tokens[0])?.symbol || 'N/A'
              : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}