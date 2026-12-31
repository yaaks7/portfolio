// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import backtesting from '../../assets/stack/backtesting.png'
import fileout from '../../assets/stack/fileout.svg'
import githubactions from '../../assets/stack/githubactions.svg'
import indicators from '../../assets/stack/indicators.svg'
import numpy from '../../assets/stack/numpy.svg'
import pandas from '../../assets/stack/pandas.svg'
import playwright from '../../assets/stack/playwright.svg'
import plotly from '../../assets/stack/plotly.svg'
import pytest from '../../assets/stack/pytest.svg'
import streamlit from '../../assets/stack/streamlit.svg'
import yahoo from '../../assets/stack/yahoo.svg'

const icons = {
  backtesting: backtesting,
  fileout: fileout,
  githubactions: githubactions,
  indicators: indicators,
  numpy: numpy,
  pandas: pandas,
  playwright: playwright,
  plotly: plotly,
  pytest: pytest,
  streamlit: streamlit,
  yahoo: yahoo,
}

const gridTradingStack = {
  icons,
  ...{
 "label": "Tech stack of the Grid Trading Backtester project",
 "description": "Price data comes from Yahoo Finance through yfinance. pandas holds it and pandas-ta adds indicators. NumPy builds the grid levels and finds which candles cross them, and backtesting.py runs the hedged long and short trades. Results are drawn with Plotly and shown in a Streamlit app hosted on Streamlit Community Cloud, or exported by a command-line script as CSV, JSON and HTML. A GitHub Actions cron job uses Playwright to keep the hosted app awake, and pytest runs seven tests.",
 "breakpoint": 640,
 "wide": {
  "w": 630,
  "h": 860,
  "groups": [
   {
    "id": "data",
    "label": "Data",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 20,
    "w": 460,
    "h": 190
   },
   {
    "id": "strat",
    "label": "Strategy",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 150,
    "y": 230,
    "w": 320,
    "h": 190
   },
   {
    "id": "out",
    "label": "Outputs",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 440,
    "w": 460,
    "h": 190
   },
   {
    "id": "ops",
    "label": "Hosting and ops",
    "icon": null,
    "pos": "tr",
    "variant": "plain",
    "x": 10,
    "y": 650,
    "w": 600,
    "h": 190
   }
  ],
  "nodes": [
   {
    "id": "yahoo",
    "cx": 100,
    "top": 80,
    "icon": "yahoo",
    "name": "Yahoo Finance",
    "role": "OHLCV via yfinance",
    "tile": "wide"
   },
   {
    "id": "pandas",
    "cx": 240,
    "top": 80,
    "icon": "pandas",
    "name": "pandas",
    "role": "OHLCV frames",
    "tile": ""
   },
   {
    "id": "pandasta",
    "cx": 380,
    "top": 80,
    "icon": "indicators",
    "name": "pandas-ta",
    "role": "ATR · MA · bands",
    "tile": ""
   },
   {
    "id": "backtesting",
    "cx": 240,
    "top": 290,
    "icon": "backtesting",
    "name": "backtesting.py",
    "role": "hedged long+short",
    "tile": "wide"
   },
   {
    "id": "numpy",
    "cx": 380,
    "top": 290,
    "icon": "numpy",
    "name": "NumPy",
    "role": "grid · searchsorted",
    "tile": ""
   },
   {
    "id": "streamlit",
    "cx": 100,
    "top": 500,
    "icon": "streamlit",
    "name": "Streamlit",
    "role": "web app",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 240,
    "top": 500,
    "icon": "plotly",
    "name": "Plotly",
    "role": "charts",
    "tile": ""
   },
   {
    "id": "cli",
    "cx": 380,
    "top": 500,
    "icon": "fileout",
    "name": "CLI export",
    "role": "CSV · JSON · HTML",
    "tile": ""
   },
   {
    "id": "cloud",
    "cx": 100,
    "top": 710,
    "icon": "streamlit",
    "name": "Streamlit Cloud",
    "role": "hosting",
    "tile": ""
   },
   {
    "id": "playwright",
    "cx": 240,
    "top": 710,
    "icon": "playwright",
    "name": "Playwright",
    "role": "keep-awake click",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 380,
    "top": 710,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "cron every 6 h",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 520,
    "top": 710,
    "icon": "pytest",
    "name": "pytest",
    "role": "7 tests",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M136 110 H204",
    "kind": "flow",
    "label": "yfinance",
    "lx": 170.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M276 110 H344",
    "kind": "flow",
    "label": "indicators",
    "lx": 310.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M380 186 V284",
    "kind": "flow",
    "label": "grid + signals",
    "lx": 390,
    "ly": 239.0,
    "anchor": "start"
   },
   {
    "d": "M344 320 H276",
    "kind": "flow",
    "label": "signals",
    "lx": 310.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M240 396 V494",
    "kind": "flow",
    "label": "results",
    "lx": 250,
    "ly": 449.0,
    "anchor": "start"
   },
   {
    "d": "M204 530 H136",
    "kind": "flow",
    "label": "charts",
    "lx": 170.0,
    "ly": 522,
    "anchor": "middle"
   },
   {
    "d": "M276 530 H344",
    "kind": "flow",
    "label": "export",
    "lx": 310.0,
    "ly": 522,
    "anchor": "middle"
   },
   {
    "d": "M100 606 V704",
    "kind": "flow",
    "label": "hosted",
    "lx": 110,
    "ly": 659.0,
    "anchor": "start"
   },
   {
    "d": "M344 740 H276",
    "kind": "link",
    "label": "every 6 h",
    "lx": 310.0,
    "ly": 732,
    "anchor": "middle"
   },
   {
    "d": "M204 740 H136",
    "kind": "link",
    "label": "wake app",
    "lx": 170.0,
    "ly": 732,
    "anchor": "middle"
   }
  ]
 },
 "narrow": {
  "w": 330,
  "h": 1280,
  "groups": [
   {
    "id": "data",
    "label": "Data",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 20,
    "w": 320,
    "h": 330
   },
   {
    "id": "strat",
    "label": "Strategy",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 370,
    "w": 320,
    "h": 190
   },
   {
    "id": "out",
    "label": "Outputs",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 580,
    "w": 320,
    "h": 330
   },
   {
    "id": "ops",
    "label": "Hosting and ops",
    "icon": null,
    "pos": "tr",
    "variant": "plain",
    "x": 5,
    "y": 930,
    "w": 320,
    "h": 330
   }
  ],
  "nodes": [
   {
    "id": "yahoo",
    "cx": 95,
    "top": 80,
    "icon": "yahoo",
    "name": "Yahoo Finance",
    "role": "OHLCV via yfinance",
    "tile": "wide"
   },
   {
    "id": "pandas",
    "cx": 235,
    "top": 80,
    "icon": "pandas",
    "name": "pandas",
    "role": "OHLCV frames",
    "tile": ""
   },
   {
    "id": "pandasta",
    "cx": 235,
    "top": 220,
    "icon": "indicators",
    "name": "pandas-ta",
    "role": "ATR · MA · bands",
    "tile": ""
   },
   {
    "id": "backtesting",
    "cx": 95,
    "top": 430,
    "icon": "backtesting",
    "name": "backtesting.py",
    "role": "hedged long+short",
    "tile": "wide"
   },
   {
    "id": "numpy",
    "cx": 235,
    "top": 430,
    "icon": "numpy",
    "name": "NumPy",
    "role": "grid · searchsorted",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 95,
    "top": 640,
    "icon": "plotly",
    "name": "Plotly",
    "role": "charts",
    "tile": ""
   },
   {
    "id": "cli",
    "cx": 235,
    "top": 640,
    "icon": "fileout",
    "name": "CLI export",
    "role": "CSV · JSON · HTML",
    "tile": ""
   },
   {
    "id": "streamlit",
    "cx": 95,
    "top": 780,
    "icon": "streamlit",
    "name": "Streamlit",
    "role": "web app",
    "tile": ""
   },
   {
    "id": "cloud",
    "cx": 95,
    "top": 990,
    "icon": "streamlit",
    "name": "Streamlit Cloud",
    "role": "hosting",
    "tile": ""
   },
   {
    "id": "playwright",
    "cx": 235,
    "top": 990,
    "icon": "playwright",
    "name": "Playwright",
    "role": "keep-awake click",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 95,
    "top": 1130,
    "icon": "pytest",
    "name": "pytest",
    "role": "7 tests",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 235,
    "top": 1130,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "cron every 6 h",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M131 110 H199",
    "kind": "flow",
    "label": "yfinance",
    "lx": 165.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M235 186 V214",
    "kind": "flow",
    "label": "indicators",
    "lx": 245,
    "ly": 204.0,
    "anchor": "start"
   },
   {
    "d": "M235 326 V424",
    "kind": "flow",
    "label": "levels",
    "lx": 245,
    "ly": 379.0,
    "anchor": "start"
   },
   {
    "d": "M199 460 H131",
    "kind": "flow",
    "label": "signals",
    "lx": 165.0,
    "ly": 452,
    "anchor": "middle"
   },
   {
    "d": "M95 536 V634",
    "kind": "flow",
    "label": "results",
    "lx": 105,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M131 670 H199",
    "kind": "flow",
    "label": "export",
    "lx": 165.0,
    "ly": 662,
    "anchor": "middle"
   },
   {
    "d": "M95 746 V774",
    "kind": "flow",
    "label": "charts",
    "lx": 105,
    "ly": 764.0,
    "anchor": "start"
   },
   {
    "d": "M95 886 V984",
    "kind": "flow",
    "label": "hosted",
    "lx": 105,
    "ly": 939.0,
    "anchor": "start"
   },
   {
    "d": "M199 1020 H131",
    "kind": "link",
    "label": "wake app",
    "lx": 165.0,
    "ly": 1012,
    "anchor": "middle"
   },
   {
    "d": "M235 1124 V1096",
    "kind": "link",
    "label": "every 6 h",
    "lx": 245,
    "ly": 1114.0,
    "anchor": "start"
   }
  ]
 }
},
}

export default gridTradingStack
