// Made by the generator of stack diagrams, on the computer of the author. Changes made here by hand must be copied there before it runs again.
import arrayfire from '../../assets/stack/arrayfire.png'
import cpp from '../../assets/stack/cpp.svg'
import digits from '../../assets/stack/digits.svg'
import fileinput from '../../assets/stack/fileinput.svg'
import fileout from '../../assets/stack/fileout.svg'
import functor from '../../assets/stack/functor.svg'
import nvidia from '../../assets/stack/nvidia.svg'
import optim from '../../assets/stack/optim.svg'
import pandas from '../../assets/stack/pandas.svg'
import perceptron from '../../assets/stack/perceptron.svg'
import visualstudio from '../../assets/stack/visualstudio.svg'

const icons = {
  arrayfire: arrayfire,
  cpp: cpp,
  digits: digits,
  fileinput: fileinput,
  fileout: fileout,
  functor: functor,
  nvidia: nvidia,
  optim: optim,
  pandas: pandas,
  perceptron: perceptron,
  visualstudio: visualstudio,
}

const mlOptimizationStack = {
  icons,
  ...{
 "label": "Tech stack of the ML Optimization Algorithm project",
 "description": "The MNIST handwritten digits are read from custom array files by an I/O library. An optimizer library (random search, an adaptive differential evolution, and a comprehensive learning particle swarm) proposes weights for a small 784-30-10 perceptron, and a cost function library scores each candidate on the training images. No gradients are used. The work runs on the GPU through ArrayFire's OpenCL backend on an NVIDIA GeForce GTX 1060. The best weights and text logs are saved, and Python scripts with pandas extract numbers from the logs. Everything is C++17 built with Visual Studio 2022 on Windows.",
 "breakpoint": 640,
 "wide": {
  "w": 690,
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
    "w": 320,
    "h": 190
   },
   {
    "id": "search",
    "label": "Model and search",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 230,
    "w": 460,
    "h": 190
   },
   {
    "id": "gpu",
    "label": "GPU runtime",
    "icon": null,
    "pos": "tr",
    "variant": "plain",
    "x": 150,
    "y": 440,
    "w": 320,
    "h": 190
   },
   {
    "id": "res",
    "label": "Results",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 10,
    "y": 650,
    "w": 320,
    "h": 190
   },
   {
    "id": "tool",
    "label": "Toolchain",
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
    "id": "mnist",
    "cx": 100,
    "top": 80,
    "icon": "digits",
    "name": "MNIST",
    "role": "handwritten digits",
    "tile": ""
   },
   {
    "id": "io",
    "cx": 240,
    "top": 80,
    "icon": "fileinput",
    "name": "LIB_IO",
    "role": ".array file reader",
    "tile": ""
   },
   {
    "id": "optim",
    "cx": 100,
    "top": 290,
    "icon": "optim",
    "name": "LIB_OPTIMIZER",
    "role": "RSO · ADE · CLPSO",
    "tile": ""
   },
   {
    "id": "functor",
    "cx": 240,
    "top": 290,
    "icon": "functor",
    "name": "LIB_FUNCTOR",
    "role": "MNIST L1 cost",
    "tile": ""
   },
   {
    "id": "nn",
    "cx": 380,
    "top": 290,
    "icon": "perceptron",
    "name": "LIB_NEURALNET",
    "role": "784-30-10 · ReLU",
    "tile": ""
   },
   {
    "id": "af",
    "cx": 240,
    "top": 500,
    "icon": "arrayfire",
    "name": "ArrayFire",
    "role": "3.9 · OpenCL",
    "tile": ""
   },
   {
    "id": "gpu",
    "cx": 380,
    "top": 500,
    "icon": "nvidia",
    "name": "NVIDIA GPU",
    "role": "GTX 1060 · 6 GB",
    "tile": "wide"
   },
   {
    "id": "logs",
    "cx": 100,
    "top": 710,
    "icon": "fileout",
    "name": "Weights + logs",
    "role": "popBest.array · txt",
    "tile": ""
   },
   {
    "id": "pandas",
    "cx": 240,
    "top": 710,
    "icon": "pandas",
    "name": "pandas",
    "role": "log extraction",
    "tile": ""
   },
   {
    "id": "cpp",
    "cx": 440,
    "top": 710,
    "icon": "cpp",
    "name": "C++17",
    "role": "9 projects",
    "tile": ""
   },
   {
    "id": "vs",
    "cx": 580,
    "top": 710,
    "icon": "visualstudio",
    "name": "Visual Studio",
    "role": "2022 · MSVC v143",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M136 110 H204",
    "kind": "flow",
    "label": "load",
    "lx": 170.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M240 186 V284",
    "kind": "flow",
    "label": "images",
    "lx": 250,
    "ly": 239.0,
    "anchor": "start"
   },
   {
    "d": "M136 320 H204",
    "kind": "flow",
    "label": "weights",
    "lx": 170.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M276 320 H344",
    "kind": "flow",
    "label": "forward",
    "lx": 310.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M240 396 V494",
    "kind": "flow",
    "label": "GPU arrays",
    "lx": 250,
    "ly": 449.0,
    "anchor": "start"
   },
   {
    "d": "M276 530 H344",
    "kind": "flow",
    "label": "OpenCL",
    "lx": 310.0,
    "ly": 522,
    "anchor": "middle"
   },
   {
    "d": "M100 396 V704",
    "kind": "flow",
    "label": "best weights",
    "lx": 110,
    "ly": 554.0,
    "anchor": "start"
   },
   {
    "d": "M136 740 H204",
    "kind": "flow",
    "label": "extract",
    "lx": 170.0,
    "ly": 732,
    "anchor": "middle"
   }
  ]
 },
 "narrow": {
  "w": 330,
  "h": 1210,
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
    "h": 190
   },
   {
    "id": "search",
    "label": "Model and search",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 230,
    "w": 320,
    "h": 330
   },
   {
    "id": "gpu",
    "label": "GPU runtime",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 580,
    "w": 320,
    "h": 190
   },
   {
    "id": "res",
    "label": "Results",
    "icon": null,
    "pos": "tl",
    "variant": "plain",
    "x": 5,
    "y": 790,
    "w": 320,
    "h": 190
   },
   {
    "id": "tool",
    "label": "Toolchain",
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
    "id": "mnist",
    "cx": 95,
    "top": 80,
    "icon": "digits",
    "name": "MNIST",
    "role": "handwritten digits",
    "tile": ""
   },
   {
    "id": "io",
    "cx": 235,
    "top": 80,
    "icon": "fileinput",
    "name": "LIB_IO",
    "role": ".array file reader",
    "tile": ""
   },
   {
    "id": "optim",
    "cx": 95,
    "top": 290,
    "icon": "optim",
    "name": "LIB_OPTIMIZER",
    "role": "RSO · ADE · CLPSO",
    "tile": ""
   },
   {
    "id": "functor",
    "cx": 235,
    "top": 290,
    "icon": "functor",
    "name": "LIB_FUNCTOR",
    "role": "MNIST L1 cost",
    "tile": ""
   },
   {
    "id": "nn",
    "cx": 235,
    "top": 430,
    "icon": "perceptron",
    "name": "LIB_NEURALNET",
    "role": "784-30-10 · ReLU",
    "tile": ""
   },
   {
    "id": "gpu",
    "cx": 95,
    "top": 640,
    "icon": "nvidia",
    "name": "NVIDIA GPU",
    "role": "GTX 1060 · 6 GB",
    "tile": "wide"
   },
   {
    "id": "af",
    "cx": 235,
    "top": 640,
    "icon": "arrayfire",
    "name": "ArrayFire",
    "role": "3.9 · OpenCL",
    "tile": ""
   },
   {
    "id": "logs",
    "cx": 95,
    "top": 850,
    "icon": "fileout",
    "name": "Weights + logs",
    "role": "popBest.array · txt",
    "tile": ""
   },
   {
    "id": "pandas",
    "cx": 235,
    "top": 850,
    "icon": "pandas",
    "name": "pandas",
    "role": "log extraction",
    "tile": ""
   },
   {
    "id": "cpp",
    "cx": 95,
    "top": 1060,
    "icon": "cpp",
    "name": "C++17",
    "role": "9 projects",
    "tile": ""
   },
   {
    "id": "vs",
    "cx": 235,
    "top": 1060,
    "icon": "visualstudio",
    "name": "Visual Studio",
    "role": "2022 · MSVC v143",
    "tile": ""
   }
  ],
  "edges": [
   {
    "d": "M131 110 H199",
    "kind": "flow",
    "label": "load",
    "lx": 165.0,
    "ly": 102,
    "anchor": "middle"
   },
   {
    "d": "M235 186 V284",
    "kind": "flow",
    "label": "images",
    "lx": 245,
    "ly": 239.0,
    "anchor": "start"
   },
   {
    "d": "M131 320 H199",
    "kind": "flow",
    "label": "weights",
    "lx": 165.0,
    "ly": 312,
    "anchor": "middle"
   },
   {
    "d": "M235 396 V424",
    "kind": "flow",
    "label": "forward",
    "lx": 245,
    "ly": 414.0,
    "anchor": "start"
   },
   {
    "d": "M235 536 V634",
    "kind": "flow",
    "label": "GPU arrays",
    "lx": 245,
    "ly": 589.0,
    "anchor": "start"
   },
   {
    "d": "M199 670 H131",
    "kind": "flow",
    "label": "OpenCL",
    "lx": 165.0,
    "ly": 662,
    "anchor": "middle"
   },
   {
    "d": "M131 880 H199",
    "kind": "flow",
    "label": "extract",
    "lx": 165.0,
    "ly": 872,
    "anchor": "middle"
   }
  ]
 }
},
}

export default mlOptimizationStack
