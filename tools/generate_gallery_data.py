from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Iterable

ROOT = Path(__file__).resolve().parents[1]
DESIGN_ROOT = ROOT / "design-md"
OUTPUT_FILE = ROOT / "gallery" / "gallery-data.js"
OVERRIDES_FILE = ROOT / "tools" / "brand-overrides.json"

# Load per-brand structural overrides
_OVERRIDES: dict = {}
if OVERRIDES_FILE.exists():
    _OVERRIDES = json.loads(OVERRIDES_FILE.read_text(encoding="utf-8"))

MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
]

NAME_OVERRIDES = {
    "1password": "1Password",
    "amd": "AMD",
    "asus": "ASUS",
    "bestbuy": "Best Buy",
    "clickup": "ClickUp",
    "cloudflare": "Cloudflare",
    "costco": "Costco",
    "coursera": "Coursera",
    "datadog": "Datadog",
    "digitalocean": "DigitalOcean",
    "doordash": "DoorDash",
    "dribbble": "Dribbble",
    "ebay": "eBay",
    "epicgames": "Epic Games",
    "figma": "Figma",
    "github": "GitHub",
    "gitlab": "GitLab",
    "homedepot": "Home Depot",
    "hp": "HP",
    "hubspot": "HubSpot",
    "ikea": "IKEA",
    "instacart": "Instacart",
    "intel": "Intel",
    "intercom": "Intercom",
    "klarna": "Klarna",
    "lg": "LG",
    "linkedin": "LinkedIn",
    "lowes": "Lowe's",
    "mailchimp": "Mailchimp",
    "mcdonalds": "McDonald's",
    "miro": "Miro",
    "n26": "N26",
    "netflix": "Netflix",
    "netlify": "Netlify",
    "notion": "Notion",
    "nvidia": "NVIDIA",
    "openai": "OpenAI",
    "oracle": "Oracle",
    "oneplus": "OnePlus",
    "patreon": "Patreon",
    "paypal": "PayPal",
    "playstation": "PlayStation",
    "qualcomm": "Qualcomm",
    "reddit": "Reddit",
    "realme": "realme",
    "salesforce": "Salesforce",
    "shopify": "Shopify",
    "snapchat": "Snapchat",
    "sofi": "SoFi",
    "spotify": "Spotify",
    "square": "Square",
    "starbucks": "Starbucks",
    "substack": "Substack",
    "supabase": "Supabase",
    "tiktok": "TikTok",
    "tripadvisor": "Tripadvisor",
    "uber": "Uber",
    "udemy": "Udemy",
    "venmo": "Venmo",
    "vercel": "Vercel",
    "walmart": "Walmart",
    "webflow": "Webflow",
    "wise": "Wise",
    "x": "X",
    "xbox": "Xbox",
    "xiaomi": "Xiaomi",
    "zapier": "Zapier",
    "zillow": "Zillow",
    "zoom": "Zoom",
}

HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}")
HEADING_RE = re.compile(r"^##\s+\d+\.\s+(.+)$", re.MULTILINE)
H1_RE = re.compile(r"^#\s+(.+)$", re.MULTILINE)
QUOTE_RE = re.compile(r"^>\s+(.+)$", re.MULTILINE)
FONT_RE = re.compile(r"(?:--font[\w-]*|font-family)\s*:\s*([^;]+);", re.IGNORECASE)
RADIUS_RE = re.compile(r"(?:border-radius|--[\w-]*radius[\w-]*)\s*:\s*([^;]+);", re.IGNORECASE)
SHADOW_RE = re.compile(r"(?:box-shadow|--shadow[\w-]*)\s*:\s*([^;]+);", re.IGNORECASE)
HEX_IN_TEXT_RE = re.compile(r"(#[0-9a-fA-F]{3,8})")


DEFAULT_DATASET = {
    "kpis": [
        {"label": "Qualified pipeline", "value": "$4.82M", "delta": "+12.4%", "trend": [64, 68, 70, 74, 76, 82, 84]},
        {"label": "Conversion rate", "value": "6.8%", "delta": "+0.9 pts", "trend": [48, 49, 52, 54, 55, 57, 60]},
        {"label": "Net retention", "value": "118%", "delta": "+3 pts", "trend": [82, 84, 87, 88, 90, 93, 95]},
        {"label": "MTTR", "value": "38 min", "delta": "-14%", "trend": [62, 58, 56, 52, 50, 46, 43]},
    ],
    "timeseries": {
        "labels": MONTHS,
        "series": [
            {"name": "Revenue", "values": [220, 228, 236, 248, 255, 268, 281, 289, 301, 318, 329, 344]},
            {"name": "Active users", "values": [118, 121, 126, 132, 138, 145, 149, 154, 161, 168, 173, 181]},
            {"name": "Engaged accounts", "values": [62, 64, 67, 69, 73, 78, 80, 82, 86, 90, 94, 97]},
        ],
    },
    "bars": {
        "labels": ["Enterprise", "Mid-market", "SMB", "Partner"],
        "values": [43, 28, 19, 10],
    },
    "donut": {
        "labels": ["North America", "EMEA", "APAC", "LATAM"],
        "values": [46, 26, 18, 10],
    },
    "table": [
        {"name": "Q2 expansion cohort", "owner": "Growth Ops", "score": "92", "status": "On track"},
        {"name": "Lifecycle newsletter", "owner": "Lifecycle", "score": "88", "status": "Needs review"},
        {"name": "Support escalation model", "owner": "CX Systems", "score": "95", "status": "Healthy"},
        {"name": "Executive summary pack", "owner": "BizOps", "score": "90", "status": "Ready"},
    ],
    "highlights": [
        "Pipeline growth accelerated for the third consecutive month after workflow routing updates.",
        "Engaged accounts rose faster than active users, signaling better product depth in retained cohorts.",
        "Regional mix stayed healthy, with EMEA improving conversion while APAC led expansion velocity.",
    ],
    "newsletter": {
        "subject": "Weekly operations brief: stronger conversion, lower response time",
        "preheader": "A compact look at product, ops, and lifecycle performance.",
        "eyebrow": "Weekly briefing",
        "headline": "The system is converting better while support load stays stable.",
        "body": "This synthetic newsletter is intentionally reusable across visual systems. The content stays fixed so the gallery highlights styling differences rather than information changes.",
        "cta": "Open full report",
    },
    "report": {
        "eyebrow": "Monthly report",
        "title": "Performance summary for data-rich product surfaces",
        "subtitle": "Reusable content for dashboards, widgets, reports, and newsletters.",
        "findings": [
            "Conversion improved after segmentation and routing changes were rolled out in the activation funnel.",
            "The highest-performing segment remains enterprise, but partner-assisted growth is compounding fastest.",
            "Support response time dropped without depressing satisfaction, suggesting healthier triage automation.",
        ],
    },
    "alerts": [
        {"label": "Anomaly detected", "detail": "Usage spike in APAC exceeded expected range by 18%."},
        {"label": "Report scheduled", "detail": "Board-ready summary will publish at 08:00 tomorrow."},
    ],
}


def title_from_slug(slug: str) -> str:
    if slug in NAME_OVERRIDES:
        return NAME_OVERRIDES[slug]
    return " ".join(part.capitalize() for part in slug.replace("-", " ").split())


def clean_markdown(text: str) -> str:
    text = re.sub(r"`+", "", text)
    text = re.sub(r"\*+", "", text)
    text = re.sub(r"\[(.*?)\]\([^)]*\)", r"\1", text)
    text = text.replace("|", " ")
    return re.sub(r"\s+", " ", text).strip()


def dedupe_keep_order(values: Iterable[str]) -> list[str]:
    seen = set()
    output = []
    for value in values:
        value = value.strip()
        if not value or value in seen:
            continue
        seen.add(value)
        output.append(value)
    return output


def split_font_families(value: str) -> list[str]:
    parts = []
    for piece in value.split(","):
        piece = piece.strip().strip("'\"")
        if not piece:
            continue
        if piece.lower() in {"sans-serif", "serif", "monospace", "system-ui", "ui-serif", "ui-monospace"}:
            continue
        parts.append(piece)
    return parts


def hex_to_rgb(color: str) -> tuple[int, int, int]:
    color = color.lstrip("#")
    if len(color) == 3:
        color = "".join(ch * 2 for ch in color)
    if len(color) >= 6:
        color = color[:6]
    return int(color[0:2], 16), int(color[2:4], 16), int(color[4:6], 16)


def luminance(color: str) -> float:
    r, g, b = [channel / 255 for channel in hex_to_rgb(color)]

    def convert(channel: float) -> float:
        if channel <= 0.03928:
            return channel / 12.92
        return ((channel + 0.055) / 1.055) ** 2.4

    r, g, b = convert(r), convert(g), convert(b)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast_ratio(color_a: str, color_b: str) -> float:
    lum_a = luminance(color_a)
    lum_b = luminance(color_b)
    lighter = max(lum_a, lum_b)
    darker = min(lum_a, lum_b)
    return (lighter + 0.05) / (darker + 0.05)


def pick_text_for_bg(bg: str, preferred: str | None = None) -> str:
    candidates = [preferred, "#111111", "#ffffff", "#1f2937", "#f8fafc"]
    best = None
    best_score = -1.0
    for candidate in candidates:
        if not candidate:
            continue
        if not HEX_RE.fullmatch(candidate):
            continue
        score = contrast_ratio(bg, candidate)
        if score > best_score:
            best = candidate
            best_score = score
    return best or ("#111111" if luminance(bg) > 0.45 else "#ffffff")


def lighten(color: str, amount: float) -> str:
    r, g, b = hex_to_rgb(color)
    r = round(r + (255 - r) * amount)
    g = round(g + (255 - g) * amount)
    b = round(b + (255 - b) * amount)
    return f"#{r:02x}{g:02x}{b:02x}"


def darken(color: str, amount: float) -> str:
    r, g, b = hex_to_rgb(color)
    r = round(r * (1 - amount))
    g = round(g * (1 - amount))
    b = round(b * (1 - amount))
    return f"#{r:02x}{g:02x}{b:02x}"


ROLE_KEYWORDS = {
    "accent": ["brand", "accent", "primary", "cta", "signature", "violet", "blue", "teal", "green", "orange", "pink", "red", "yellow", "indigo", "purple"],
    "bg": ["background default", "page canvas", "canvas", "page", "paper", "white", "background", "bg", "surface base", "base background"],
    "surface": ["surface", "card", "panel", "muted", "soft", "elevated", "secondary background", "mist", "wash", "section"],
    "text": ["text default", "text", "body", "ink", "foreground", "fg", "headline", "content"],
    "border": ["border", "divider", "stroke", "line"],
    "success": ["success", "positive", "open"],
    "warning": ["warning", "attention", "amber", "yellow", "caution"],
    "danger": ["danger", "error", "critical", "destructive", "negative", "closed"],
}


def score_role(label: str, role: str, color: str) -> float:
    label = label.lower()
    score = 0.0
    for keyword in ROLE_KEYWORDS[role]:
        if keyword in label:
            score += 2.5 if " " in keyword else 1.4
    if role == "accent":
        if any(term in label for term in ["text", "body", "background", "surface", "border", "muted", "gray", "grey"]):
            score -= 2.2
        if 0.08 < luminance(color) < 0.75:
            score += 0.5
    elif role == "bg":
        if luminance(color) > 0.75:
            score += 1.2
    elif role == "surface":
        if luminance(color) > 0.7:
            score += 0.8
    elif role == "text":
        if luminance(color) < 0.35:
            score += 1.2
    elif role == "border":
        if 0.35 < luminance(color) < 0.92:
            score += 0.6
    return score


def extract_sections(text: str) -> dict[str, str]:
    matches = list(HEADING_RE.finditer(text))
    sections: dict[str, str] = {}
    for index, match in enumerate(matches):
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        sections[match.group(1).strip().lower()] = text[start:end].strip()
    return sections


def extract_color_candidates(text: str) -> list[dict[str, str]]:
    candidates = []
    for line in text.splitlines():
        hexes = HEX_IN_TEXT_RE.findall(line)
        if not hexes:
            continue
        label = clean_markdown(HEX_IN_TEXT_RE.sub(" ", line))
        if not label:
            label = "color"
        for color in hexes:
            candidates.append({"label": label, "color": color.lower()})
    return candidates


def choose_role_color(candidates: list[dict[str, str]], role: str, used: set[str], fallback: str) -> str:
    ranked = []
    for candidate in candidates:
        color = candidate["color"]
        label = candidate["label"]
        score = score_role(label, role, color)
        if color in used:
            score -= 1.0
        ranked.append((score, color))
    ranked.sort(key=lambda item: item[0], reverse=True)
    if ranked and ranked[0][0] > 0:
        chosen = ranked[0][1]
        used.add(chosen)
        return chosen
    return fallback


def extract_fonts(text: str) -> dict[str, str]:
    families = []
    for match in FONT_RE.findall(text):
        families.extend(split_font_families(match))
    families = dedupe_keep_order(families)

    mono_candidates = [name for name in families if any(token in name.lower() for token in ["mono", "code", "menlo", "consolas"]) ]
    sans_candidates = [name for name in families if name not in mono_candidates]

    display = sans_candidates[0] if sans_candidates else "Inter"
    body = sans_candidates[1] if len(sans_candidates) > 1 else display
    mono = mono_candidates[0] if mono_candidates else "JetBrains Mono"
    return {
        "display": display,
        "body": body,
        "mono": mono,
    }


NUMERIC_PX_RE = re.compile(r"(\d+(?:\.\d+)?)px")


def extract_radii(text: str) -> dict[str, str]:
    raw = []
    for match in RADIUS_RE.findall(text):
        raw.append(match.strip())
    for match in re.findall(r"border-radius\s*\|\s*`?([^`|]+)`?", text, re.IGNORECASE):
        raw.append(match.strip())

    values = dedupe_keep_order(raw)
    pill = next((value for value in values if "999" in value or "50%" in value), "999px")
    numeric = []
    for value in values:
        found = NUMERIC_PX_RE.search(value)
        if found:
            number = float(found.group(1))
            if number < 100:
                numeric.append(number)
    numeric = sorted(set(numeric))
    if not numeric:
        return {"sm": "6px", "md": "10px", "lg": "16px", "pill": pill}
    sm = numeric[0]
    md = numeric[min(len(numeric) - 1, max(0, len(numeric) // 2))]
    lg = numeric[-1]
    return {"sm": f"{int(sm)}px", "md": f"{int(md)}px", "lg": f"{int(lg)}px", "pill": pill}


SPACING_RE = re.compile(r"(?:--space[\w-]*|--spacing[\w-]*)\s*[:|]\s*`?([^`|;]+)", re.IGNORECASE)


def extract_spacing(text: str) -> list[int]:
    values = []
    for match in SPACING_RE.findall(text):
        found = NUMERIC_PX_RE.search(match)
        if found:
            values.append(int(float(found.group(1))))
    for line in text.splitlines():
        if "space" in line.lower() and "px" in line.lower():
            for found in NUMERIC_PX_RE.findall(line):
                values.append(int(float(found)))
    values = sorted(set(value for value in values if 0 < value <= 128))
    if len(values) >= 4:
        return values[:8]
    return [4, 8, 12, 16, 24, 32, 48, 64]


def extract_shadows(text: str) -> dict[str, str]:
    shadows = dedupe_keep_order([match.strip() for match in SHADOW_RE.findall(text)])
    if not shadows:
        return {
            "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
            "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
            "lg": "0 20px 50px rgba(15, 23, 42, 0.16)",
        }
    sm = shadows[0]
    md = shadows[min(len(shadows) - 1, 1)]
    lg = shadows[min(len(shadows) - 1, 2)]
    return {"sm": sm, "md": md, "lg": lg}


def extract_density(text: str) -> str:
    lower = text.lower()
    if "high density" in lower or "medium-to-high" in lower:
        return "high"
    if "low-to-medium" in lower or "medium density" in lower:
        return "medium"
    if "low density" in lower:
        return "low"
    return "medium"


def extract_summary(text: str) -> str:
    quote = QUOTE_RE.search(text)
    if quote:
        return quote.group(1).strip()
    paragraphs = [clean_markdown(block) for block in text.split("\n\n") if block.strip()]
    for paragraph in paragraphs:
        if len(paragraph) > 70:
            return paragraph
    return paragraphs[0] if paragraphs else "Reusable brand-style reference for sample data applications."


def extract_name(text: str, slug: str) -> str:
    match = H1_RE.search(text)
    if not match:
        return title_from_slug(slug)
    heading = clean_markdown(match.group(1))
    heading = re.sub(r"\s+Design System.*$", "", heading, flags=re.IGNORECASE).strip()
    heading = re.sub(r"^DESIGN\.md\s*-\s*", "", heading, flags=re.IGNORECASE).strip()
    if heading:
        return heading
    return title_from_slug(slug)


COMPONENT_PATTERNS = {
    "button": re.compile(r"\.button[\w-]*\s*\{([^}]+)\}", re.IGNORECASE | re.MULTILINE),
    "card": re.compile(r"\.card[\w-]*\s*\{([^}]+)\}", re.IGNORECASE | re.MULTILINE),
    "input": re.compile(r"\.input[\w-]*\s*\{([^}]+)\}", re.IGNORECASE | re.MULTILINE),
}


def extract_component_css(text: str) -> dict[str, str]:
    styles = {}
    for key, pattern in COMPONENT_PATTERNS.items():
        match = pattern.search(text)
        styles[key] = clean_markdown(match.group(1)) if match else ""
    return styles


CATEGORY_MAP = {
    "developer": ["github", "gitlab", "stripe", "vercel", "cloudflare", "datadog", "docker", "figma", "linear", "notion", "openai", "supabase"],
    "finance": ["paypal", "venmo", "wise", "klarna", "affirm", "coinbase", "robinhood", "revolut", "brex", "square", "sofi", "monzo", "n26"],
    "retail": ["amazon", "target", "walmart", "costco", "ikea", "lowes", "homedepot", "bestbuy", "nike", "wayfair", "etsy", "ebay"],
    "media": ["netflix", "spotify", "tiktok", "reddit", "discord", "x", "threads", "twitch", "substack", "medium"],
}


def category_for_slug(slug: str) -> str:
    for category, slugs in CATEGORY_MAP.items():
        if slug in slugs:
            return category
    return "saas"


def build_theme(path: Path) -> dict:
    slug = path.parent.name
    text = path.read_text(encoding="utf-8")
    colors = extract_color_candidates(text)
    used: set[str] = set()

    bg = choose_role_color(colors, "bg", used, "#ffffff")
    surface = choose_role_color(colors, "surface", used, lighten(bg, 0.05) if luminance(bg) < 0.5 else darken(bg, 0.03))
    accent = choose_role_color(colors, "accent", used, "#2563eb")
    accent_alt = choose_role_color(colors, "accent", used, lighten(accent, 0.18) if luminance(accent) < 0.5 else darken(accent, 0.12))
    text_color = choose_role_color(colors, "text", used, pick_text_for_bg(bg))
    border = choose_role_color(colors, "border", used, darken(bg, 0.12) if luminance(bg) > 0.5 else lighten(bg, 0.22))
    success = choose_role_color(colors, "success", used, "#16a34a")
    warning = choose_role_color(colors, "warning", used, "#f59e0b")
    danger = choose_role_color(colors, "danger", used, "#dc2626")

    if contrast_ratio(bg, text_color) < 4.2:
        text_color = pick_text_for_bg(bg, text_color)

    muted_text = lighten(text_color, 0.35) if luminance(bg) < 0.3 else darken(text_color, 0.25)
    chart_grid = lighten(border, 0.18) if luminance(bg) < 0.3 else darken(border, 0.08)
    chart_fill = lighten(accent, 0.35) if luminance(accent) < 0.55 else darken(accent, 0.12)
    fonts = extract_fonts(text)
    radii = extract_radii(text)
    shadows = extract_shadows(text)
    spacing = extract_spacing(text)
    components = extract_component_css(text)
    summary = extract_summary(text)

    return {
        "slug": slug,
        "name": extract_name(text, slug),
        "title": title_from_slug(slug),
        "category": category_for_slug(slug),
        "summary": summary,
        "density": extract_density(text),
        "source": f"design-md/{slug}/DESIGN.md",
        "colors": {
            "bg": bg,
            "surface": surface,
            "accent": accent,
            "accentAlt": accent_alt,
            "text": text_color,
            "mutedText": muted_text,
            "border": border,
            "success": success,
            "warning": warning,
            "danger": danger,
            "grid": chart_grid,
            "chartFill": chart_fill,
        },
        "fonts": fonts,
        "radius": radii,
        "shadow": shadows,
        "spacing": spacing,
        "components": components,
        "overrides": _OVERRIDES.get(slug, {}),
    }


SAMPLE_NOTES = {
    "dashboard": "Synthetic dashboard using shared KPI, trend, segment, and status data.",
    "widgets": "Compact widget tray for graph-heavy applications and embeddable summaries.",
    "report": "Multi-section report treatment with metrics, narrative findings, and a compact chart.",
    "newsletter": "Email-style summary card with a reusable briefing headline, KPI strip, and CTA.",
}


def build_payload() -> dict:
    theme_files = sorted(DESIGN_ROOT.glob("*/DESIGN.md"))
    themes = [build_theme(path) for path in theme_files]
    return {
        "meta": {
            "generatedAt": "2026-05-01",
            "themeCount": len(themes),
            "previewTypes": ["dashboard", "widgets", "report", "newsletter"],
            "notes": SAMPLE_NOTES,
        },
        "dataset": DEFAULT_DATASET,
        "themes": themes,
    }


def main() -> None:
    payload = build_payload()
    OUTPUT_FILE.write_text(
        "window.GALLERY_DATA = " + json.dumps(payload, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUTPUT_FILE} with {payload['meta']['themeCount']} themes")


if __name__ == "__main__":
    main()
