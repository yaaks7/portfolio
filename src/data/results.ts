// Results typed by hand from the repositories, and read again against them.

/** ml-trading d097391, data/img, comparison of the models on the S&P 500: accuracy in %, on the training and on the test period. */
export const MARKET = [
  { model: 'Always up', short: 'Always up', train: 52.4, test: 57.1 },
  { model: 'Random', short: 'Random', train: 50.2, test: 51.3 },
  { model: 'Momentum', short: 'Momentum', train: 48.1, test: 50.1 },
  { model: 'Mean reversion', short: 'Reversion', train: 51.9, test: 49.9 },
  { model: 'Frequency', short: 'Frequency', train: 51.2, test: 49.6 },
  { model: 'Neural network', short: 'Network', train: 63.8, test: 49.0 },
  { model: 'Random forest', short: 'Forest', train: 76.1, test: 43.5 },
  { model: 'Always down', short: 'Always down', train: 47.6, test: 42.9 },
]

/** financial-sentiment 0f09e67, sentiment-analysis.ipynb. Mean return of the next day in %, by fifth of FinBERT sentiment. */
export const QUINTILES = [
  { label: 'Very negative', value: -0.30, count: 29 },
  { label: 'Negative', value: 0.12, count: 37 },
  { label: 'Neutral', value: 0.69, count: 19 },
  { label: 'Positive', value: 0.56, count: 28 },
  { label: 'Very positive', value: -0.68, count: 28 },
]
