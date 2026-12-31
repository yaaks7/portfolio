// What the menu, the lists of projects, the tab titles and the shared links have in common.
import type { SitePage } from '../.design-system/scripts/site-pages.ts'

export const SITE_URL = 'https://yanisaksas.vercel.app'
export const NAME = 'Yanis Aksas'
export const EMAIL = 'yanis.aksas@gmail.com'
export const GITHUB = 'https://github.com/yaaks7'
export const LINKEDIN = 'https://www.linkedin.com/in/yanisaks'
export const CV = '/Yanis_Aksas_Resume.pdf'

export const MENU = [
  { href: '/', label: 'Projects' },
  { href: '/background', label: 'Background' },
  { href: '/contact', label: 'Contact' },
  { href: CV, label: 'CV' },
]

export type ProjectId =
  | 'deep-ofi' | 'grid-trading' | 'options-pricing' | 'ml-prediction'
  | 'sentiment-analysis' | 'energy-optimization' | 'ml-optimization' | 'attention-comparator'

/** In the order people should see them. `text` is one sentence: what the project shows. `stack` is what it is mostly made with. */
export const PROJECTS: { id: ProjectId; title: string; text: string; stack: string[] }[] = [
  { id: 'deep-ofi', title: 'Deep Order Flow Imbalance', text: 'How much of a published LSTM result on order book data is left once the linear model is solved exactly. About half.', stack: ['Python', 'PyTorch', 'Polars', 'statsmodels'] },
  { id: 'grid-trading', title: 'Grid Trading Backtester', text: 'Tests a grid strategy on 12 assets. In 2024 it gains 78% on Google and loses 13% on the yen.', stack: ['Python', 'pandas', 'backtesting.py', 'Streamlit'] },
  { id: 'options-pricing', title: 'Options Pricing', text: 'Prices the same option with four models and shows where the neural network drifts from Black-Scholes.', stack: ['Python', 'TensorFlow', 'FastAPI', 'React'] },
  { id: 'ml-prediction', title: 'ML Market Prediction', text: 'Asks two models for the direction of the S&P 500 tomorrow. Always saying “up” does better.', stack: ['Python', 'scikit-learn', 'pandas', 'Streamlit'] },
  { id: 'sentiment-analysis', title: 'Financial News Sentiment', text: 'Reads 2,521 articles with four sentiment models to see if tone predicts the return of the next day. It does not.', stack: ['Python', 'PyTorch', 'Transformers', 'SciPy'] },
  { id: 'energy-optimization', title: 'HarmoniQ', text: 'Models the grid of Hydro-Québec and finds the cheapest mix of five energy sources.', stack: ['Python', 'PyPSA', 'HiGHS', 'FastAPI'] },
  { id: 'ml-optimization', title: 'ML Optimization Algorithm', text: 'Trains a neural network without gradients, in C++ on the GPU.', stack: ['C++17', 'ArrayFire', 'GPU'] },
  { id: 'attention-comparator', title: 'AI Attention Comparator', text: 'Measures speed and attention in BERT, DistilBERT and RoBERTa on the same 100 headlines.', stack: ['Python', 'PyTorch', 'Transformers', 'BertViz'] },
]

export const project = (id: ProjectId) => PROJECTS.find((p) => p.id === id)!
export const projectHref = (id: ProjectId) => `/projects/${id}`
/** The project to read after this one. The last leads to the first. */
export const nextProject = (id: ProjectId) => PROJECTS[(PROJECTS.findIndex((p) => p.id === id) + 1) % PROJECTS.length]

const page = (path: string, short: string, description: string, image: string): SitePage => ({ path, lang: 'en', title: `${short}, ${NAME}`, short: path === '/' ? NAME : `${short}, ${NAME}`, description, image: `/share/${image}.jpg` })

/** One HTML file for each address, with its own title, description and image. */
export const PAGES: SitePage[] = [
  { ...page('/', NAME, 'Projects in quantitative finance: order flow, backtests and option pricing, with what worked and what did not.', 'home'), title: `${NAME}, quantitative finance` },
  ...PROJECTS.map((p) => page(projectHref(p.id), p.title, p.text, p.id)),
  page('/background', 'Background', 'Experience, studies and certificates of Yanis Aksas.', 'home'),
  page('/contact', 'Contact', 'Write to Yanis Aksas. Open to quantitative finance roles.', 'home'),
  { path: '/404.html', lang: 'en', title: `Page not found, ${NAME}`, description: 'This page does not exist.' },
]

export const titleOf = (path: string) => PAGES.find((p) => p.path === path)?.title ?? `Page not found, ${NAME}`
