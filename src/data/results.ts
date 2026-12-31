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

/** financial-sentiment 0f09e67. Share of the articles with each label, in %, by model: positive, negative, neutral. */
export const LABELS = [
  { label: 'VADER', value: [63.5, 24.8, 11.7] },
  { label: 'TextBlob', value: [43.8, 8.8, 47.4] },
  { label: 'BERT', value: [37.2, 58.2, 4.5] },
  { label: 'FinBERT', value: [28.1, 23.4, 48.5] },
]

/** options-pricing a74537f, capture of the app: S = 110, K = 140, two years, volatility 18%, rate 4%. */
export const PRICES = [
  { model: 'Black-Scholes', how: 'Exact formula', call: 4.8279, put: 24.0642 },
  { model: 'Binomial tree', how: '100 steps', call: 4.8274, put: 24.0637 },
  { model: 'Monte Carlo', how: '10,000 paths of 100 steps', call: 4.8685, put: 24.2216 },
  { model: 'Neural network', how: '4 hidden layers', call: 4.4516, put: 23.5871 },
]

/** grid-trading 1a692a6: the capture of the app for Google, and data/results for USD/JPY. */
export const GRID = {
  google: { total: '+78.34%', sharpe: '0.99', drawdown: '−24.81%', wins: '67.65%', trades: '136' },
  yen: { total: '−12.95%', sharpe: '−2.90', drawdown: '−14.28%', wins: '23.20%', trades: '194' },
}

/** GE1356 dbb7329, results/. Time for one sentence on a CPU in ms, parameters in millions, largest attention from [CLS]. */
export const ATTENTION = [
  { model: 'BERT', time: 44.25, spread: 3.65, parameters: 109.5, cls: 0.117 },
  { model: 'DistilBERT', time: 22.20, spread: 0.98, parameters: 66.4, cls: 0.191 },
  { model: 'RoBERTa', time: 44.05, spread: 2.67, parameters: 124.6, cls: 0.275 },
]
export const ATTENTION_BY_DOMAIN = [
  { label: 'Business', value: [0.111, 0.197, 0.267] },
  { label: 'Science', value: [0.123, 0.211, 0.289] },
  { label: 'Sports', value: [0.106, 0.173, 0.269] },
  { label: 'World', value: [0.127, 0.182, 0.274] },
]

/** First version of this site, table of the project. Accuracy on the training images in %, time in minutes. */
export const OPTIMIZERS = [
  { network: '784-10-10', method: 'ADE', accuracy: 77.57, evaluations: 970200, minutes: 85.41 },
  { network: '784-10-10', method: 'RSO', accuracy: 83.56, evaluations: 890100, minutes: 86.69 },
  { network: '784-30-10', method: 'ADE', accuracy: 85.22, evaluations: 860200, minutes: 69.56 },
  { network: '784-30-10', method: 'RSO', accuracy: 81.76, evaluations: 1610100, minutes: 129.13 },
  { network: '784-60-10', method: 'ADE', accuracy: 85.28, evaluations: 1160200, minutes: 133.48 },
  { network: '784-60-10', method: 'RSO', accuracy: 89.34, evaluations: 3488600, minutes: 394.66 },
]
