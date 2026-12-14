# Configuration file for the Sphinx documentation builder of @hdwallet/bip38.
# https://www.sphinx-doc.org/en/master/usage/configuration.html

import datetime
import os
import re
from pathlib import Path

# -- Project information -----------------------------------------------------

_PACKAGE_ROOT = Path(__file__).resolve().parent.parent
_TS_INFO = _PACKAGE_ROOT / "src" / "info.ts"


def _parse_ts_exports(ts_path: Path) -> dict:
    """Reads the ``export const __name__ = ...`` values of info.ts."""
    if not ts_path.exists():
        return {}
    txt = ts_path.read_text(encoding="utf-8")
    txt = "\n".join(("" if re.match(r"^\s*//", ln) else ln) for ln in txt.splitlines())
    pat = re.compile(r"export\s+const\s+(__\w+__)\s*:\s*[^=]+=\s*(.+?);")
    out = {}
    for m in pat.finditer(txt):
        key, raw = m.group(1), m.group(2).strip()
        if raw[:1] in ("'", '"', "`") and raw.endswith(raw[:1]):
            out[key] = raw[1:-1]
        else:
            out[key] = raw
    return out


_ts = _parse_ts_exports(_TS_INFO)

project = "BIP38"
author = _ts.get("__author__")
release = _ts.get("__version__")
copyright = f"2023-{datetime.datetime.now().year}, {author}"

master_doc = "toctree"

# -- General configuration ---------------------------------------------------

extensions = [
    "sphinx_js",
]

templates_path = ["_templates"]
exclude_patterns = []

# -- TypeScript sources for sphinx-js, read with TypeDoc -----------------------

js_language = "typescript"
js_source_path = str(_PACKAGE_ROOT / "src")
jsdoc_config_path = "typedoc.json"

# -- Options for HTML output -------------------------------------------------

html_theme = "furo"
# The sidebar shows "BIP-0038" (templates/sidebar/brand.html) above the version, like python-bip38
html_title = f"v{release}"
html_static_path = ["_static", "_static/css"]


def setup(sphinx):
    sphinx.add_css_file("css/bip38.css")
