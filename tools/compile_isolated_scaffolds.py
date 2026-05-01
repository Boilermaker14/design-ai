from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DESIGN_ROOT = ROOT / "design-md"
OUT_FILE = ROOT / "gallery" / "brand-scaffolds.json"


def pick(patterns: list[tuple[str, str]], text: str, default: str) -> str:
    for regex, value in patterns:
        if re.search(regex, text, flags=re.IGNORECASE):
            return value
    return default


def compile_scaffold(slug: str, content: str) -> dict:
    text = content.lower()

    layout = pick(
        [
            (r"(editorial|serif|reading|newspaper|article)", "editorial_column"),
            (r"(cinematic|poster|hero image|full-bleed|movie|streaming)", "cinema_hero"),
            (r"(console|technical|developer|monospace|terminal|ops)", "technical_console"),
            (r"(retail|commerce|cart|deal|promo|sale)", "retail_stack"),
            (r"(fintech|bank|trust|payments|card|wallet)", "finance_panel"),
            (r"(playful|fun|illustration|mascot|gamified)", "playful_board"),
            (r"(premium device|hardware|product hero|minimal chrome)", "premium_showcase"),
            (r"(enterprise|b2b|admin|dashboard|workflow)", "enterprise_workbench"),
        ],
        text,
        "modular_surface",
    )

    density = pick(
        [
            (r"(ultra[- ]?dense|high density|compact)", "dense"),
            (r"(airy|generous whitespace|minimal)", "airy"),
        ],
        text,
        "normal",
    )

    tone = pick(
        [
            (r"(dark|black|charcoal|near-black)", "dark"),
            (r"(warm|cream|neutral|hospitality)", "warm"),
            (r"(clean white|minimal|monochrome)", "light"),
        ],
        text,
        "light",
    )

    chart_style = pick(
        [
            (r"(sparkline|minimal chart|subtle trend)", "spark"),
            (r"(line chart|trend line)", "line"),
            (r"(bar chart|segment|category)", "bars"),
            (r"(donut|pie)", "donut"),
        ],
        text,
        "line",
    )

    headline_style = pick(
        [
            (r"(ultra|very bold|heavy|display)", "heavy"),
            (r"(serif|editorial)", "serif"),
            (r"(mono|monospace)", "mono"),
        ],
        text,
        "normal",
    )

    component_bias = pick(
        [
            (r"(pill radius|rounded|999px|capsule)", "pill"),
            (r"(sharp|hard edge|square)", "sharp"),
        ],
        text,
        "soft",
    )

    section_order = {
        "cinema_hero": ["hero", "kpis", "trend", "segments", "meta"],
        "technical_console": ["sysbar", "kpis", "table", "trend", "meta"],
        "editorial_column": ["masthead", "quote", "kpis", "trend", "meta"],
        "retail_stack": ["promo", "kpis", "segments", "cta", "meta"],
        "finance_panel": ["account", "kpis", "trend", "signals", "meta"],
        "playful_board": ["band", "kpis", "trend", "cta", "meta"],
        "premium_showcase": ["hero", "specs", "trend", "meta"],
        "enterprise_workbench": ["nav", "kpis", "trend", "table", "meta"],
        "modular_surface": ["header", "kpis", "trend", "meta"],
    }[layout]

    source_hash = hashlib.sha256(content.encode("utf-8")).hexdigest()[:16]

    return {
        "slug": slug,
        "layout": layout,
        "density": density,
        "tone": tone,
        "chartStyle": chart_style,
        "headlineStyle": headline_style,
        "componentBias": component_bias,
        "sectionOrder": section_order,
        "isolation": {
            "source": f"design-md/{slug}/DESIGN.md",
            "sourceHash16": source_hash,
            "compiledFromSingleFile": True,
        },
    }


def main() -> None:
    files = sorted(DESIGN_ROOT.glob("*/DESIGN.md"))
    scaffolds: dict[str, dict] = {}
    audit: list[dict] = []

    for path in files:
        slug = path.parent.name
        content = path.read_text(encoding="utf-8", errors="ignore")
        scaffold = compile_scaffold(slug, content)
        scaffolds[slug] = scaffold
        audit.append(
            {
                "slug": slug,
                "source": scaffold["isolation"]["source"],
                "sourceHash16": scaffold["isolation"]["sourceHash16"],
                "compiledFromSingleFile": True,
            }
        )

    payload = {
        "meta": {
            "count": len(scaffolds),
            "mode": "strict-single-file-isolation",
            "notes": "Each brand scaffold is compiled only from its own DESIGN.md without cross-brand reads.",
        },
        "scaffolds": scaffolds,
        "audit": audit,
    }

    OUT_FILE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote {OUT_FILE} with {len(scaffolds)} isolated scaffolds")


if __name__ == "__main__":
    main()
