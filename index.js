const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

function genMockAnalytics() {
  return {
    winRate: 65, // %
    profitFactor: 1.75,
    avgReturn: 0.9, // %
    maxDrawdown: -12.3, // %
    totalTrades: 125,
    winningTrades: 81,
    losingTrades: 44,
    longestWinStreak: 7,
    longestLossStreak: 4,
    sharpeRatio: 1.15,
    plBreakdown: {
      currency: 1864,
      percentage: 17.7
    },
    recentTrades: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      date: `2025-09-${15-i<10?'0':''}${15-i}`,
      direction: i % 2 === 0 ? 'Buy' : 'Sell',
      result: i < 6 ? 'Win' : 'Loss',
      amount: (Math.random()*500-200).toFixed(2),
      return: (Math.random()*6-2).toFixed(2)
    }))
  };
}

app.get('/analytics', (req, res) => {
  res.json(genMockAnalytics());
});

app.listen(4000, () => console.log('Mock API running on http://localhost:4000'));
