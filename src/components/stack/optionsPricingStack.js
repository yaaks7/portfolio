// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import axios from '../../assets/stack/axios.svg'
import fastapi from '../../assets/stack/fastapi.svg'
import githubactions from '../../assets/stack/githubactions.svg'
import koyeb from '../../assets/stack/koyeb.png'
import numpy from '../../assets/stack/numpy.svg'
import plotly from '../../assets/stack/plotly.svg'
import react from '../../assets/stack/react.svg'
import scipy from '../../assets/stack/scipy.svg'
import sklearn from '../../assets/stack/sklearn.png'
import tensorflow from '../../assets/stack/tensorflow.svg'
import vercel from '../../assets/stack/vercel.svg'

const icons = {
  axios: axios,
  fastapi: fastapi,
  githubactions: githubactions,
  koyeb: koyeb,
  numpy: numpy,
  plotly: plotly,
  react: react,
  scipy: scipy,
  sklearn: sklearn,
  tensorflow: tensorflow,
  vercel: vercel,
}

const optionsPricingStack = {
  icons,
  ...{
 "label": "Tech stack of the Options Pricing project",
 "description": "A React app built with Create React App sends requests with axios to a FastAPI server run by uvicorn, and draws the results with Plotly. The server prices options with NumPy and SciPy (Black-Scholes, binomial tree and Monte Carlo) and with a TensorFlow and Keras neural network whose inputs are scaled with scikit-learn. The frontend is hosted on Vercel with Vercel Analytics, the API on Koyeb, and a GitHub Actions job pings the API's health endpoint every 30 minutes to keep it awake.",
 "breakpoint": 640,
 "wide": {
  "w": 630,
  "h": 860,
  "groups": [
   {
    "id": "browser",
    "label": "Browser",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 20,
    "w": 460,
    "h": 190
   },
   {
    "id": "api",
    "label": "Python API",
    "icon": null,
    "pos": "bl",
    "variant": "plain",
    "x": 10,
    "y": 230,
    "w": 180,
    "h": 190
   },
   {
    "id": "models",
    "label": "Models",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 440,
    "w": 600,
    "h": 190
   },
   {
    "id": "host",
    "label": "Hosting and ops",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 650,
    "w": 460,
    "h": 190
   }
  ],
  "nodes": [
   {
    "id": "axios",
    "cx": 100,
    "top": 80,
    "icon": "axios",
    "name": "axios",
    "role": "HTTP client",
    "tile": "wide"
   },
   {
    "id": "react",
    "cx": 240,
    "top": 80,
    "icon": "react",
    "name": "React",
    "role": "CRA · React Router",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 380,
    "top": 80,
    "icon": "plotly",
    "name": "Plotly",
    "role": "react-plotly.js",
    "tile": ""
   },
   {
    "id": "fastapi",
    "cx": 100,
    "top": 290,
    "icon": "fastapi",
    "name": "FastAPI",
    "role": "REST · uvicorn",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 100,
    "top": 500,
    "icon": "numpy",
    "name": "NumPy",
    "role": "BS · binomial · MC",
    "tile": ""
   },
   {
    "id": "scipy",
    "cx": 240,
    "top": 500,
    "icon": "scipy",
    "name": "SciPy",
    "role": "normal CDF · Greeks",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 380,
    "top": 500,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "MinMaxScaler",
    "tile": "wide"
   },
   {
    "id": "tf",
    "cx": 520,
    "top": 500,
    "icon": "tensorflow",
    "name": "TensorFlow",
    "role": "Keras MLP",
    "tile": ""
   },
   {
    "id": "vercel",
    "cx": 100,
    "top": 710,
    "icon": "vercel",
    "name": "Vercel",
    "role": "site + Analytics",
    "tile": ""
   },
   {
    "id": "koyeb",
    "cx": 240,
    "top": 710,
    "icon": "koyeb",
    "name": "Koyeb",
    "role": "API hosting",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 380,
    "top": 710,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "ping every 30 min",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M204 110 H136",
    "kind": "flow",
    "label": "calls API",
    "lx": 170.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M276 110 H344",
    "kind": "flow",
    "label": "charts",
    "lx": 310.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M100 186 V284",
    "kind": "flow",
    "label": "POST /price/*",
    "lx": 110,
    "ly": 222,
    "anchor": "start"
   },
   {
    "d": "M100 396 V494",
    "kind": "flow",
    "label": null,
    "lx": 110,
    "ly": 449.0,
    "anchor": "start"
   },
   {
    "d": "M136 530 H204",
    "kind": "flow",
    "label": "norm cdf",
    "lx": 170.0,
    "ly": 522,
    "anchor": "middle"
   },
   {
    "d": "M100 396 V430 H380 V494",
    "kind": "flow",
    "label": null,
    "lx": null,
    "ly": null,
    "anchor": "middle"
   },
   {
    "d": "M416 530 H484",
    "kind": "flow",
    "label": "scaled",
    "lx": 450.0,
    "ly": 522,
    "anchor": "middle"
   },
   {
    "d": "M344 740 H276",
    "kind": "link",
    "label": "/health",
    "lx": 310.0,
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
    "id": "browser",
    "label": "Browser",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 20,
    "w": 320,
    "h": 330
   },
   {
    "id": "api",
    "label": "Python API",
    "icon": null,
    "pos": "bl",
    "variant": "plain",
    "x": 5,
    "y": 370,
    "w": 180,
    "h": 190
   },
   {
    "id": "models",
    "label": "Models",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 580,
    "w": 320,
    "h": 330
   },
   {
    "id": "host",
    "label": "Hosting and ops",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 930,
    "w": 320,
    "h": 330
   }
  ],
  "nodes": [
   {
    "id": "axios",
    "cx": 95,
    "top": 80,
    "icon": "axios",
    "name": "axios",
    "role": "HTTP client",
    "tile": "wide"
   },
   {
    "id": "react",
    "cx": 235,
    "top": 80,
    "icon": "react",
    "name": "React",
    "role": "CRA · React Router",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 235,
    "top": 220,
    "icon": "plotly",
    "name": "Plotly",
    "role": "react-plotly.js",
    "tile": ""
   },
   {
    "id": "fastapi",
    "cx": 95,
    "top": 430,
    "icon": "fastapi",
    "name": "FastAPI",
    "role": "REST · uvicorn",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 95,
    "top": 640,
    "icon": "numpy",
    "name": "NumPy",
    "role": "BS · binomial · MC",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 235,
    "top": 640,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "MinMaxScaler",
    "tile": "wide"
   },
   {
    "id": "scipy",
    "cx": 95,
    "top": 780,
    "icon": "scipy",
    "name": "SciPy",
    "role": "normal CDF · Greeks",
    "tile": ""
   },
   {
    "id": "tf",
    "cx": 235,
    "top": 780,
    "icon": "tensorflow",
    "name": "TensorFlow",
    "role": "Keras MLP",
    "tile": ""
   },
   {
    "id": "vercel",
    "cx": 95,
    "top": 990,
    "icon": "vercel",
    "name": "Vercel",
    "role": "site + Analytics",
    "tile": ""
   },
   {
    "id": "koyeb",
    "cx": 235,
    "top": 990,
    "icon": "koyeb",
    "name": "Koyeb",
    "role": "API hosting",
    "tile": ""
   },
   {
    "id": "actions",
    "cx": 235,
    "top": 1130,
    "icon": "githubactions",
    "name": "GitHub Actions",
    "role": "ping every 30 min",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M199 110 H131",
    "kind": "flow",
    "label": "calls API",
    "lx": 165.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M235 186 V214",
    "kind": "flow",
    "label": "charts",
    "lx": 245,
    "ly": 204.0,
    "anchor": "start"
   },
   {
    "d": "M95 186 V424",
    "kind": "flow",
    "label": "POST /price/*",
    "lx": 105,
    "ly": 363,
    "anchor": "start"
   },
   {
    "d": "M95 536 V634",
    "kind": "flow",
    "label": null,
    "lx": 105,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M95 536 V570 H235 V634",
    "kind": "flow",
    "label": null,
    "lx": null,
    "ly": null,
    "anchor": "middle"
   },
   {
    "d": "M95 746 V774",
    "kind": "flow",
    "label": "norm cdf",
    "lx": 105,
    "ly": 764.0,
    "anchor": "start"
   },
   {
    "d": "M235 746 V774",
    "kind": "flow",
    "label": "scaled",
    "lx": 245,
    "ly": 764.0,
    "anchor": "start"
   },
   {
    "d": "M235 1124 V1096",
    "kind": "link",
    "label": "/health",
    "lx": 245,
    "ly": 1114.0,
    "anchor": "start"
   }
  ]
 }
},
}

export default optionsPricingStack
