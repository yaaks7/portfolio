import { DataTable } from '@/ds'
import { CodeBlock } from '@/ds/code'
import { FeatureRow, Showcase } from '@/ds/site'
import { OptionLab } from '@/components/option-lab'
import { Details, Part, Points, ProjectPage, Question } from '@/components/ProjectPage'
import { StackDiagram } from '@/components/stack/StackDiagram'
import stack from '@/components/stack/optionsPricingStack'
import { PRICES } from '@/data/results'

const EXACT = PRICES[0]
const gap = (v: number, exact: number) => {
  const size = Math.abs((v / exact - 1) * 100).toFixed(1)
  return `${size === '0.0' ? '' : v < exact ? '−' : '+'}${size}%`
}

export function OptionsPricing() {
  return (
    <ProjectPage
      id="options-pricing"
      result="Prices an option with four models and shows its Greeks. On the case below, the tree and the simulation stay within 1% of Black-Scholes. The neural network misses the call by 8%."
      links={[{ href: 'https://optionspricing.vercel.app/', label: 'Open the app' }, { href: 'https://github.com/yaaks7/options-pricing', label: 'Code' }]}
      note="The chart at the top runs in this page, with the Black-Scholes formulas of the project."
    >
      <OptionLab />

      <Question title="How far apart are four ways to price one option?" facts={[
        { label: 'Models', value: 'Black-Scholes, tree, Monte Carlo, neural network' },
        { label: 'Greeks', value: 'Delta, gamma, theta, vega, rho' },
        { label: 'Options', value: 'European, American through the API' },
        { label: 'Server', value: 'FastAPI, eight endpoints' },
        { label: 'Site', value: 'React, Plotly' },
      ]}>
        <p>Black-Scholes has an exact formula for a European option. That makes it a good judge: any other method can be compared with it.</p>
        <p>The app asks a server for the price, then draws the profit and the Greeks for a range of prices and volatilities.</p>
      </Question>

      <Part title="The network is the only one that drifts" text={<p>Stock at 110, strike at 140, two years, volatility 18%, rate 4%. The network learned from one million Black-Scholes prices at most, over a very wide range of inputs. It gets the shape right and the cents wrong.</p>}>
        <DataTable label="Price of the same option with four models" rows={PRICES} rowKey={(p) => p.model} columns={[
          { key: 'model', label: 'Model', cell: (p) => p.model },
          { key: 'how', label: 'Method', cell: (p) => p.how },
          { key: 'call', label: 'Call', numeric: true, main: true, cell: (p) => p.call.toFixed(2) },
          { key: 'callGap', label: 'Gap on the call', numeric: true, cell: (p) => gap(p.call, EXACT.call) },
          { key: 'put', label: 'Put', numeric: true, main: true, cell: (p) => p.put.toFixed(2) },
          { key: 'putGap', label: 'Gap on the put', numeric: true, cell: (p) => gap(p.put, EXACT.put) },
        ]} />
      </Part>

      <FeatureRow size="wide" title="The app turns a price into a profit" show={<Showcase src="/img/options-heatmap.webp" title="Options Pricing" label="A map of the profit of a put bought at 23, by volatility and by price of the stock" />}>
        <p>Give it what you paid, a range of prices and a range of volatilities. It shows where the option earns and where it loses. Here, a put bought at 23.</p>
      </FeatureRow>

      <Points title="What it does not do" items={[
        { title: 'The network knows nothing about the market', text: 'It learned Black-Scholes prices, so at best it gives them back. It would need market prices to add anything.' },
        { title: 'No dividends, no implied volatility', text: 'The volatility is one number typed by hand. The models are not adjusted to quoted options.' },
        { title: 'Monte Carlo gives no margin of error', text: 'It returns a price from 10,000 paths, without saying how much that price could move.' },
        { title: 'The network has limits', text: 'It was trained from six months to ten years and for prices from 10 to 500. Outside, its answer means nothing.' },
      ]} />

      <Details items={[
        { title: 'Walk back up the binomial tree', content: <CodeBlock lang="python" title="backend/model.py" code={TREE} /> },
        { title: 'The stack', content: <StackDiagram data={stack} /> },
        { title: 'Run it', content: <CodeBlock lang="shell" code={RUN} /> },
      ]} />
    </ProjectPage>
  )
}

const TREE = `for j in range(self.steps - 1, -1, -1):
    for i in range(j + 1):
        option_prices[i] = discount_factor * (p * option_prices[i] + (1 - p) * option_prices[i + 1])
        if self.is_american:
            stock_price = self.current_price * (u ** (j - i)) * (d ** i)
            if self.option_type == 'call':
                option_prices[i] = max(option_prices[i], stock_price - self.strike)
            elif self.option_type == 'put':
                option_prices[i] = max(option_prices[i], self.strike - stock_price)`

const RUN = `# The server, from backend/
pip install -r requirements.txt
uvicorn app:app --reload

# The site, from frontend/
npm install
npm start`
