// Charts.js
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export function PortfolioPieChart({ tokens, totalValue }) {
  const chartData = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0',
        '#9966FF',
        '#FF9F40',
        '#FF6384',
        '#C9CBCF'
      ],
      borderColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0',
        '#9966FF',
        '#FF9F40',
        '#FF6384',
        '#C9CBCF'
      ],
      borderWidth: 2
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#333',
          font: {
            size: 12
          },
          padding: 15,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            const percentage = totalValue > 0 ? ((value / totalValue) * 100).toFixed(2) : 0;
            return `${context.label}: $${value.toLocaleString('en-US', { minimumFractionDigits: 2 })} (${percentage}%)`;
          }
        }
      }
    }
  };

  if (tokens && tokens.length > 0) {
    const validTokens = tokens
      .filter(token => parseFloat(token.value) > 0)
      .sort((a, b) => parseFloat(b.value) - parseFloat(a.value));

    chartData.labels = validTokens.map(token => token.symbol);
    chartData.datasets[0].data = validTokens.map(token => parseFloat(token.value));
  }

  if (!chartData.labels || chartData.labels.length === 0) {
    return (
      <div className="chart-container empty">
        <p>No data available for chart</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>Portfolio Allocation</h3>
      <div className="chart-wrapper">
        <Pie data={chartData} options={options} />
      </div>
    </div>
  );
}

export function TokenBarChart({ tokens }) {
  const chartData = {
    labels: [],
    datasets: [{
      label: 'Token Balance',
      data: [],
      backgroundColor: '#36A2EB',
      borderColor: '#36A2EB',
      borderWidth: 1,
      borderRadius: 4
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `Balance: ${context.raw.toLocaleString('en-US', { minimumFractionDigits: 4 })}`;
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#333'
        },
        grid: {
          display: false
        }
      },
      y: {
        ticks: {
          color: '#333'
        },
        grid: {
          color: '#e0e0e0'
        }
      }
    }
  };

  if (tokens && tokens.length > 0) {
    const validTokens = tokens
      .filter(token => parseFloat(token.balance) > 0)
      .sort((a, b) => parseFloat(b.balance) - parseFloat(a.balance))
      .slice(0, 8);

    chartData.labels = validTokens.map(token => token.symbol);
    chartData.datasets[0].data = validTokens.map(token => parseFloat(token.balance));
  }

  if (!chartData.labels || chartData.labels.length === 0) {
    return (
      <div className="chart-container empty">
        <p>No balance data available for chart</p>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h3>Token Balances</h3>
      <div className="chart-wrapper bar-chart">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}

export default function Charts({ tokens, totalValue }) {
  return (
    <div className="charts-section">
      <div className="charts-grid">
        <div className="chart-card">
          <PortfolioPieChart tokens={tokens} totalValue={totalValue} />
        </div>
        <div className="chart-card">
          <TokenBarChart tokens={tokens} />
        </div>
      </div>
    </div>
  );
}