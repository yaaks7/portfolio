// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import bertviz from '../../assets/stack/bertviz.svg'
import csv from '../../assets/stack/csv.svg'
import huggingface from '../../assets/stack/huggingface.svg'
import jupyter from '../../assets/stack/jupyter.svg'
import pandas from '../../assets/stack/pandas.svg'
import plotly from '../../assets/stack/plotly.svg'
import psutil from '../../assets/stack/psutil.svg'
import python from '../../assets/stack/python.svg'
import pytorch from '../../assets/stack/pytorch.svg'

const icons = {
  bertviz: bertviz,
  csv: csv,
  huggingface: huggingface,
  jupyter: jupyter,
  pandas: pandas,
  plotly: plotly,
  psutil: psutil,
  python: python,
  pytorch: pytorch,
}

const attentionComparatorStack = {
  icons,
  ...{
 "label": "Tech stack of the AI Attention Comparator project",
 "description": "A Jupyter notebook downloads the AG News dataset and three model checkpoints (BERT, DistilBERT and RoBERTa) from the Hugging Face Hub. The Hugging Face Datasets and Transformers libraries run the models on a CPU with PyTorch while collecting attention weights, the clock of Python measures the time of each run and psutil the memory. BertViz shows the attention patterns, pandas builds the metric tables, Plotly draws the charts and three CSV files are saved. The notebook runs on Python 3.13 in Jupyter, with a link to open it in Google Colab.",
 "breakpoint": 640,
 "wide": {
  "w": 690,
  "h": 860,
  "groups": [
   {
    "id": "hf",
    "label": "Hugging Face",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 150,
    "y": 20,
    "w": 180,
    "h": 190
   },
   {
    "id": "run",
    "label": "Model run",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 230,
    "w": 600,
    "h": 190
   },
   {
    "id": "an",
    "label": "Analysis",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 440,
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
    "y": 650,
    "w": 320,
    "h": 190
   },
   {
    "id": "env",
    "label": "Environment",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 350,
    "y": 650,
    "w": 320,
    "h": 190
   }
  ],
  "nodes": [
   {
    "id": "hub",
    "cx": 240,
    "top": 80,
    "icon": "huggingface",
    "name": "Hugging Face Hub",
    "role": "AG News + 3 models",
    "tile": ""
   },
   {
    "id": "datasets",
    "cx": 100,
    "top": 290,
    "icon": "huggingface",
    "name": "Datasets",
    "role": "100 sentences",
    "tile": ""
   },
   {
    "id": "transformers",
    "cx": 240,
    "top": 290,
    "icon": "huggingface",
    "name": "Transformers",
    "role": "output_attentions",
    "tile": ""
   },
   {
    "id": "torch",
    "cx": 380,
    "top": 290,
    "icon": "pytorch",
    "name": "PyTorch",
    "role": "CPU run",
    "tile": ""
   },
   {
    "id": "psutil",
    "cx": 520,
    "top": 290,
    "icon": "psutil",
    "name": "psutil",
    "role": "memory",
    "tile": ""
   },
   {
    "id": "bertviz",
    "cx": 100,
    "top": 500,
    "icon": "bertviz",
    "name": "BertViz",
    "role": "attention views",
    "tile": ""
   },
   {
    "id": "pandas",
    "cx": 240,
    "top": 500,
    "icon": "pandas",
    "name": "pandas",
    "role": "metric tables",
    "tile": ""
   },
   {
    "id": "csv",
    "cx": 100,
    "top": 710,
    "icon": "csv",
    "name": "CSV files",
    "role": "results/",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 240,
    "top": 710,
    "icon": "plotly",
    "name": "Plotly",
    "role": "bar charts",
    "tile": ""
   },
   {
    "id": "jupyter",
    "cx": 440,
    "top": 710,
    "icon": "jupyter",
    "name": "Jupyter",
    "role": "notebook · Colab",
    "tile": ""
   },
   {
    "id": "python",
    "cx": 580,
    "top": 710,
    "icon": "python",
    "name": "Python",
    "role": "3.13",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M240 186 V284",
    "kind": "flow",
    "label": "checkpoints",
    "lx": 250,
    "ly": 223,
    "anchor": "start"
   },
   {
    "d": "M204 110 H100 V284",
    "kind": "flow",
    "label": "AG News",
    "lx": 110,
    "ly": 200,
    "anchor": "start"
   },
   {
    "d": "M136 320 H204",
    "kind": "flow",
    "label": "sentences",
    "lx": 170.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M276 320 H344",
    "kind": "flow",
    "label": "runs on",
    "lx": 310.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M416 320 H484",
    "kind": "link",
    "label": "memory",
    "lx": 450.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M240 396 V494",
    "kind": "flow",
    "label": "attentions",
    "lx": 250,
    "ly": 470,
    "anchor": "start"
   },
   {
    "d": "M240 396 V430 H100 V494",
    "kind": "flow",
    "label": null,
    "lx": null,
    "ly": null,
    "anchor": "middle"
   },
   {
    "d": "M240 606 V704",
    "kind": "flow",
    "label": "figures",
    "lx": 250,
    "ly": 680,
    "anchor": "start"
   },
   {
    "d": "M240 606 V640 H100 V704",
    "kind": "flow",
    "label": "3 CSVs",
    "lx": 110,
    "ly": 680,
    "anchor": "start"
   }
  ]
 },
 "narrow": {
  "w": 330,
  "h": 1210,
  "groups": [
   {
    "id": "hf",
    "label": "Hugging Face",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 20,
    "w": 180,
    "h": 190
   },
   {
    "id": "run",
    "label": "Model run",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 230,
    "w": 320,
    "h": 330
   },
   {
    "id": "an",
    "label": "Analysis",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 580,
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
    "y": 790,
    "w": 320,
    "h": 190
   },
   {
    "id": "env",
    "label": "Environment",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 1000,
    "w": 320,
    "h": 190
   }
  ],
  "nodes": [
   {
    "id": "hub",
    "cx": 95,
    "top": 80,
    "icon": "huggingface",
    "name": "Hugging Face Hub",
    "role": "AG News + 3 models",
    "tile": ""
   },
   {
    "id": "datasets",
    "cx": 95,
    "top": 290,
    "icon": "huggingface",
    "name": "Datasets",
    "role": "100 sentences",
    "tile": ""
   },
   {
    "id": "transformers",
    "cx": 235,
    "top": 290,
    "icon": "huggingface",
    "name": "Transformers",
    "role": "output_attentions",
    "tile": ""
   },
   {
    "id": "psutil",
    "cx": 95,
    "top": 430,
    "icon": "psutil",
    "name": "psutil",
    "role": "memory",
    "tile": ""
   },
   {
    "id": "torch",
    "cx": 235,
    "top": 430,
    "icon": "pytorch",
    "name": "PyTorch",
    "role": "CPU run",
    "tile": ""
   },
   {
    "id": "bertviz",
    "cx": 95,
    "top": 640,
    "icon": "bertviz",
    "name": "BertViz",
    "role": "attention views",
    "tile": ""
   },
   {
    "id": "pandas",
    "cx": 235,
    "top": 640,
    "icon": "pandas",
    "name": "pandas",
    "role": "metric tables",
    "tile": ""
   },
   {
    "id": "csv",
    "cx": 95,
    "top": 850,
    "icon": "csv",
    "name": "CSV files",
    "role": "results/",
    "tile": ""
   },
   {
    "id": "plotly",
    "cx": 235,
    "top": 850,
    "icon": "plotly",
    "name": "Plotly",
    "role": "bar charts",
    "tile": ""
   },
   {
    "id": "jupyter",
    "cx": 95,
    "top": 1060,
    "icon": "jupyter",
    "name": "Jupyter",
    "role": "notebook · Colab",
    "tile": ""
   },
   {
    "id": "python",
    "cx": 235,
    "top": 1060,
    "icon": "python",
    "name": "Python",
    "role": "3.13",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M95 186 V284",
    "kind": "flow",
    "label": "AG News",
    "lx": 105,
    "ly": 222,
    "anchor": "start"
   },
   {
    "d": "M131 110 H235 V284",
    "kind": "flow",
    "label": "checkpoints",
    "lx": 172,
    "ly": 102,
    "anchor": "start"
   },
   {
    "d": "M131 320 H199",
    "kind": "flow",
    "label": "sentences",
    "lx": 165.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M235 396 V424",
    "kind": "flow",
    "label": "runs on",
    "lx": 245,
    "ly": 414.0,
    "anchor": "start"
   },
   {
    "d": "M199 460 H131",
    "kind": "link",
    "label": "memory",
    "lx": 165.0,
    "ly": 452,
    "anchor": "middle"
   },
   {
    "d": "M235 536 V634",
    "kind": "flow",
    "label": "attentions",
    "lx": 245,
    "ly": 612,
    "anchor": "start"
   },
   {
    "d": "M235 536 V570 H95 V634",
    "kind": "flow",
    "label": null,
    "lx": null,
    "ly": null,
    "anchor": "middle"
   },
   {
    "d": "M235 746 V844",
    "kind": "flow",
    "label": "figures",
    "lx": 245,
    "ly": 820,
    "anchor": "start"
   },
   {
    "d": "M235 746 V780 H95 V844",
    "kind": "flow",
    "label": "3 CSVs",
    "lx": 105,
    "ly": 815,
    "anchor": "start"
   }
  ]
 }
},
}

export default attentionComparatorStack
