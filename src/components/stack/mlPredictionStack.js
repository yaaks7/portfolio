// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import baselines from '../../assets/stack/baselines.svg'
import githubactions from '../../assets/stack/githubactions.svg'
import numpy from '../../assets/stack/numpy.svg'
import pandas from '../../assets/stack/pandas.svg'
import playwright from '../../assets/stack/playwright.svg'
import plotly from '../../assets/stack/plotly.svg'
import pytest from '../../assets/stack/pytest.svg'
import sklearn from '../../assets/stack/sklearn.png'
import streamlit from '../../assets/stack/streamlit.svg'
import yahoo from '../../assets/stack/yahoo.svg'

const icons = {
  baselines: baselines,
  githubactions: githubactions,
  numpy: numpy,
  pandas: pandas,
  playwright: playwright,
  plotly: plotly,
  pytest: pytest,
  sklearn: sklearn,
  streamlit: streamlit,
  yahoo: yahoo,
}

const mlPredictionStack = {
  icons,
  ...{
 "label": "Tech stack of the ML Market Prediction project",
 "description": "Price data comes from Yahoo Finance through yfinance. pandas and NumPy build up to 44 features (technical indicators plus the raw price columns) and a next-day up or down target. scikit-learn trains a Random Forest and a neural network with feature scaling, and six naive baseline strategies are scored alongside them. A Streamlit app with Plotly charts shows the results and is hosted on Streamlit Community Cloud. A GitHub Actions cron job uses Playwright to keep the hosted app awake, and pytest runs 27 test cases.",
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
    "id": "models",
    "label": "Models",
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
    "w": 320,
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
    "role": "up to 44 features",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 380,
    "top": 80,
    "icon": "numpy",
    "name": "NumPy",
    "role": "array maths",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 240,
    "top": 290,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "RF · MLP + scaler",
    "tile": "wide"
   },
   {
    "id": "baselines",
    "cx": 380,
    "top": 290,
    "icon": "baselines",
    "name": "Naive baselines",
    "role": "6 simple strategies",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 100,
    "top": 500,
    "icon": "plotly",
    "name": "Plotly",
    "role": "charts",
    "tile": ""
   },
   {
    "id": "streamlit",
    "cx": 240,
    "top": 500,
    "icon": "streamlit",
    "name": "Streamlit",
    "role": "UI + results",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 100,
    "top": 710,
    "icon": "pytest",
    "name": "pytest",
    "role": "27 test cases",
    "tile": ""
   },
   {
    "id": "cloud",
    "cx": 240,
    "top": 710,
    "icon": "streamlit",
    "name": "Streamlit Cloud",
    "role": "hosting",
    "tile": ""
   },
   {
    "id": "playwright",
    "cx": 380,
    "top": 710,
    "icon": "playwright",
    "name": "Playwright",
    "role": "keep-awake click",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 520,
    "top": 710,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "cron every 6 h",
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
    "label": "features",
    "lx": 310.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M240 186 V284",
    "kind": "flow",
    "label": "split + fit",
    "lx": 250,
    "ly": 239.0,
    "anchor": "start"
   },
   {
    "d": "M380 186 V284",
    "kind": "flow",
    "label": "returns",
    "lx": 390,
    "ly": 239.0,
    "anchor": "start"
   },
   {
    "d": "M240 396 V494",
    "kind": "flow",
    "label": null,
    "lx": 250,
    "ly": 449.0,
    "anchor": "start"
   },
   {
    "d": "M380 396 V430 H252 V494",
    "kind": "flow",
    "label": "scores",
    "lx": 330,
    "ly": 424,
    "anchor": "middle"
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
    "d": "M240 606 V704",
    "kind": "flow",
    "label": "hosted",
    "lx": 250,
    "ly": 659.0,
    "anchor": "start"
   },
   {
    "d": "M484 740 H416",
    "kind": "link",
    "label": "every 6 h",
    "lx": 450.0,
    "ly": 732,
    "anchor": "middle"
   },
   {
    "d": "M344 740 H276",
    "kind": "link",
    "label": "wake app",
    "lx": 310.0,
    "ly": 732,
    "anchor": "middle"
   }
  ]
 },
 "narrow": {
  "w": 330,
  "h": 1140,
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
    "id": "models",
    "label": "Models",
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
    "h": 190
   },
   {
    "id": "ops",
    "label": "Hosting and ops",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 790,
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
    "role": "up to 44 features",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 235,
    "top": 220,
    "icon": "numpy",
    "name": "NumPy",
    "role": "array maths",
    "tile": ""
   },
   {
    "id": "baselines",
    "cx": 95,
    "top": 430,
    "icon": "baselines",
    "name": "Naive baselines",
    "role": "6 simple strategies",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 235,
    "top": 430,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "RF · MLP + scaler",
    "tile": "wide"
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
    "id": "streamlit",
    "cx": 235,
    "top": 640,
    "icon": "streamlit",
    "name": "Streamlit",
    "role": "UI + results",
    "tile": ""
   },
   {
    "id": "playwright",
    "cx": 95,
    "top": 850,
    "icon": "playwright",
    "name": "Playwright",
    "role": "keep-awake click",
    "tile": ""
   },
   {
    "id": "cloud",
    "cx": 235,
    "top": 850,
    "icon": "streamlit",
    "name": "Streamlit Cloud",
    "role": "hosting",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 95,
    "top": 990,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "cron every 6 h",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 235,
    "top": 990,
    "icon": "pytest",
    "name": "pytest",
    "role": "27 test cases",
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
    "label": "arrays",
    "lx": 245,
    "ly": 204.0,
    "anchor": "start"
   },
   {
    "d": "M235 326 V424",
    "kind": "flow",
    "label": "features",
    "lx": 245,
    "ly": 400,
    "anchor": "start"
   },
   {
    "d": "M235 326 V360 H95 V424",
    "kind": "flow",
    "label": null,
    "lx": null,
    "ly": null,
    "anchor": "middle"
   },
   {
    "d": "M235 536 V634",
    "kind": "flow",
    "label": null,
    "lx": 245,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M95 536 V570 H223 V634",
    "kind": "flow",
    "label": "scores",
    "lx": 150,
    "ly": 564,
    "anchor": "middle"
   },
   {
    "d": "M199 670 H131",
    "kind": "flow",
    "label": "charts",
    "lx": 165.0,
    "ly": 662,
    "anchor": "middle"
   },
   {
    "d": "M235 746 V844",
    "kind": "flow",
    "label": "hosted",
    "lx": 245,
    "ly": 799.0,
    "anchor": "start"
   },
   {
    "d": "M131 880 H199",
    "kind": "link",
    "label": "wake app",
    "lx": 165.0,
    "ly": 872,
    "anchor": "middle"
   },
   {
    "d": "M95 984 V956",
    "kind": "link",
    "label": "every 6 h",
    "lx": 105,
    "ly": 974.0,
    "anchor": "start"
   }
  ]
 }
},
}

export default mlPredictionStack
