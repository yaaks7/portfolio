// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import csv from '../../assets/stack/csv.svg'
import databento from '../../assets/stack/databento.png'
import jupyter from '../../assets/stack/jupyter.svg'
import latex from '../../assets/stack/latex.svg'
import matplotlib from '../../assets/stack/matplotlib.svg'
import numpy from '../../assets/stack/numpy.svg'
import pandas from '../../assets/stack/pandas.svg'
import parquet from '../../assets/stack/parquet.svg'
import polars from '../../assets/stack/polars.svg'
import pytest from '../../assets/stack/pytest.svg'
import pytorch from '../../assets/stack/pytorch.svg'
import ruff from '../../assets/stack/ruff.svg'
import sklearn from '../../assets/stack/sklearn.png'
import statsmodels from '../../assets/stack/statsmodels.svg'
import uv from '../../assets/stack/uv.svg'

const icons = {
  csv: csv,
  databento: databento,
  jupyter: jupyter,
  latex: latex,
  matplotlib: matplotlib,
  numpy: numpy,
  pandas: pandas,
  parquet: parquet,
  polars: polars,
  pytest: pytest,
  pytorch: pytorch,
  ruff: ruff,
  sklearn: sklearn,
  statsmodels: statsmodels,
  uv: uv,
}

const deepOfiStack = {
  icons,
  ...{
 "label": "Tech stack of the Deep Order Flow Imbalance project",
 "description": "Order book data is downloaded from Databento as 10-level market-by-price data, converted to LOBSTER style CSV files, read with Polars and cached as Parquet. pandas builds the order flow of each book update and NumPy cuts it into sequences of 100 updates. PyTorch fits the three models of the main comparison: a ridge regression on every lag, an MLP and an LSTM. scikit-learn fits the smaller linear baselines and statsmodels runs the statistical tests. Matplotlib draws the figures and the report is written in LaTeX. Tooling: uv, pytest, Ruff and a Jupyter notebook for the results.",
 "breakpoint": 640,
 "wide": {
  "w": 690,
  "h": 860,
  "groups": [
   {
    "id": "data",
    "label": "Market data",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 50,
    "y": 20,
    "w": 630,
    "h": 190
   },
   {
    "id": "feat",
    "label": "Features",
    "icon": null,
    "pos": "bl",
    "variant": "plain",
    "x": 350,
    "y": 230,
    "w": 330,
    "h": 190
   },
   {
    "id": "models",
    "label": "Models",
    "icon": null,
    "pos": "bl",
    "variant": "plain",
    "x": 10,
    "y": 230,
    "w": 320,
    "h": 190
   },
   {
    "id": "eval",
    "label": "Evaluation",
    "icon": null,
    "pos": "tr",
    "variant": "plain",
    "x": 10,
    "y": 440,
    "w": 460,
    "h": 190
   },
   {
    "id": "tools",
    "label": "Tooling",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 650,
    "w": 600,
    "h": 190
   }
  ],
  "nodes": [
   {
    "id": "databento",
    "cx": 140,
    "top": 80,
    "icon": "databento",
    "name": "Databento",
    "role": "mbp-10 book data",
    "tile": ""
   },
   {
    "id": "csv",
    "cx": 290,
    "top": 80,
    "icon": "csv",
    "name": "LOBSTER CSV",
    "role": "message + book",
    "tile": ""
   },
   {
    "id": "polars",
    "cx": 440,
    "top": 80,
    "icon": "polars",
    "name": "Polars",
    "role": "csv loader",
    "tile": "wide"
   },
   {
    "id": "parquet",
    "cx": 590,
    "top": 80,
    "icon": "parquet",
    "name": "Parquet cache",
    "role": "pandas · pyarrow",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 440,
    "top": 290,
    "icon": "numpy",
    "name": "NumPy",
    "role": "100-update windows",
    "tile": ""
   },
   {
    "id": "pandas",
    "cx": 590,
    "top": 290,
    "icon": "pandas",
    "name": "pandas",
    "role": "order flow",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 100,
    "top": 290,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "linear baselines",
    "tile": "wide"
   },
   {
    "id": "torch",
    "cx": 240,
    "top": 290,
    "icon": "pytorch",
    "name": "PyTorch",
    "role": "ridge · MLP · LSTM",
    "tile": ""
   },
   {
    "id": "statsmodels",
    "cx": 100,
    "top": 500,
    "icon": "statsmodels",
    "name": "statsmodels",
    "role": "statistical tests",
    "tile": ""
   },
   {
    "id": "mpl",
    "cx": 240,
    "top": 500,
    "icon": "matplotlib",
    "name": "Matplotlib",
    "role": "figures",
    "tile": ""
   },
   {
    "id": "latex",
    "cx": 380,
    "top": 500,
    "icon": "latex",
    "name": "LaTeX",
    "role": "report · slides",
    "tile": "wide"
   },
   {
    "id": "uv",
    "cx": 100,
    "top": 710,
    "icon": "uv",
    "name": "uv",
    "role": "env + lockfile",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 240,
    "top": 710,
    "icon": "pytest",
    "name": "pytest",
    "role": "unit tests",
    "tile": ""
   },
   {
    "id": "ruff",
    "cx": 380,
    "top": 710,
    "icon": "ruff",
    "name": "Ruff",
    "role": "linter",
    "tile": "dark"
   },
   {
    "id": "jupyter",
    "cx": 520,
    "top": 710,
    "icon": "jupyter",
    "name": "Jupyter",
    "role": "results notebook",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M176 110 H254",
    "kind": "flow",
    "label": "convert",
    "lx": 215.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M326 110 H404",
    "kind": "flow",
    "label": "read",
    "lx": 365.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M476 110 H554",
    "kind": "flow",
    "label": "cache",
    "lx": 515.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M590 186 V284",
    "kind": "flow",
    "label": "load",
    "lx": 600,
    "ly": 224,
    "anchor": "start"
   },
   {
    "d": "M554 320 H476",
    "kind": "flow",
    "label": "windows",
    "lx": 515.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M590 284 V252 H100 V284",
    "kind": "flow",
    "label": "flat rows",
    "lx": 200,
    "ly": 246,
    "anchor": "middle"
   },
   {
    "d": "M440 284 V268 H240 V284",
    "kind": "flow",
    "label": "sequences",
    "lx": 340,
    "ly": 264,
    "anchor": "middle"
   },
   {
    "d": "M100 396 V494",
    "kind": "flow",
    "label": "results",
    "lx": 110,
    "ly": 449.0,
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
    "d": "M276 530 H344",
    "kind": "flow",
    "label": "figures",
    "lx": 310.0,
    "ly": 522,
    "anchor": "middle"
   }
  ]
 },
 "narrow": {
  "w": 330,
  "h": 1490,
  "groups": [
   {
    "id": "data",
    "label": "Market data",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 20,
    "w": 320,
    "h": 330
   },
   {
    "id": "feat",
    "label": "Features",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 370,
    "w": 320,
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
    "h": 190
   },
   {
    "id": "eval",
    "label": "Evaluation",
    "icon": null,
    "pos": "tr",
    "variant": "plain",
    "x": 5,
    "y": 790,
    "w": 320,
    "h": 330
   },
   {
    "id": "tools",
    "label": "Tooling",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 1140,
    "w": 320,
    "h": 330
   }
  ],
  "nodes": [
   {
    "id": "databento",
    "cx": 95,
    "top": 80,
    "icon": "databento",
    "name": "Databento",
    "role": "mbp-10 book data",
    "tile": ""
   },
   {
    "id": "csv",
    "cx": 235,
    "top": 80,
    "icon": "csv",
    "name": "LOBSTER CSV",
    "role": "message + book",
    "tile": ""
   },
   {
    "id": "parquet",
    "cx": 95,
    "top": 220,
    "icon": "parquet",
    "name": "Parquet cache",
    "role": "pandas · pyarrow",
    "tile": ""
   },
   {
    "id": "polars",
    "cx": 235,
    "top": 220,
    "icon": "polars",
    "name": "Polars",
    "role": "csv loader",
    "tile": "wide"
   },
   {
    "id": "pandas",
    "cx": 95,
    "top": 430,
    "icon": "pandas",
    "name": "pandas",
    "role": "order flow",
    "tile": ""
   },
   {
    "id": "numpy",
    "cx": 235,
    "top": 430,
    "icon": "numpy",
    "name": "NumPy",
    "role": "100-update windows",
    "tile": ""
   },
   {
    "id": "sklearn",
    "cx": 95,
    "top": 640,
    "icon": "sklearn",
    "name": "scikit-learn",
    "role": "linear baselines",
    "tile": "wide"
   },
   {
    "id": "torch",
    "cx": 235,
    "top": 640,
    "icon": "pytorch",
    "name": "PyTorch",
    "role": "ridge · MLP · LSTM",
    "tile": ""
   },
   {
    "id": "statsmodels",
    "cx": 95,
    "top": 850,
    "icon": "statsmodels",
    "name": "statsmodels",
    "role": "statistical tests",
    "tile": ""
   },
   {
    "id": "mpl",
    "cx": 235,
    "top": 850,
    "icon": "matplotlib",
    "name": "Matplotlib",
    "role": "figures",
    "tile": ""
   },
   {
    "id": "latex",
    "cx": 235,
    "top": 990,
    "icon": "latex",
    "name": "LaTeX",
    "role": "report · slides",
    "tile": "wide"
   },
   {
    "id": "uv",
    "cx": 95,
    "top": 1200,
    "icon": "uv",
    "name": "uv",
    "role": "env + lockfile",
    "tile": ""
   },
   {
    "id": "pytest",
    "cx": 235,
    "top": 1200,
    "icon": "pytest",
    "name": "pytest",
    "role": "unit tests",
    "tile": ""
   },
   {
    "id": "ruff",
    "cx": 95,
    "top": 1340,
    "icon": "ruff",
    "name": "Ruff",
    "role": "linter",
    "tile": "dark"
   },
   {
    "id": "jupyter",
    "cx": 235,
    "top": 1340,
    "icon": "jupyter",
    "name": "Jupyter",
    "role": "results notebook",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M131 110 H199",
    "kind": "flow",
    "label": "convert",
    "lx": 165.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M235 186 V214",
    "kind": "flow",
    "label": "read",
    "lx": 245,
    "ly": 204.0,
    "anchor": "start"
   },
   {
    "d": "M199 250 H131",
    "kind": "flow",
    "label": "cache",
    "lx": 165.0,
    "ly": 242,
    "anchor": "middle"
   },
   {
    "d": "M95 326 V424",
    "kind": "flow",
    "label": "load",
    "lx": 105,
    "ly": 379.0,
    "anchor": "start"
   },
   {
    "d": "M131 460 H199",
    "kind": "flow",
    "label": "windows",
    "lx": 165.0,
    "ly": 452,
    "anchor": "middle"
   },
   {
    "d": "M95 536 V634",
    "kind": "flow",
    "label": "flat rows",
    "lx": 105,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M235 536 V634",
    "kind": "flow",
    "label": "sequences",
    "lx": 245,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M95 746 V844",
    "kind": "flow",
    "label": "results",
    "lx": 105,
    "ly": 799.0,
    "anchor": "start"
   },
   {
    "d": "M235 746 V844",
    "kind": "flow",
    "label": null,
    "lx": 245,
    "ly": 799.0,
    "anchor": "start"
   },
   {
    "d": "M235 956 V984",
    "kind": "flow",
    "label": "figures",
    "lx": 245,
    "ly": 974.0,
    "anchor": "start"
   }
  ]
 }
},
}

export default deepOfiStack
