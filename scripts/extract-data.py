"""Builds src/data/*.json from clones of the project repositories.

    python3 scripts/extract-data.py ~/code/repos

The folder holds deep-ofi and grid-trading as cloned from GitHub.
Every file keeps the repository and the commit its numbers come from.
Needs pandas and numpy.
"""

import base64
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import pandas as pd

OUT = Path(__file__).resolve().parent.parent / "src" / "data"
STUDENT_29 = 2.045229642  # 97.5 % quantile, 30 test days


def source(repo: Path) -> dict:
    commit = subprocess.run(
        ["git", "-C", str(repo), "rev-parse", "--short", "HEAD"],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return {"repo": repo.name, "commit": commit}


def write(name: str, data: dict) -> None:
    (OUT / name).write_text(json.dumps(data, separators=(",", ":")) + "\n")
    print(name, (OUT / name).stat().st_size, "bytes")


def numbers(values, digits: int = 3) -> list[float]:
    return [round(float(v), digits) for v in values]


def deep_ofi(repo: Path) -> None:
    tables = repo / "reports" / "tables"
    runs = pd.read_csv(repo / "reports" / "results_kolm.csv")
    # ARX-ALL is the ridge fitted on every training window: the linear model of the paper.
    models = {"ARX-ALL": "linear", "MLP": "mlp", "LSTM": "lstm"}
    main = runs[runs.clipped & (runs.variant == "corrected") & (runs.seed == 42) & runs.model.isin(models)]
    main = main.assign(model=main.model.map(models), r2=main.test_r2 * 100)

    of = main[main.input == "OF"]
    days = of.groupby(["date", "stock", "model"]).r2.mean().groupby(["date", "model"]).mean().unstack()

    horizons = {}
    for name in ["OF", "OFI", "LOB"]:
        by = main[main.input == name].groupby(["horizon", "model"]).r2.mean().unstack()
        horizons[name] = {m: numbers(by[m]) for m in models.values()}

    per_day = of.groupby(["stock", "date", "model"]).r2.mean().unstack()
    gap = (per_day.lstm - per_day.linear).unstack("date")
    mean, half = gap.mean(axis=1), STUDENT_29 * gap.std(axis=1, ddof=1) / np.sqrt(gap.shape[1])
    ticks = pd.read_csv(tables / "sample.csv").set_index("stock").spread_ticks
    bets = pd.read_csv(tables / "kolm_bets.csv").query("input == 'OF'").set_index(["model", "stock"])
    cover = bets.edge_strong_bps / bets.spread_strong_bps * 100
    stocks = [
        {
            "stock": s,
            "linear": round(per_day.linear[s].mean(), 2),
            "lstm": round(per_day.lstm[s].mean(), 2),
            "gap": round(mean[s], 2),
            "low": round(mean[s] - half[s], 2),
            "high": round(mean[s] + half[s], 2),
            "ticks": round(ticks[s], 1),
            "coverLstm": round(cover["LSTM", s], 1),
            "coverLinear": round(cover["ARX", s], 1),
        }
        for s in mean.sort_values(ascending=False).index
    ]

    steps = pd.read_csv(tables / "kolm_steps.csv").query("clipped").set_index(["model", "variant"])["mean"]
    cleaning = {
        m: numbers([steps[k, v] for v in ["unmerged", "no-latency", "corrected"]], 2)
        for k, m in [("ARX", "linear"), ("LSTM", "lstm")]
    }
    write("deep-ofi.json", {
        "source": source(repo),
        "days": list(days.index),
        "daily": {m: numbers(days[m]) for m in models.values()},
        "horizonSteps": sorted(main.horizon.unique().tolist()),
        "horizons": horizons,
        "stocks": stocks,
        "cleaning": cleaning,
    })


def grid_trading(repo: Path) -> None:
    page = next((repo / "data" / "results").glob("chart_USDJPY*.html")).read_text()
    at = page.index("[", page.rindex("Plotly.newPlot("))
    traces, end = json.JSONDecoder().raw_decode(page[at:])
    layout = json.JSONDecoder().raw_decode(page[page.index("{", at + end):])[0]
    price = next(t for t in traces if t["type"] == "candlestick")
    column = lambda c: numbers(np.frombuffer(base64.b64decode(price[c]["bdata"]), dtype=price[c]["dtype"]), 2)
    write("grid-usdjpy.json", {
        "source": source(repo),
        "days": [d[:10] for d in price["x"]],
        **{c: column(c) for c in ["open", "high", "low", "close"]},
        "levels": numbers(sorted({s["y0"] for s in layout["shapes"]}), 2),
    })


if __name__ == "__main__":
    repos = Path(sys.argv[1]).expanduser()
    deep_ofi(repos / "deep-ofi")
    grid_trading(repos / "grid-trading")
