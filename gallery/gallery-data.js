window.GALLERY_DATA = {
  "meta": {
    "generatedAt": "2026-05-01",
    "themeCount": 116,
    "previewTypes": [
      "dashboard",
      "widgets",
      "report",
      "newsletter"
    ],
    "notes": {
      "dashboard": "Synthetic dashboard using shared KPI, trend, segment, and status data.",
      "widgets": "Compact widget tray for graph-heavy applications and embeddable summaries.",
      "report": "Multi-section report treatment with metrics, narrative findings, and a compact chart.",
      "newsletter": "Email-style summary card with a reusable briefing headline, KPI strip, and CTA."
    }
  },
  "dataset": {
    "kpis": [
      {
        "label": "Qualified pipeline",
        "value": "$4.82M",
        "delta": "+12.4%",
        "trend": [
          64,
          68,
          70,
          74,
          76,
          82,
          84
        ]
      },
      {
        "label": "Conversion rate",
        "value": "6.8%",
        "delta": "+0.9 pts",
        "trend": [
          48,
          49,
          52,
          54,
          55,
          57,
          60
        ]
      },
      {
        "label": "Net retention",
        "value": "118%",
        "delta": "+3 pts",
        "trend": [
          82,
          84,
          87,
          88,
          90,
          93,
          95
        ]
      },
      {
        "label": "MTTR",
        "value": "38 min",
        "delta": "-14%",
        "trend": [
          62,
          58,
          56,
          52,
          50,
          46,
          43
        ]
      }
    ],
    "timeseries": {
      "labels": [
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
        "Dec"
      ],
      "series": [
        {
          "name": "Revenue",
          "values": [
            220,
            228,
            236,
            248,
            255,
            268,
            281,
            289,
            301,
            318,
            329,
            344
          ]
        },
        {
          "name": "Active users",
          "values": [
            118,
            121,
            126,
            132,
            138,
            145,
            149,
            154,
            161,
            168,
            173,
            181
          ]
        },
        {
          "name": "Engaged accounts",
          "values": [
            62,
            64,
            67,
            69,
            73,
            78,
            80,
            82,
            86,
            90,
            94,
            97
          ]
        }
      ]
    },
    "bars": {
      "labels": [
        "Enterprise",
        "Mid-market",
        "SMB",
        "Partner"
      ],
      "values": [
        43,
        28,
        19,
        10
      ]
    },
    "donut": {
      "labels": [
        "North America",
        "EMEA",
        "APAC",
        "LATAM"
      ],
      "values": [
        46,
        26,
        18,
        10
      ]
    },
    "table": [
      {
        "name": "Q2 expansion cohort",
        "owner": "Growth Ops",
        "score": "92",
        "status": "On track"
      },
      {
        "name": "Lifecycle newsletter",
        "owner": "Lifecycle",
        "score": "88",
        "status": "Needs review"
      },
      {
        "name": "Support escalation model",
        "owner": "CX Systems",
        "score": "95",
        "status": "Healthy"
      },
      {
        "name": "Executive summary pack",
        "owner": "BizOps",
        "score": "90",
        "status": "Ready"
      }
    ],
    "highlights": [
      "Pipeline growth accelerated for the third consecutive month after workflow routing updates.",
      "Engaged accounts rose faster than active users, signaling better product depth in retained cohorts.",
      "Regional mix stayed healthy, with EMEA improving conversion while APAC led expansion velocity."
    ],
    "newsletter": {
      "subject": "Weekly operations brief: stronger conversion, lower response time",
      "preheader": "A compact look at product, ops, and lifecycle performance.",
      "eyebrow": "Weekly briefing",
      "headline": "The system is converting better while support load stays stable.",
      "body": "This synthetic newsletter is intentionally reusable across visual systems. The content stays fixed so the gallery highlights styling differences rather than information changes.",
      "cta": "Open full report"
    },
    "report": {
      "eyebrow": "Monthly report",
      "title": "Performance summary for data-rich product surfaces",
      "subtitle": "Reusable content for dashboards, widgets, reports, and newsletters.",
      "findings": [
        "Conversion improved after segmentation and routing changes were rolled out in the activation funnel.",
        "The highest-performing segment remains enterprise, but partner-assisted growth is compounding fastest.",
        "Support response time dropped without depressing satisfaction, suggesting healthier triage automation."
      ]
    },
    "alerts": [
      {
        "label": "Anomaly detected",
        "detail": "Usage spike in APAC exceeded expected range by 18%."
      },
      {
        "label": "Report scheduled",
        "detail": "Board-ready summary will publish at 08:00 tomorrow."
      }
    ]
  },
  "themes": [
    {
      "slug": "1password",
      "name": "1Password",
      "title": "1Password",
      "category": "saas",
      "summary": "Identity and access security with a calm, premium SaaS frame. 1Password's public site uses deep indigo and blue gradients, white surfaces, rounded cards, and a modern sans stack to make security feel approachable and controlled.",
      "density": "medium",
      "source": "design-md/1password/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eaf2ff",
        "accent": "#3b82f6",
        "accentAlt": "#3b82f6",
        "text": "#172033",
        "mutedText": "#111826",
        "border": "#dce4f0",
        "success": "#16825d",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad2dd",
        "chartFill": "#80aef9"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 28px rgba(19,35,58,.08)",
        "md": "0 8px 18px rgba(19,35,58,.06)",
        "lg": "0 16px 32px rgba(19,35,58,.1)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#3b82f6; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #dce4f0; border-radius:24px; box-shadow:0 14px 28px rgba(19,35,58,.08);",
        "input": "background:#fff; border:1px solid #dce4f0; border-radius:14px; min-height:46px; padding:12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "medium",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Deep indigo brand frame with pill CTAs on white 24px-radius cards"
      }
    },
    {
      "slug": "acer",
      "name": "Acer",
      "title": "Acer",
      "category": "saas",
      "summary": "Accessible performance technology with sharp retail clarity. Acer's current public site combines deep charcoal framing, bright green accents, white commerce surfaces, and product-family storytelling around AI PCs, gaming, business, and sustainability, creating a tech storefront that feels energetic, broad, and easy to browse.",
      "density": "medium",
      "source": "design-md/acer/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f6f8",
        "accent": "#83b81a",
        "accentAlt": "#83b81a",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#d7dde5",
        "success": "#148a58",
        "warning": "#be7b00",
        "danger": "#d14343",
        "grid": "#c6cbd3",
        "chartFill": "#aed16a"
      },
      "fonts": {
        "display": "Acer Foco",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 28px rgba(17, 17, 17, 0.06)",
        "md": "0 0 0 4px rgba(205, 232, 139, 0.42)",
        "lg": "0 8px 18px rgba(17, 17, 17, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #83b81a; color: #111111; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2937; border: 1px solid #d7dde5; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright Acer green on black/charcoal contrast with gaming-to-mainstream product merchandising"
      }
    },
    {
      "slug": "adobe",
      "name": "Adobe",
      "title": "Adobe",
      "category": "saas",
      "summary": "Creative software and digital experience tooling with a bold brand spine. Adobe's current public site uses `Adobe Clean`, relying on black (`#000000`), white (`#FFFFFF`), soft gray (`#F5F5F5`), deep charcoal (`#2C2C2C`), and Adobe red (`#FA0F00`) across product cards, commerce modules, and AI-focused feature blocks.",
      "density": "medium",
      "source": "design-md/adobe/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#fa0f00",
        "accentAlt": "#fa0f00",
        "text": "#2c2c2c",
        "mutedText": "#212121",
        "border": "#dadada",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c9c9c9",
        "chartFill": "#fc6359"
      },
      "fonts": {
        "display": "Adobe Clean",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 24px rgba(0, 0, 0, 0.06)",
        "md": "0 16px 36px rgba(0, 0, 0, 0.10)",
        "lg": "0 16px 36px rgba(0, 0, 0, 0.10)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #000000; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #2c2c2c; border: 1px solid #dadada; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Pure black/white backbone with Adobe red as sole brand accent and large product-app tile system"
      }
    },
    {
      "slug": "affirm",
      "name": "Affirm",
      "title": "Affirm",
      "category": "finance",
      "summary": "Buy-now-pay-later fintech with deep blue trust, consumer-retail clarity, and installment-friendly messaging. Affirm's public site uses navy and blue accents, white surfaces, rounded cards, and purchase-focused financial education.",
      "density": "medium",
      "source": "design-md/affirm/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8ff",
        "accent": "#1a5cff",
        "accentAlt": "#1a5cff",
        "text": "#102a43",
        "mutedText": "#0c2032",
        "border": "#dce5f5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad3e1",
        "chartFill": "#6a95ff"
      },
      "fonts": {
        "display": "Calibre",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(16,42,67,.06)",
        "md": "0 12px 24px rgba(16,42,67,.06)",
        "lg": "0 12px 24px rgba(16,42,67,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#1a5cff; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #dce5f5; border-radius:20px; box-shadow:0 12px 24px rgba(16,42,67,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Navy trust anchor with bright blue pill CTAs and installment-plan education layout"
      }
    },
    {
      "slug": "airbnb",
      "name": "Airbnb",
      "title": "Airbnb",
      "category": "saas",
      "summary": "Hospitality marketplace with polished editorial warmth. The current public site ships `Airbnb Cereal VF` and pairs crisp white (`#FFFFFF`) and soft neutral surfaces (`#F7F7F7`, `#F7F6F2`, `#F5F1EA`) with dark charcoal text (`#222222`), quiet secondary gray (`#6A6A6A`), generous radii, elevated floating search surfaces, and signature Airbnb coral (`#FF385C`) with a deeper product red (`#E00B41`) and the live rausch gradient (`#E61E4D` -> `#E31C5F` -> `#D70466`).",
      "density": "medium",
      "source": "design-md/airbnb/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#ff385c",
        "accentAlt": "#ff385c",
        "text": "#222222",
        "mutedText": "#1a1a1a",
        "border": "#ebebeb",
        "success": "#12a139",
        "warning": "#e07912",
        "danger": "#c13515",
        "grid": "#d8d8d8",
        "chartFill": "#ff7e95"
      },
      "fonts": {
        "display": "Airbnb Cereal VF",
        "body": "Circular",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 6px 20px rgba(0, 0, 0, 0.2)",
        "md": "0 0 0 2px #ffffff, 0 0 0 4px #222222",
        "lg": "0 8px 28px rgba(0, 0, 0, 0.28)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #ff385c; color: #ffffff; border: none; border-radius: 12px; min-height: 48px; padding: 14px 24px; font-size: 16px; font-weight: 500; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2); transition: transform 100ms ease, box-shadow 200ms ease, background 200ms ease;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "moderate",
        "specialNote": "Warm capiz/hapuna neutrals, rausch coral gradient, photography-first listing cards with frosted elevated search"
      }
    },
    {
      "slug": "amazon",
      "name": "Amazon",
      "title": "Amazon",
      "category": "retail",
      "summary": "### Primary Colors Color Name Hex Code RGB Usage ------------ ---------- ----- ------- Amazon Orange #FF9900 rgb(255, 153, 0) Primary brand color, buttons, accents, links on dark backgrounds Amazon Dark Navy #131921 rgb(19, 25, 33) Primary header, footer background Amazon Navy #232F3E rgb(35, 47, 62) Secondary header, navigation panels",
      "density": "medium",
      "source": "design-md/amazon/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eaeded",
        "accent": "#ff9900",
        "accentAlt": "#ffd814",
        "text": "#0f1111",
        "mutedText": "#0b0d0d",
        "border": "#f7dfa5",
        "success": "#067d62",
        "warning": "#f0ad4e",
        "danger": "#b12704",
        "grid": "#e3cd98",
        "chartFill": "#ffbd59"
      },
      "fonts": {
        "display": "Amazon Ember",
        "body": "Arial",
        "mono": "Amazon Ember Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "8px",
        "lg": "20px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 2px 5px 0 rgba(213, 217, 217, 0.5)",
        "md": "0 1px 3px rgba(0, 0, 0, 0.2) inset",
        "lg": "0 4px 12px rgba(0, 0, 0, 0.15)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "",
        "card": "",
        "input": "width: 100%; padding: 8px 10px; border: 1px solid #A6A6A6; border-radius: 4px; font-size: 13px; color: #0F1111; background-color: #FFFFFF;"
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "ultra_dense",
        "accentUsage": "everywhere",
        "specialNote": "Dark navy header with yellow Add-to-Cart and orange Buy-Now CTA cascade, functionally dense product grids"
      }
    },
    {
      "slug": "amd",
      "name": "AMD",
      "title": "AMD",
      "category": "saas",
      "summary": "High-performance computing with sharp technical confidence. AMD's current public site combines deep charcoal foundations, bright white sections, signature red accents, angular hardware imagery, and product-forward storytelling to make CPUs, GPUs, AI PCs, and data center hardware feel powerful, modern, and immediately credible.",
      "density": "medium",
      "source": "design-md/amd/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f3f4f6",
        "accent": "#ed1c24",
        "accentAlt": "#ed1c24",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e7eb",
        "success": "#11a36a",
        "warning": "#c98600",
        "danger": "#ed1c24",
        "grid": "#d3d5d8",
        "chartFill": "#f36b71"
      },
      "fonts": {
        "display": "AMD Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 18px 36px rgba(0, 0, 0, 0.12)",
        "md": "0 0 0 4px rgba(255, 180, 182, 0.3)",
        "lg": "0 8px 20px rgba(0, 0, 0, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #ed1c24; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #111111; color: #ffffff; border: 1px solid rgba(255, 255, 255, 0.16); border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": true,
        "headerWeight": "ultra",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "dramatic",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Black/charcoal dark sections with AMD red angular accents, 72px hero type, performance-benchmark storytelling"
      }
    },
    {
      "slug": "anthropic",
      "name": "Anthropic (Claude)",
      "title": "Anthropic",
      "category": "saas",
      "summary": "AI safety research company with warm editorial elegance. Cream backgrounds (#FAF9F5) and warm terracotta accents (#DA7756, #C4553D), dark charcoal text (#1F1915), Styrene typeface with clean letter-spacing, research paper aesthetic meets thoughtful product design\u2014trustworthy, warm, and safety-focused.",
      "density": "medium",
      "source": "design-md/anthropic/DESIGN.md",
      "colors": {
        "bg": "#faf9f5",
        "surface": "#fffffe",
        "accent": "#da7756",
        "accentAlt": "#da7756",
        "text": "#1f1915",
        "mutedText": "#171310",
        "border": "#ebe8e2",
        "success": "#3d8b6e",
        "warning": "#d4883a",
        "danger": "#d84c4c",
        "grid": "#d8d5d0",
        "chartFill": "#e7a791"
      },
      "fonts": {
        "display": "Styrene A",
        "body": "Styrene B",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "10px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 0 0 2px #FAF9F5,\n              0 0 0 4px #DA7756",
        "md": "0 0 0 3px rgba(218, 119, 86, 0.12)",
        "lg": "0 0 0 3px rgba(216, 76, 76, 0.12)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: #C4553D; color: #ffffff; font-size: 14px; font-weight: 500; padding: 10px 18px; height: 40px; border-radius: 8px; border: none; letter-spacing: 0.005em; transition: all 150ms ease;",
        "card": "background: #FFFFFE; border-radius: 12px; padding: 24px; border: 1px solid #EBE8E2; transition: all 200ms ease;",
        "input": "background: #FFFFFE; color: #1F1915; font-size: 15px; font-family: var(--font-sans); padding: 10px 14px; height: 44px; border-radius: 8px; border: 1px solid #DDD9D1; transition: all 150ms ease; width: 100%;"
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Warm cream base with terracotta accent, research-paper editorial aesthetic, tonal surfaces over shadow"
      }
    },
    {
      "slug": "apple",
      "name": "Apple",
      "title": "Apple",
      "category": "saas",
      "summary": "Premium consumer technology with extreme visual restraint. The current public Apple site pairs `SF Pro Display`, `SF Pro Text`, and `New York` with bright white (`#FFFFFF`), soft aluminum grays (`#F5F5F7`, `#FBFBFD`), deep near-black text (`#1D1D1F`), muted secondary gray (`#86868B`), and the familiar Apple link blue (`#0071E3`).",
      "density": "medium",
      "source": "design-md/apple/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f7",
        "accent": "#0071e3",
        "accentAlt": "#0071e3",
        "text": "#1d1d1f",
        "mutedText": "#161617",
        "border": "#d2d2d7",
        "success": "#68cc45",
        "warning": "#f59e0b",
        "danger": "#d92c2c",
        "grid": "#c1c1c6",
        "chartFill": "#59a3ed"
      },
      "fonts": {
        "display": "SF Pro Display",
        "body": "SF Pro Text",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "28px",
        "lg": "28px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 0 0 4px rgba(0, 113, 227, 0.14)",
        "md": "0 6px 20px rgba(0, 0, 0, 0.08)",
        "lg": "0 12px 32px rgba(0, 0, 0, 0.10)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0071e3; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 17px; font-weight: 500;",
        "card": "",
        "input": "background: #ffffff; color: #1d1d1f; border: 1px solid #d2d2d7; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "stat_badge",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Extreme whitespace on aluminum stages, SF Pro Display at 80px, massive product imagery with zero border ornamentation"
      }
    },
    {
      "slug": "asana",
      "name": "Asana",
      "title": "Asana",
      "category": "saas",
      "summary": "Work management with a polished, AI-forward enterprise feel. Asana's current public site combines a refined neo-grotesk display system with clean sans UI text, using coral (`#FC636B`) as the historic brand anchor alongside white (`#FFFFFF`), soft neutral backgrounds, dark ink text (`#0D0D0D`), and a set of polished product-image cards.",
      "density": "medium",
      "source": "design-md/asana/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f8",
        "accent": "#fc636b",
        "accentAlt": "#fc636b",
        "text": "#0d0d0d",
        "mutedText": "#0a0a0a",
        "border": "#e5e7eb",
        "success": "#1c8b5b",
        "warning": "#a45f13",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#fd9a9f"
      },
      "fonts": {
        "display": "Lausanne",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 34px rgba(13, 13, 13, 0.06)",
        "md": "0 0 0 4px rgba(13, 13, 13, 0.08)",
        "lg": "0 8px 22px rgba(13, 13, 13, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0d0d0d; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #0d0d0d; border: 1px solid #e5e7eb; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Lausanne display typeface, coral brand on white enterprise cards, AI-workflow product proof modules"
      }
    },
    {
      "slug": "asus",
      "name": "ASUS",
      "title": "ASUS",
      "category": "saas",
      "summary": "Personal computing with broad innovation energy. ASUS's current public site blends bright white merchandising surfaces, deep blue and black contrast areas, crisp product-family storytelling, and premium device imagery across laptops, gaming, creator tools, AI PCs, and mobile devices, creating a tech ecosystem that feels polished, ambitious, and current.",
      "density": "medium",
      "source": "design-md/asus/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4f6f8",
        "accent": "#005bff",
        "accentAlt": "#005bff",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#d7dfea",
        "success": "#148a58",
        "warning": "#be7b00",
        "danger": "#d14343",
        "grid": "#c6cdd7",
        "chartFill": "#5994ff"
      },
      "fonts": {
        "display": "TT Norms Pro",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 30px rgba(14, 20, 32, 0.06)",
        "md": "0 0 0 4px rgba(169, 198, 255, 0.38)",
        "lg": "0 8px 18px rgba(14, 20, 32, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #005bff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2937; border: 1px solid #d7dfea; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "White product cards on deep navy anchor, TT Norms Pro typeface, multi-sub-brand system"
      }
    },
    {
      "slug": "atlassian",
      "name": "Atlassian",
      "title": "Atlassian",
      "category": "saas",
      "summary": "Work coordination software with sharp enterprise clarity and bright blue structure. Atlassian's public site uses `Charlie Display` and `Charlie Text`, with white surfaces, pale blue support backgrounds, deep navy text, and a strong Atlassian blue anchored around `#0052CC`.",
      "density": "medium",
      "source": "design-md/atlassian/DESIGN.md",
      "colors": {
        "bg": "#0052cc",
        "surface": "#ffffff",
        "accent": "#0052cc",
        "accentAlt": "#0052cc",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#dfe1e6",
        "success": "#36b37e",
        "warning": "#ff8b00",
        "danger": "#dc2626",
        "grid": "#e5e6ea",
        "chartFill": "#598fde"
      },
      "fonts": {
        "display": "Charlie Display",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 26px rgba(23, 43, 77, 0.06)",
        "md": "0 8px 18px rgba(23, 43, 77, 0.05)",
        "lg": "0 16px 30px rgba(23, 43, 77, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0052cc; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #172b4d; border: 1px solid #dfe1e6; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Charlie Display, Atlassian blue on pale blue support surfaces, deep navy ink, sharp structured enterprise grid"
      }
    },
    {
      "slug": "behance",
      "name": "Behance",
      "title": "Behance",
      "category": "saas",
      "summary": "Creative portfolio discovery with Adobe-adjacent polish, white gallery surfaces, and strong project framing. Behance's public site uses a white and light-gray base, dark text, blue Adobe-style action accents, and dense creative-grid browsing.",
      "density": "high",
      "source": "design-md/behance/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#1769ff",
        "accentAlt": "#1769ff",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#689eff"
      },
      "fonts": {
        "display": "Adobe Clean",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#1769ff; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:600;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "dense",
        "accentUsage": "minimal",
        "specialNote": "Pure white gallery grid, borderless image portfolio tiles, blue actions only on chrome"
      }
    },
    {
      "slug": "bestbuy",
      "name": "Best Buy",
      "title": "Best Buy",
      "category": "retail",
      "summary": "Electronics retail with strong blue-yellow branding and high-visibility merchandising. Best Buy's public site uses a vivid cobalt blue foundation, bright yellow branding, white content surfaces, and dense retail promotion modules.",
      "density": "high",
      "source": "design-md/bestbuy/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ffffff",
        "accent": "#0046be",
        "accentAlt": "#0046be",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#dce5f5",
        "success": "#16a34a",
        "warning": "#fff200",
        "danger": "#dc2626",
        "grid": "#cad3e1",
        "chartFill": "#5987d5"
      },
      "fonts": {
        "display": "Human BBY",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0046be; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "ultra_dense",
        "accentUsage": "dominant",
        "specialNote": "Cobalt blue brand frame with neon yellow deal badges, maximum electronics retail promo density"
      }
    },
    {
      "slug": "booking",
      "name": "Booking.com",
      "title": "Booking",
      "category": "saas",
      "summary": "### Primary Colors Color Name Hex Code RGB Usage ------------ ---------- ----- ------- Booking Blue #003580 rgb(0, 53, 128) Primary brand color, headers, navigation, links Booking Dark Blue #00224f rgb(0, 34, 79) Hover states, footers, dark sections Booking Light Blue #0071c2 rgb(0, 113, 194) Secondary actions, interactive elements",
      "density": "medium",
      "source": "design-md/booking/DESIGN.md",
      "colors": {
        "bg": "#f5f5f5",
        "surface": "#e7e7e7",
        "accent": "#febb02",
        "accentAlt": "#003580",
        "text": "#262626",
        "mutedText": "#1c1c1c",
        "border": "#e7e7e7",
        "success": "#008009",
        "warning": "#e5a800",
        "danger": "#d4111e",
        "grid": "#d5d5d5",
        "chartFill": "#e0a502"
      },
      "fonts": {
        "display": "BlinkMacSystemFont",
        "body": "-apple-system",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "8px",
        "lg": "20px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 2px 8px rgba(0, 0, 0, 0.15)",
        "md": "0 0 0 2px rgba(0, 53, 128, 0.2)",
        "lg": "none"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "",
        "card": "box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "dominant",
        "specialNote": "Deep navy brand everywhere with yellow CTA, Genius loyalty blue system, urgency messaging"
      }
    },
    {
      "slug": "box",
      "name": "Box",
      "title": "Box",
      "category": "saas",
      "summary": "Enterprise content management with white space, blue trust cues, and AI-era document workflows. Box's public site uses bright white canvases, navy-blue accents, structured product cards, and a calm enterprise tone.",
      "density": "medium",
      "source": "design-md/box/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7faff",
        "accent": "#0061d5",
        "accentAlt": "#0061d5",
        "text": "#182230",
        "mutedText": "#121a24",
        "border": "#dce6f2",
        "success": "#16825d",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad4df",
        "chartFill": "#5998e4"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(13,43,69,.06)",
        "md": "0 12px 24px rgba(13,43,69,.06)",
        "lg": "0 12px 24px rgba(13,43,69,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0061d5; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #dce6f2; border-radius:22px; box-shadow:0 12px 24px rgba(13,43,69,.06);",
        "input": "background:#fff; border:1px solid #dce6f2; border-radius:14px; min-height:46px; padding:12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "White-first document infrastructure with blue trust signals and systematic workflow cards"
      }
    },
    {
      "slug": "brex",
      "name": "Brex",
      "title": "Brex",
      "category": "finance",
      "summary": "Intelligent finance for high-speed companies. Brex's current public site pairs deep ink and white surfaces with saturated electric-blue accents, rounded enterprise product cards, AI-forward messaging, and dense-but-structured spend controls that make complex finance software feel fast, modern, and operationally sharp.",
      "density": "high",
      "source": "design-md/brex/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f7fb",
        "accent": "#2f6bff",
        "accentAlt": "#2f6bff",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#d9e1f0",
        "success": "#0f8f62",
        "warning": "#b7791f",
        "danger": "#d14343",
        "grid": "#c8cfdd",
        "chartFill": "#789fff"
      },
      "fonts": {
        "display": "Brex Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 18px 40px rgba(11, 16, 32, 0.08)",
        "md": "0 0 0 4px rgba(159, 185, 255, 0.35)",
        "lg": "0 8px 20px rgba(11, 16, 32, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #2f6bff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #111827; border: 1px solid #d9e1f0; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "crisp_line",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Deep ink hero sections contrast bright white product surfaces with electric blue for enterprise finance"
      }
    },
    {
      "slug": "clickup",
      "name": "ClickUp",
      "title": "ClickUp",
      "category": "saas",
      "summary": "Productivity software with a bright gradient brand, polished dashboards, and all-in-one work platform messaging. ClickUp's public site combines violet, pink, and blue gradients with white cards and dense productivity demos.",
      "density": "medium",
      "source": "design-md/clickup/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f8ff",
        "accent": "#7b61ff",
        "accentAlt": "#7b61ff",
        "text": "#101828",
        "mutedText": "#0c121e",
        "border": "#f63d68",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#e23860",
        "chartFill": "#a998ff"
      },
      "fonts": {
        "display": "Axiforma",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "24px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(16,24,40,.06)",
        "md": "0 12px 24px rgba(16,24,40,.06)",
        "lg": "0 12px 24px rgba(16,24,40,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:linear-gradient(135deg,#7b61ff,#f63d68); color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e7eaf3; border-radius:24px; box-shadow:0 12px 24px rgba(16,24,40,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Violet-to-pink gradient CTAs with rounded white productivity cards and energetic multi-color brand"
      }
    },
    {
      "slug": "cloudflare",
      "name": "Cloudflare",
      "title": "Cloudflare",
      "category": "developer",
      "summary": "Internet infrastructure with bold contrast and unmistakable orange brand energy. Cloudflare's public site mixes white and dark surfaces, sharp typography, orange (`#F38020`) accents, and dense infrastructure storytelling for networking, security, and developer products.",
      "density": "high",
      "source": "design-md/cloudflare/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f8",
        "accent": "#f38020",
        "accentAlt": "#f38020",
        "text": "#1d1d1f",
        "mutedText": "#161617",
        "border": "#e3e3e3",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d1d1d1",
        "chartFill": "#f7ac6e"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "IBM Plex Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(0,0,0,.06)",
        "md": "0 12px 24px rgba(0,0,0,.06)",
        "lg": "0 12px 24px rgba(0,0,0,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#f38020; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e3e3e3; border-radius:20px; box-shadow:0 12px 24px rgba(0,0,0,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Bold orange structural brand signal on crisp white-and-dark infrastructure sections with technical diagram framing"
      }
    },
    {
      "slug": "coinbase",
      "name": "Coinbase",
      "title": "Coinbase",
      "category": "finance",
      "summary": "Crypto finance with a highly controlled, confidence-first interface. Coinbase's current public site pairs `Coinbase Sans` with a bright signature blue (`#0052FF`), abundant white space, pale blue support surfaces (`#EEF4FF`), deep text grays, and rounded product cards that frame charts and balances cleanly.",
      "density": "medium",
      "source": "design-md/coinbase/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eef4ff",
        "accent": "#0052ff",
        "accentAlt": "#0052ff",
        "text": "#0a0b0d",
        "mutedText": "#08080a",
        "border": "#e3e8ef",
        "success": "#098551",
        "warning": "#cf202f",
        "danger": "#cf202f",
        "grid": "#d1d5dc",
        "chartFill": "#598fff"
      },
      "fonts": {
        "display": "Coinbase Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 28px rgba(10, 11, 13, 0.06)",
        "md": "0 0 0 4px rgba(0, 82, 255, 0.12)",
        "lg": "0 6px 18px rgba(10, 11, 13, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0052ff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #0a0b0d; border: 1px solid #e3e8ef; border-radius: 16px; min-height: 52px; padding: 14px 16px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright Coinbase blue on abundant white space with chart-and-balance-first card hierarchy for consumer crypto trust"
      }
    },
    {
      "slug": "costco",
      "name": "Costco",
      "title": "Costco",
      "category": "retail",
      "summary": "Membership retail with practical red-blue branding and warehouse-scale merchandising. Costco's public site uses white surfaces, brand blue and red, straightforward retail hierarchy, and practical shopping modules.",
      "density": "high",
      "source": "design-md/costco/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f6f7f9",
        "accent": "#005daa",
        "accentAlt": "#005daa",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#5996c8"
      },
      "fonts": {
        "display": "Helvetica Neue",
        "body": "Arial",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "14px",
        "lg": "14px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#005daa; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e7eb; border-radius:14px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Utilitarian blue-and-red bulk retail with minimal decorative depth and dense category-and-deal browsing"
      }
    },
    {
      "slug": "coursera",
      "name": "Coursera",
      "title": "Coursera",
      "category": "saas",
      "summary": "Online learning with marketplace breadth, academic trust, and blue-led clarity. Coursera's public site uses a clean sans system, white and pale-blue surfaces, structured category browsing, and strong Coursera blue (`#0056D2`) to organize courses, certificates, degrees, and career pathways.",
      "density": "high",
      "source": "design-md/coursera/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8ff",
        "accent": "#0056d2",
        "accentAlt": "#0056d2",
        "text": "#1f1f1f",
        "mutedText": "#171717",
        "border": "#d9e3f5",
        "success": "#16825d",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c8d1e1",
        "chartFill": "#5991e2"
      },
      "fonts": {
        "display": "Source Sans 3",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 10px 24px rgba(0, 86, 210, 0.05)",
        "md": "0 8px 18px rgba(0, 86, 210, 0.04)",
        "lg": "0 14px 28px rgba(0, 86, 210, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0056d2; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #1f1f1f; border: 1px solid #d9e3f5; border-radius: 999px; min-height: 44px; padding: 0 16px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Academic blue marketplace with structured credential pathways and partner-logo trust anchors"
      }
    },
    {
      "slug": "datadog",
      "name": "Datadog",
      "title": "Datadog",
      "category": "developer",
      "summary": "Observability software with dark dashboards, vivid purple brand cues, and dense technical clarity. Datadog's public site combines white and dark chart surfaces with strong violet-purple accents and crisp, technical product storytelling.",
      "density": "high",
      "source": "design-md/datadog/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7fb",
        "accent": "#632ca6",
        "accentAlt": "#7f56d9",
        "text": "#1d2939",
        "mutedText": "#161f2b",
        "border": "#e4e7ec",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d2d5d9",
        "chartFill": "#9a76c5"
      },
      "fonts": {
        "display": "National 2",
        "body": "Inter",
        "mono": "Roboto Mono"
      },
      "radius": {
        "sm": "22px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(16,24,40,.06)",
        "md": "0 12px 24px rgba(16,24,40,.06)",
        "lg": "0 12px 24px rgba(16,24,40,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#632ca6; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e4e7ec; border-radius:22px; box-shadow:0 12px 24px rgba(16,24,40,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Purple-accented observability platform with dark dashboard screenshots as primary credibility proof"
      }
    },
    {
      "slug": "dell",
      "name": "Dell",
      "title": "Dell",
      "category": "saas",
      "summary": "Technology retail and enterprise computing with blue trust cues and hardware-led commerce. Dell's public site uses white surfaces, blue branding, and broad hardware/category merchandising.",
      "density": "high",
      "source": "design-md/dell/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8fb",
        "accent": "#0076ce",
        "accentAlt": "#0076ce",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#dce5f0",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad3dd",
        "chartFill": "#59a6df"
      },
      "fonts": {
        "display": "Roboto",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0076ce; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #dce5f0; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Practical blue technology commerce with hardware-family grid structure and minimal surface depth"
      }
    },
    {
      "slug": "digitalocean",
      "name": "DigitalOcean",
      "title": "DigitalOcean",
      "category": "saas",
      "summary": "Developer cloud infrastructure with approachable blue branding and practical product clarity. DigitalOcean's public site uses a bright blue anchor, white surfaces, rounded cards, and a friendly developer-cloud tone.",
      "density": "medium",
      "source": "design-md/digitalocean/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f9ff",
        "accent": "#0080ff",
        "accentAlt": "#0080ff",
        "text": "#0f172a",
        "mutedText": "#0b1120",
        "border": "#dce7f7",
        "success": "#16825d",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad5e3",
        "chartFill": "#59acff"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(15,23,42,.06)",
        "md": "0 12px 24px rgba(15,23,42,.06)",
        "lg": "0 12px 24px rgba(15,23,42,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0080ff; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #dce7f7; border-radius:22px; box-shadow:0 12px 24px rgba(15,23,42,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Approachable developer cloud with bright blue, airy rounded cards, and code-proof sections for startup-to-scale builders"
      }
    },
    {
      "slug": "discord",
      "name": "Discord",
      "title": "Discord",
      "category": "media",
      "summary": "Community chat platform with gaming-focused aesthetic. Blurple accent (#5865F2), dark theme dominant, voice-first communication design.",
      "density": "high",
      "source": "design-md/discord/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#232428",
        "accent": "#5865f2",
        "accentAlt": "#5865f2",
        "text": "#313338",
        "mutedText": "#25262a",
        "border": "#dbdee1",
        "success": "#23a55a",
        "warning": "#f0b232",
        "danger": "#f23f43",
        "grid": "#c9cccf",
        "chartFill": "#929bf7"
      },
      "fonts": {
        "display": "gg sans",
        "body": "Noto Sans",
        "mono": "Consolas"
      },
      "radius": {
        "sm": "2px",
        "md": "8px",
        "lg": "48px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 0 0 2px #23a55a",
        "md": "0 0 0 1px rgba(0, 0, 0, 0.15),\n              0 4px 8px rgba(0, 0, 0, 0.2)",
        "lg": "0 8px 16px rgba(0, 0, 0, 0.24)"
      },
      "spacing": [
        4,
        8,
        16,
        24
      ],
      "components": {
        "button": "background: #5865F2; color: #ffffff; font-size: 14px; font-weight: 500; padding: 2px 16px; min-width: 60px; min-height: 38px; border-radius: 3px; border: none; transition: background-color 170ms ease;",
        "card": "background: #2b2d31; border-radius: 8px; padding: 16px; transition: background-color 150ms ease;",
        "input": "background: #1e1f22; border: none; border-radius: 3px; color: #dbdee1; font-size: 16px; padding: 10px; width: 100%; height: 40px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "none",
        "cardShadow": "dramatic",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "dense",
        "accentUsage": "dominant",
        "specialNote": "Dark gaming-community platform with Blurple dominant accent, dense channel navigation, status-rich presence indicators"
      }
    },
    {
      "slug": "docker",
      "name": "Docker",
      "title": "Docker",
      "category": "developer",
      "summary": "Container tooling with unmistakable blue branding and developer-centric product proof. Docker's public site uses a bright blue palette, white base surfaces, rounded cards, and code/product screenshots that keep the experience technical but accessible.",
      "density": "medium",
      "source": "design-md/docker/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4faff",
        "accent": "#2496ed",
        "accentAlt": "#2496ed",
        "text": "#0f172a",
        "mutedText": "#0b1120",
        "border": "#dceaf8",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad7e4",
        "chartFill": "#71bbf3"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(15,23,42,.06)",
        "md": "0 12px 24px rgba(15,23,42,.06)",
        "lg": "0 12px 24px rgba(15,23,42,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#2496ed; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #dceaf8; border-radius:22px; box-shadow:0 12px 24px rgba(15,23,42,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright Docker blue on clean white developer surfaces with dark code-card proof as first-class UI element"
      }
    },
    {
      "slug": "doordash",
      "name": "DoorDash",
      "title": "DoorDash",
      "category": "saas",
      "summary": "### Primary Colors Color Name Hex Code RGB Usage ------------ ---------- ----- ------- DoorDash Red #FF3008 rgb(255, 48, 8) Primary brand, CTAs, logo DoorDash Red Dark #C41E00 rgb(196, 30, 0) Hover states, emphasis DoorDash Red Light #FF6B4D rgb(255, 107, 77) Accent highlights",
      "density": "medium",
      "source": "design-md/doordash/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#e8e8e8",
        "accent": "#ff3008",
        "accentAlt": "#ff3008",
        "text": "#191919",
        "mutedText": "#131313",
        "border": "#e8e8e8",
        "success": "#00a651",
        "warning": "#ffbe00",
        "danger": "#dc2626",
        "grid": "#d5d5d5",
        "chartFill": "#ff785e"
      },
      "fonts": {
        "display": "DD-TTNorms",
        "body": "-apple-system",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "16px",
        "lg": "30px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 4px 16px rgba(0, 0, 0, 0.1)",
        "md": "0 4px 20px rgba(0, 0, 0, 0.15)",
        "lg": "0 2px 4px rgba(0, 0, 0, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Bold DoorDash red drives food discovery with delivery-status-rich tracking UI"
      }
    },
    {
      "slug": "dribbble",
      "name": "Dribbble",
      "title": "Dribbble",
      "category": "saas",
      "summary": "Design discovery with soft pink branding, gallery density, and polished creative-marketplace framing. Dribbble's public site uses white space, dark text, rounded search and filter controls, and a signature pink accent.",
      "density": "high",
      "source": "design-md/dribbble/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f8f8",
        "accent": "#ea4c89",
        "accentAlt": "#ea4c89",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#f18bb2"
      },
      "fonts": {
        "display": "Mona Sans",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "18px",
        "md": "18px",
        "lg": "18px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#ea4c89; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:600;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "subtle",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "dense",
        "accentUsage": "minimal",
        "specialNote": "Pink-accented creative gallery marketplace where image tiles dominate and soft rounded filter chrome stays out of the way"
      }
    },
    {
      "slug": "dropbox",
      "name": "Dropbox",
      "title": "Dropbox",
      "category": "saas",
      "summary": "Cloud collaboration with editorial confidence and product clarity. Dropbox's current public site combines `Sharp Grotesk`-style display typography with `Atlas Grotesk`-style body text, using bright Dropbox blue (`#0061FF`), dense near-black (`#1E1919`), white (`#FFFFFF`), and warm neutral backgrounds (`#F7F5F2`).",
      "density": "medium",
      "source": "design-md/dropbox/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eaf1ff",
        "accent": "#0061ff",
        "accentAlt": "#0061ff",
        "text": "#1e1919",
        "mutedText": "#161313",
        "border": "#d8d1cb",
        "success": "#18794e",
        "warning": "#a45c13",
        "danger": "#dc2626",
        "grid": "#c7c0bb",
        "chartFill": "#5998ff"
      },
      "fonts": {
        "display": "Sharp Grotesk",
        "body": "Helvetica Neue",
        "mono": "IBM Plex Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 34px rgba(30, 25, 25, 0.08)",
        "md": "0 0 0 4px rgba(0, 97, 255, 0.14)",
        "lg": "0 8px 20px rgba(30, 25, 25, 0.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0061ff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 600;",
        "card": "background: #ffffff; border: 1px solid #d8d1cb; border-radius: 24px; box-shadow: 0 14px 34px rgba(30, 25, 25, 0.08);",
        "input": "background: #ffffff; color: #1e1919; border: 1px solid #d8d1cb; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Warm cream backgrounds with bold Sharp Grotesk blocky display type and Dropbox blue CTAs"
      }
    },
    {
      "slug": "duolingo",
      "name": "Duolingo",
      "title": "Duolingo",
      "category": "saas",
      "summary": "Playful learning with high-energy brand character. Duolingo's current public presence pairs a white app-like foundation with vivid green brand accents, rounded illustration-driven UI, bold friendly typography, and gamified feedback that keeps education feeling light, motivating, and immediately readable.",
      "density": "medium",
      "source": "design-md/duolingo/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#58cc02",
        "accentAlt": "#58cc02",
        "text": "#4b4b4b",
        "mutedText": "#383838",
        "border": "#e5e5e5",
        "success": "#d7ffb8",
        "warning": "#ffd900",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#92de5b"
      },
      "fonts": {
        "display": "din-round",
        "body": "Nunito",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 6px 0 #d7d7d7",
        "md": "0 0 0 4px rgba(132, 216, 255, 0.35)",
        "lg": "0 2px 0 #d7d7d7"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #58cc02; color: #ffffff; border: none; border-bottom: 4px solid #46a302; border-radius: 16px; min-height: 50px; padding: 0 20px; font-size: 16px; font-weight: 700; text-transform: uppercase;",
        "card": "",
        "input": "background: #ffffff; color: #4b4b4b; border: 2px solid #e5e5e5; border-radius: 16px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Vivid green with gamified reward UI and rounded illustration-driven controls"
      }
    },
    {
      "slug": "ebay",
      "name": "eBay",
      "title": "eBay",
      "category": "retail",
      "summary": "### Brand Overview eBay is a global e-commerce marketplace connecting buyers and sellers worldwide. Founded in 1995, eBay has evolved from an auction-only platform to a comprehensive marketplace featuring fixed-price listings, deals, and a vast range of product categories from electronics to collectibles.",
      "density": "medium",
      "source": "design-md/ebay/DESIGN.md",
      "colors": {
        "bg": "#e6eeff",
        "surface": "#ffffff",
        "accent": "#3665f3",
        "accentAlt": "#3665f3",
        "text": "#800080",
        "mutedText": "#600060",
        "border": "#e5e5e5",
        "success": "#e8f4e1",
        "warning": "#f5af02",
        "danger": "#e0103a",
        "grid": "#d3d3d3",
        "chartFill": "#7c9bf7"
      },
      "fonts": {
        "display": "Market Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "12px",
        "lg": "24px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 0 0 2px rgba(54, 101, 243, 0.2)",
        "md": "0 2px 8px rgba(0, 0, 0, 0.12)",
        "lg": "0 1px 2px rgba(0, 0, 0, 0.05)"
      },
      "spacing": [
        2,
        4,
        8,
        12,
        16,
        20,
        24,
        32
      ],
      "components": {
        "button": "",
        "card": "background-color: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px; padding: 16px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Multicolor palette; blue drives primary actions in a dense marketplace grid"
      }
    },
    {
      "slug": "epicgames",
      "name": "Epic Games Store",
      "title": "Epic Games",
      "category": "saas",
      "summary": "Digital gaming marketplace with sleek, cinematic dark aesthetic. Deep black backgrounds (#121212, #202020), vibrant blue accent (#0074e4), bold yellow free game promotions, and immersive game imagery for a next-gen PC gaming experience.",
      "density": "medium",
      "source": "design-md/epicgames/DESIGN.md",
      "colors": {
        "bg": "#121212",
        "surface": "#202020",
        "accent": "#0074e4",
        "accentAlt": "#0074e4",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#00e676",
        "success": "#00e676",
        "warning": "#f5a623",
        "danger": "#f44336",
        "grid": "#2eea8f",
        "chartFill": "#59a5ed"
      },
      "fonts": {
        "display": "Brutal Type",
        "body": "Inter",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "9px",
        "lg": "24px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 8px 24px rgba(0, 0, 0, 0.4)",
        "md": "0 8px 32px rgba(0, 0, 0, 0.5)",
        "lg": "0 24px 64px rgba(0, 0, 0, 0.5)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0074e4; border: none; border-radius: 8px; color: #ffffff; font-size: 14px; font-weight: 600; padding: 12px 24px; height: 44px; cursor: pointer; transition: background 150ms ease;",
        "card": "",
        "input": "background: #303030; border: 1px solid #404040; border-radius: 8px; color: #ffffff; font-size: 14px; padding: 12px 16px; height: 48px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "dramatic",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Pure black canvas with full-bleed game artwork as hero; blue CTA yellow for free-game badges"
      }
    },
    {
      "slug": "etsy",
      "name": "Etsy",
      "title": "Etsy",
      "category": "retail",
      "summary": "Etsy's design system embodies a warm, handcrafted aesthetic that celebrates creativity, artisanship, and human connection. The platform connects millions of buyers with independent sellers offering unique, often handmade or vintage items. The design language emphasizes authenticity, warmth, and discoverability while maintaining trust through clear seller information and social proof.",
      "density": "medium",
      "source": "design-md/etsy/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#faf9f7",
        "accent": "#f56400",
        "accentAlt": "#f56400",
        "text": "#333333",
        "mutedText": "#262626",
        "border": "#e0e0e0",
        "success": "#2e7d32",
        "warning": "#f57c00",
        "danger": "#d32f2f",
        "grid": "#cecece",
        "chartFill": "#f89a59"
      },
      "fonts": {
        "display": "Graphik Webfont",
        "body": "-apple-system",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "12px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "var(--etsy-card-shadow-hover)",
        "md": "0 0 0 1px var(--etsy-border-input-focus)",
        "lg": "0 0 0 1px var(--etsy-error)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "border: var(--etsy-border-width-1) solid var(--etsy-border-dark); border-radius: var(--etsy-radius-full);",
        "card": "",
        "input": "border: var(--etsy-border-width-1) solid var(--etsy-border-input); border-radius: var(--etsy-radius-md);"
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Warm cream backgrounds with handcraft-orange celebrating artisan humanity"
      }
    },
    {
      "slug": "expedia",
      "name": "Expedia",
      "title": "Expedia",
      "category": "saas",
      "summary": "Travel booking with royal-blue trust signals, search-led layouts, and marketplace clarity. Expedia's public site uses strong blue framing, white cards, rounded search modules, and broad travel category browsing.",
      "density": "medium",
      "source": "design-md/expedia/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8ff",
        "accent": "#1668e3",
        "accentAlt": "#1668e3",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#dce5f5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad3e1",
        "chartFill": "#689ded"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#1668e3; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #dce5f5; border-radius:20px;",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Royal blue trust anchor with search-first layout and rounded trip-planning modules"
      }
    },
    {
      "slug": "figma",
      "name": "Figma",
      "title": "Figma",
      "category": "developer",
      "summary": "Collaborative product-design platform with a sharp black-and-white foundation and bright product accents. The current public Figma site ships `figmaSans`, `figmaMono`, and `ABCWhytePlusVariable`, and repeatedly pairs hard black (`#000000`) and white (`#FFFFFF`) surfaces with vivid platform colors like indigo (`#4D49FC`), green (`#24CB71`), cyan (`#00B6FF`), orange (`#FF7237`), coral (`#FFC9C1`), lavender (`#C4BAFF`), aqua (`#C7F8FB`), lilac (`#CB9FD2`), and lime (`#E4FF97`).",
      "density": "medium",
      "source": "design-md/figma/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#e6e6e6",
        "accent": "#4d49fc",
        "accentAlt": "#24cb71",
        "text": "#697485",
        "mutedText": "#4f5764",
        "border": "#e2e2e2",
        "success": "#24cb71",
        "warning": "#e4ff97",
        "danger": "#ff3737",
        "grid": "#d0d0d0",
        "chartFill": "#8b89fd"
      },
      "fonts": {
        "display": "figmaSans",
        "body": "figmaSans Fallback",
        "mono": "figmaMono"
      },
      "radius": {
        "sm": "14px",
        "md": "16px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "none",
        "md": "0 1px 0 rgba(0, 0, 0, 0.08)",
        "lg": "0 12px 32px rgba(0, 0, 0, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #000000; color: #ffffff; border: 1px solid #000000; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 14px; font-weight: 500; transition: transform 120ms ease, opacity 160ms ease;",
        "card": "",
        "input": "background: rgba(0, 0, 0, 0.08); color: #000000; border: 1px solid transparent; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "solid",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "airy",
        "accentUsage": "moderate",
        "specialNote": "Hard black/white high-contrast with categorical vivid accent swatches per product family; separation via outlines not shadows"
      }
    },
    {
      "slug": "framer",
      "name": "Framer",
      "title": "Framer",
      "category": "saas",
      "summary": "Designer-first site building with minimal structure and modern motion-ready polish. Framer's public site uses a sharp, clean sans system with a mostly black-and-white base, vivid blue accents, and product framing that feels fast, premium, and creator-oriented.",
      "density": "medium",
      "source": "design-md/framer/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f8fa",
        "accent": "#0055ff",
        "accentAlt": "#0055ff",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#5990ff"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 32px rgba(17, 24, 39, 0.08)",
        "md": "0 8px 20px rgba(17, 24, 39, 0.06)",
        "lg": "0 18px 36px rgba(17, 24, 39, 0.10)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0055ff; color: #ffffff; border: none; border-radius: 999px; min-height: 46px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #111827; border: 1px solid #e5e7eb; border-radius: 14px; min-height: 46px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Near-black hero with pure white canvas, single blue accent, premium startup sharpness with no decorative shadow"
      }
    },
    {
      "slug": "github",
      "name": "GitHub Primer",
      "title": "GitHub",
      "category": "developer",
      "summary": "The official design system for building GitHub's product UI. Primer provides foundations, patterns, and components for creating consistent, accessible, and developer-focused interfaces.",
      "density": "medium",
      "source": "design-md/github/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f6f8fa",
        "accent": "#0969da",
        "accentAlt": "#0969da",
        "text": "#1f2328",
        "mutedText": "#171a1e",
        "border": "#d1d9e0",
        "success": "#1a7f37",
        "warning": "#9a6700",
        "danger": "#d1242f",
        "grid": "#c0c8ce",
        "chartFill": "#5f9ee7"
      },
      "fonts": {
        "display": "-apple-system",
        "body": "BlinkMacSystemFont",
        "mono": "SFMono-Regular"
      },
      "radius": {
        "sm": "6px",
        "md": "6px",
        "lg": "6px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 1px 1px 0 rgba(31, 35, 40, 0.05)",
        "md": "0 1px 1px 0 rgba(31, 35, 40, 0.04), 0 1px 2px 0 rgba(31, 35, 40, 0.03)",
        "lg": "0 1px 1px 0 rgba(37, 41, 46, 0.1), 0 3px 6px 0 rgba(37, 41, 46, 0.12)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "normal",
        "buttonRadius": "soft",
        "cardBorder": "solid",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "dense",
        "accentUsage": "minimal",
        "specialNote": "Primer dark default canvas with system monospace stack and semantic color tokens for PR/issue state"
      }
    },
    {
      "slug": "gitlab",
      "name": "GitLab",
      "title": "GitLab",
      "category": "developer",
      "summary": "DevSecOps platform with dark contrast, purple-orange brand energy, and lifecycle-spanning product messaging. GitLab's public site uses a modern sans stack, white and dark sections, and the recognizable GitLab orange and aubergine palette.",
      "density": "high",
      "source": "design-md/gitlab/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f5ff",
        "accent": "#fc6d26",
        "accentAlt": "#fc6d26",
        "text": "#1f1f2d",
        "mutedText": "#171722",
        "border": "#e4dff1",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d2cdde",
        "chartFill": "#fda072"
      },
      "fonts": {
        "display": "GitLab Sans",
        "body": "Inter",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(23,19,33,.07)",
        "md": "0 12px 24px rgba(23,19,33,.07)",
        "lg": "0 12px 24px rgba(23,19,33,.07)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#fc6d26; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e4dff1; border-radius:22px; box-shadow:0 12px 24px rgba(23,19,33,.07);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "medium",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Orange and aubergine dual-brand with alternating white/dark contrast bands for lifecycle-stage storytelling"
      }
    },
    {
      "slug": "google",
      "name": "Google",
      "title": "Google",
      "category": "saas",
      "summary": "High-clarity product ecosystem with Material influence and playful restraint. Google's public brand surfaces pair `Google Sans` with `Roboto`, white backgrounds, soft gray section fills, and the multicolor brand system of blue (`#4285F4`), red (`#EA4335`), yellow (`#FBBC05`), and green (`#34A853`).",
      "density": "medium",
      "source": "design-md/google/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#4285f4",
        "accent": "#ea4335",
        "accentAlt": "#fbbc05",
        "text": "#202124",
        "mutedText": "#18191b",
        "border": "#dadce0",
        "success": "#34a853",
        "warning": "#4285f4",
        "danger": "#dc2626",
        "grid": "#c9cace",
        "chartFill": "#f1857c"
      },
      "fonts": {
        "display": "Google Sans",
        "body": "Product Sans",
        "mono": "Roboto Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "28px",
        "lg": "28px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 20px rgba(60, 64, 67, 0.08)",
        "md": "0 0 0 4px rgba(26, 115, 232, 0.18)",
        "lg": "0 6px 16px rgba(60, 64, 67, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #1a73e8; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 14px; font-weight: 500;",
        "card": "background: #ffffff; border: 1px solid #dadce0; border-radius: 28px; box-shadow: 0 8px 20px rgba(60, 64, 67, 0.08);",
        "input": "background: #ffffff; color: #202124; border: 1px solid #dadce0; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "airy",
        "accentUsage": "moderate",
        "specialNote": "Material-influenced white canvas with four-color brand system used sparingly as product identifiers"
      }
    },
    {
      "slug": "grammarly",
      "name": "Grammarly",
      "title": "Grammarly",
      "category": "saas",
      "summary": "Writing assistance with polished calm and enterprise trust. Grammarly's current public site pairs a bright white canvas with deep forest-ink contrast, saturated mint-green action color, cool gray UI framing, rounded cards, and motion-driven product storytelling that makes AI feel helpful rather than flashy.",
      "density": "medium",
      "source": "design-md/grammarly/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4f7fb",
        "accent": "#15c39a",
        "accentAlt": "#15c39a",
        "text": "#1f2430",
        "mutedText": "#171b24",
        "border": "#d8e1eb",
        "success": "#168a6a",
        "warning": "#b7791f",
        "danger": "#c2413b",
        "grid": "#c7cfd8",
        "chartFill": "#67d8bd"
      },
      "fonts": {
        "display": "Styrene A Web",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 40px rgba(14, 16, 26, 0.06)",
        "md": "0 0 0 4px rgba(120, 226, 199, 0.35)",
        "lg": "0 8px 20px rgba(14, 16, 26, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #15c39a; color: #0e101a; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2430; border: 1px solid #d8e1eb; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Calm mint-green CTA on white canvas with deep forest-ink contrast; AI features framed as reassuring"
      }
    },
    {
      "slug": "homedepot",
      "name": "Home Depot",
      "title": "Home Depot",
      "category": "retail",
      "summary": "Home improvement retail with vivid orange branding and highly practical commerce structure. Home Depot's public site uses strong orange (`#F96302`), white surfaces, black text, and tool-and-project-oriented shopping modules.",
      "density": "high",
      "source": "design-md/homedepot/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#f96302",
        "accentAlt": "#f96302",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#fb9a5b"
      },
      "fonts": {
        "display": "Helvetica Neue",
        "body": "Arial",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "14px",
        "lg": "14px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#f96302; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:14px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "ultra_dense",
        "accentUsage": "dominant",
        "specialNote": "High-visibility orange anchor on utilitarian white; tightly packed category and promo modules"
      }
    },
    {
      "slug": "hp",
      "name": "HP",
      "title": "HP",
      "category": "saas",
      "summary": "Consumer and business computing with blue brand trust, clean hardware merchandising, and accessible technology framing. HP's public site uses white and pale-blue surfaces, product imagery, and mainstream tech-retail structure.",
      "density": "medium",
      "source": "design-md/hp/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5fafd",
        "accent": "#0096d6",
        "accentAlt": "#0096d6",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#d9eaf2",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c8d7df",
        "chartFill": "#59bbe4"
      },
      "fonts": {
        "display": "Forma DJR",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0096d6; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #d9eaf2; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Soft-blue surface with trust accent; hardware-led merchandising for family-to-business audience"
      }
    },
    {
      "slug": "huawei",
      "name": "Huawei",
      "title": "Huawei",
      "category": "saas",
      "summary": "Global intelligent technology with enterprise-scale polish. Huawei's current public presence combines bright white editorial sections, deep navy framing, selective red accents, and broad platform storytelling across consumer devices, cloud, networking, automotive, and digital infrastructure, creating a design system that feels advanced, credible, and strategically expansive.",
      "density": "medium",
      "source": "design-md/huawei/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f7fa",
        "accent": "#cf0a2c",
        "accentAlt": "#cf0a2c",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#d8e0ea",
        "success": "#148a58",
        "warning": "#f59e0b",
        "danger": "#d14343",
        "grid": "#c7ced7",
        "chartFill": "#e06076"
      },
      "fonts": {
        "display": "Huawei Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 30px rgba(11, 26, 51, 0.05)",
        "md": "0 0 0 4px rgba(243, 167, 182, 0.42)",
        "lg": "0 8px 18px rgba(11, 26, 51, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #cf0a2c; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2937; border: 1px solid #d8e0ea; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "White editorial sections on deep navy with measured red brand accent spanning consumer devices to global infrastructure"
      }
    },
    {
      "slug": "hubspot",
      "name": "HubSpot",
      "title": "HubSpot",
      "category": "saas",
      "summary": "CRM and growth software with approachable enterprise warmth. HubSpot's current public site mixes friendly display type with practical UI text, pairing white surfaces with warm neutrals, deep text, and a strong orange-coral brand accent anchored by HubSpot orange (`#FF5C35`).",
      "density": "medium",
      "source": "design-md/hubspot/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ff5c35",
        "accent": "#ff5c35",
        "accentAlt": "#ff5c35",
        "text": "#213343",
        "mutedText": "#192632",
        "border": "#d8e1ea",
        "success": "#168a63",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c7cfd7",
        "chartFill": "#ff957c"
      },
      "fonts": {
        "display": "Lexend Deca",
        "body": "Avenir Next",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 28px rgba(33, 51, 67, 0.06)",
        "md": "0 0 0 4px rgba(255, 92, 53, 0.16)",
        "lg": "0 8px 20px rgba(33, 51, 67, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #ff5c35; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 15px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #213343; border: 1px solid #d8e1ea; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Orange-coral on warm cream canvas; B2B CRM warmth through Lexend Deca display typeface"
      }
    },
    {
      "slug": "ikea",
      "name": "IKEA",
      "title": "IKEA",
      "category": "retail",
      "summary": "Home retail with democratic warmth, practical utility, and unmistakable brand color. IKEA's public site uses a clean sans system, a white foundation, utility-led merchandising, and the classic IKEA blue (`#0058A3`) and yellow (`#FFDA1A`) identity across navigation and promotions.",
      "density": "medium",
      "source": "design-md/ikea/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#0058a3",
        "accentAlt": "#ffda1a",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e3e3e3",
        "success": "#12805c",
        "warning": "#0058a3",
        "danger": "#dc2626",
        "grid": "#d1d1d1",
        "chartFill": "#5992c3"
      },
      "fonts": {
        "display": "Noto IKEA",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 18px rgba(17, 17, 17, 0.05)",
        "md": "0 14px 26px rgba(17, 17, 17, 0.08)",
        "lg": "0 14px 26px rgba(17, 17, 17, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #111111; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #111111; border: 1px solid #e3e3e3; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Swedish democratic retail with IKEA blue navigation anchor and classic yellow promotional moments"
      }
    },
    {
      "slug": "instacart",
      "name": "Instacart",
      "title": "Instacart",
      "category": "saas",
      "summary": "Grocery marketplace with fresh green branding and a practical shopping-first interface. Instacart's public site uses white surfaces, grocery imagery, rounded shopping controls, and the signature Instacart green (`#43B02A`).",
      "density": "medium",
      "source": "design-md/instacart/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7fbf5",
        "accent": "#43b02a",
        "accentAlt": "#43b02a",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#e1ecd9",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cfd9c8",
        "chartFill": "#85cc75"
      },
      "fonts": {
        "display": "Averta",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#43b02a; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e1ecd9; border-radius:20px;",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Fresh green grocery-marketplace with rounded white shopping surfaces and appetizing product imagery"
      }
    },
    {
      "slug": "intel",
      "name": "Intel",
      "title": "Intel",
      "category": "saas",
      "summary": "Computing and silicon innovation with blue brand authority and clean technology framing. Intel's public site uses white and blue surfaces, a modern sans stack, and broad product storytelling around AI and chips.",
      "density": "medium",
      "source": "design-md/intel/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f9ff",
        "accent": "#0071c5",
        "accentAlt": "#0071c5",
        "text": "#14213d",
        "mutedText": "#0f192e",
        "border": "#dce7f5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cad5e1",
        "chartFill": "#59a3d9"
      },
      "fonts": {
        "display": "Intel Clear",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#0071c5; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #dce7f5; border-radius:20px;",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Corporate-tech blue authority with pale-blue support surfaces and structured AI/hardware storytelling"
      }
    },
    {
      "slug": "intercom",
      "name": "Intercom",
      "title": "Intercom",
      "category": "saas",
      "summary": "Customer support software with AI-era warmth, rounded surfaces, and a conversational product tone. Intercom's public site uses clean typography, white and soft-neutral surfaces, black anchors, and warm orange support accents.",
      "density": "medium",
      "source": "design-md/intercom/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f5f1",
        "accent": "#ff6b3d",
        "accentAlt": "#ff6b3d",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#e7e0d8",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d5cec7",
        "chartFill": "#ff9f81"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(17,17,17,.06)",
        "md": "0 12px 24px rgba(17,17,17,.06)",
        "lg": "0 12px 24px rgba(17,17,17,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#111; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e7e0d8; border-radius:24px; box-shadow:0 12px 24px rgba(17,17,17,.06);",
        "input": "background:#fff; border:1px solid #e7e0d8; border-radius:14px; min-height:46px; padding:12px 14px;"
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Warm-neutral support SaaS with rounded cards, black anchor CTAs, and subtle orange warmth"
      }
    },
    {
      "slug": "klarna",
      "name": "Klarna",
      "title": "Klarna",
      "category": "finance",
      "summary": "Flexible payments with distinctly Swedish attitude. Klarna's current public and brand sites pair a bold pink brand core with black, off-white, and occasional warm accent support, using roomy layouts, strong typographic contrast, playful-but-minimal imagery, and product framing that makes checkout feel smooth rather than bureaucratic.",
      "density": "medium",
      "source": "design-md/klarna/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#e8e1db",
        "accent": "#f7a65a",
        "accentAlt": "#ffb3c7",
        "text": "#1a1a1a",
        "mutedText": "#141414",
        "border": "#ff7ca3",
        "success": "#2e8b57",
        "warning": "#c47a00",
        "danger": "#c43c4d",
        "grid": "#eb7296",
        "chartFill": "#fac594"
      },
      "fonts": {
        "display": "Klarna Title",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 30px rgba(0, 0, 0, 0.05)",
        "md": "0 0 0 4px rgba(255, 124, 163, 0.18)",
        "lg": "0 8px 20px rgba(0, 0, 0, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #000000; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1a1a1a; border: 1px solid #e8e1db; border-radius: 16px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "moderate",
        "specialNote": "Fashion-editorial fintech with signature pink badge stamps, 72px oversized type, and confident spacious layouts"
      }
    },
    {
      "slug": "lenovo",
      "name": "Lenovo",
      "title": "Lenovo",
      "category": "saas",
      "summary": "Computing and device retail with black-red branding, practical hierarchy, and broad catalog structure. Lenovo's public site uses a black-white base, red brand accents, and hardware-forward merchandising.",
      "density": "high",
      "source": "design-md/lenovo/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#e2231a",
        "accentAlt": "#e2231a",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#ec706a"
      },
      "fonts": {
        "display": "Lato",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "14px",
        "lg": "14px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#e2231a; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:14px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Black-white-red hardware retail with practical high-contrast catalog hierarchy"
      }
    },
    {
      "slug": "lg",
      "name": "LG",
      "title": "LG",
      "category": "saas",
      "summary": "Consumer electronics and appliances with deep red branding, glossy product presentation, and broad lifestyle-tech merchandising. LG's public site uses white and dark surfaces, a burgundy-red accent, and premium home-tech imagery.",
      "density": "medium",
      "source": "design-md/lg/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#a50034",
        "accentAlt": "#a50034",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#c4597b"
      },
      "fonts": {
        "display": "LG Smart",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#a50034; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Premium home-tech retail with burgundy-red precision accent and imagery-driven product emphasis"
      }
    },
    {
      "slug": "linear",
      "name": "Linear",
      "title": "Linear",
      "category": "developer",
      "summary": "Product-development platform with disciplined dark surfaces and indigo brand focus. The current public Linear site ships `Inter Variable`, `Berkeley Mono`, and `Tiempos Headline`, uses a dark default theme (`#08090A`, `#0F1011`, `#141516`, `#1C1C1F`, `#232326`, `#28282C`), bright text (`#F7F8F8`, `#D0D6E0`), subdued secondary text (`#8A8F98`, `#62666D`), and a distinct indigo accent family led by `#5E6AD2`, `#7070FF`, and `#828FFF`.",
      "density": "high",
      "source": "design-md/linear/DESIGN.md",
      "colors": {
        "bg": "#08090a",
        "surface": "#1c1c1f",
        "accent": "#4ea7fc",
        "accentAlt": "#00b8cc",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#23252a",
        "success": "#27a644",
        "warning": "#f0bf00",
        "danger": "#eb5757",
        "grid": "#4b4c50",
        "chartFill": "#8cc6fd"
      },
      "fonts": {
        "display": "Inter Variable",
        "body": "SF Pro Display",
        "mono": "Berkeley Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "12px",
        "lg": "32px",
        "pill": "9999px"
      },
      "shadow": {
        "sm": "0px 4px 24px rgba(0, 0, 0, 0.2)",
        "md": "0px 3px 12px rgba(0, 0, 0, 0.09)",
        "lg": "0 0 0 1px #5e6ad2"
      },
      "spacing": [
        4,
        6,
        8,
        10,
        12,
        16,
        20,
        24
      ],
      "components": {
        "button": "background: #5e6ad2; color: #ffffff; border: 1px solid transparent; border-radius: 9999px; min-height: 40px; padding: 0 18px; font-size: 14px; font-weight: 590; box-shadow: 0px 4px 24px rgba(0, 0, 0, 0.2); transition: background 150ms ease, transform 100ms ease;",
        "card": "",
        "input": "background: rgba(255, 255, 255, 0.03); color: #f7f8f8; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; min-height: 40px; padding: 0 12px;"
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "compact",
        "chartFeel": "crisp_line",
        "densityClass": "dense",
        "accentUsage": "minimal",
        "specialNote": "Elite dark operating console with layered near-black surfaces and surgical indigo accent"
      }
    },
    {
      "slug": "linkedin",
      "name": "LinkedIn",
      "title": "LinkedIn",
      "category": "saas",
      "summary": "### Primary Colors Name Hex RGB Usage ------ ----- ----- ------- LinkedIn Blue #0A66C2 rgb(10, 102, 194) Primary brand color, CTAs, links, active states Light Blue #70B5F9 rgb(112, 181, 249) Hover states, secondary accents, skill badges Dark Blue #004182 rgb(0, 65, 130) Pressed states, emphasis, premium features",
      "density": "medium",
      "source": "design-md/linkedin/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f3f2ef",
        "accent": "#0a66c2",
        "accentAlt": "#0a66c2",
        "text": "#000000",
        "mutedText": "#000000",
        "border": "#e0dfdc",
        "success": "#057642",
        "warning": "#b24020",
        "danger": "#b24020",
        "grid": "#cecdca",
        "chartFill": "#609cd7"
      },
      "fonts": {
        "display": "-apple-system",
        "body": "BlinkMacSystemFont",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "12px",
        "lg": "24px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 0 0 1px rgba(0, 0, 0, 0.08)",
        "md": "0 0 0 1px rgba(0, 0, 0, 0.08),\n              0 4px 12px rgba(0, 0, 0, 0.12)",
        "lg": "0 0 0 1px rgba(0, 0, 0, 0.08),\n              0 8px 24px rgba(0, 0, 0, 0.15)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "",
        "card": "transition: box-shadow 200ms var(--ease-standard), transform 200ms var(--ease-standard);",
        "input": "width: 100%; padding: 12px 16px; border: 1px solid rgba(0, 0, 0, 0.4); border-radius: 4px; font-size: 14px; line-height: 20px; color: rgba(0, 0, 0, 0.9); background: #FFFFFF; transition: border-color 0.2s ease, box-shadow 0.2s ease;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Professional network blue with dense feed cards, premium gold tier, and system-font pragmatism"
      }
    },
    {
      "slug": "loom",
      "name": "Loom",
      "title": "Loom",
      "category": "saas",
      "summary": "Async video communication with gentle gradients, rounded UI, and simple productivity framing. Loom's public site uses a bright but soft brand palette, white surfaces, and product demos centered on recording, sharing, and collaboration.",
      "density": "medium",
      "source": "design-md/loom/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f7ff",
        "accent": "#6d5ef8",
        "accentAlt": "#6d5ef8",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#e7e4fa",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d5d2e6",
        "chartFill": "#a096fa"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "24px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(17,24,39,.06)",
        "md": "0 12px 24px rgba(17,24,39,.06)",
        "lg": "0 12px 24px rgba(17,24,39,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#6d5ef8; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e7e4fa; border-radius:24px; box-shadow:0 12px 24px rgba(17,24,39,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Soft purple-blue-pink async-video productivity with rounded friendly elevation and gentle gradient accents"
      }
    },
    {
      "slug": "lowes",
      "name": "Lowe's",
      "title": "Lowe's",
      "category": "retail",
      "summary": "Home improvement retail with deep blue trust cues, clean retail structure, and project-friendly browsing. Lowe's public site uses a blue-led brand frame, white surfaces, and straightforward shopping modules for tools, appliances, and project categories.",
      "density": "high",
      "source": "design-md/lowes/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f7fa",
        "accent": "#004990",
        "accentAlt": "#004990",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#e1e7f0",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cfd5dd",
        "chartFill": "#5989b7"
      },
      "fonts": {
        "display": "Helvetica Neue",
        "body": "Arial",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "14px",
        "lg": "14px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#004990; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e1e7f0; border-radius:14px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Deep blue-trust home-improvement retail with utility-first project category hierarchy"
      }
    },
    {
      "slug": "mailchimp",
      "name": "Mailchimp",
      "title": "Mailchimp",
      "category": "saas",
      "summary": "The iconic email marketing platform with playful personality and signature yellow branding. Mailchimp pairs a white/light foundation with their iconic `#FFE01B` (mustard yellow) as primary brand color, `#DE3A3A` (red) for errors/alerts, `#3AB551` (green) for success, and `#241C15` (dark brown) for primary text. The system balances professional marketing utility with friendly, approachable visual elements and their signature chimp mascot.",
      "density": "medium",
      "source": "design-md/mailchimp/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ffe01b",
        "accent": "#de3a3a",
        "accentAlt": "#3ab551",
        "text": "#363b45",
        "mutedText": "#282c34",
        "border": "#e1e3e5",
        "success": "#241c15",
        "warning": "#f59e0b",
        "danger": "#de3a3a",
        "grid": "#cfd1d3",
        "chartFill": "#ea7f7f"
      },
      "fonts": {
        "display": "Mailchimp",
        "body": "Avenir",
        "mono": "Roboto Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 2px 8px rgba(0, 0, 0, 0.04)",
        "md": "0 4px 12px rgba(0, 0, 0, 0.08)",
        "lg": "0 4px 12px rgba(0, 0, 0, 0.08)"
      },
      "spacing": [
        4,
        8,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #FFE01B; color: #241C15; border: none; border-radius: 12px; min-height: 48px; padding: 14px 28px; font-size: 15px; font-weight: 600; transition: all 150ms ease;",
        "card": "background: #FFFFFF; border: 1px solid #E1E3E5; border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);",
        "input": "background: #FFFFFF; color: #241C15; border: 2px solid #E1E3E5; border-radius: 12px; min-height: 48px; padding: 12px 16px; font-size: 15px; transition: border-color 150ms ease;"
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Signature mustard-yellow email platform with dark-brown text, friendly personality, and flat non-gradient aesthetic"
      }
    },
    {
      "slug": "mastodon",
      "name": "Mastodon",
      "title": "Mastodon",
      "category": "saas",
      "summary": "Decentralized, open-source social network with privacy-first design. Mastodon Purple (#6364FF) accent, dark immersive theme, multi-column TweetDeck-style interface, federation-aware UI patterns.",
      "density": "high",
      "source": "design-md/mastodon/DESIGN.md",
      "colors": {
        "bg": "#393f4f",
        "surface": "#ffffff",
        "accent": "#6364ff",
        "accentAlt": "#6364ff",
        "text": "#9baec8",
        "mutedText": "#becadb",
        "border": "#79bd9a",
        "success": "#6364ff",
        "warning": "#ca8f04",
        "danger": "#df405a",
        "grid": "#91c9ac",
        "chartFill": "#9a9aff"
      },
      "fonts": {
        "display": "mastodon-font-sans-serif",
        "body": "-apple-system",
        "mono": "mastodon-font-monospace"
      },
      "radius": {
        "sm": "3px",
        "md": "8px",
        "lg": "12px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 4px 12px rgba(0, 0, 0, 0.4)",
        "md": "0 4px 12px rgba(0, 0, 0, 0.4)",
        "lg": "0 4px 12px rgba(0, 0, 0, 0.4)"
      },
      "spacing": [
        4,
        8,
        10,
        14,
        16,
        20
      ],
      "components": {
        "button": "background: #6364FF; color: #ffffff; font-size: 14px; font-weight: 600; padding: 10px 18px; border-radius: 4px; border: none; cursor: pointer; transition: background-color 100ms ease-in-out;",
        "card": "",
        "input": "background: #1f232b; border: 1px solid #393f4f; border-radius: 4px; color: #ffffff; font-size: 15px; padding: 10px 12px; width: 100%; transition: border-color 100ms ease-in-out;"
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "normal",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Privacy-first decentralized social with dark multi-column layout and purple brand accent"
      }
    },
    {
      "slug": "mcdonalds",
      "name": "McDonald's",
      "title": "McDonald's",
      "category": "saas",
      "summary": "Fast-food commerce with strong red-and-yellow branding, friendly utility, and mainstream consumer accessibility. McDonald's public site uses bright brand color, white space, large food imagery, and clear app/deal CTAs.",
      "density": "medium",
      "source": "design-md/mcdonalds/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fff",
        "accent": "#da291c",
        "accentAlt": "#da291c",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#ffc72c",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#e7746b"
      },
      "fonts": {
        "display": "Speedee",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "18px",
        "md": "18px",
        "lg": "18px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#da291c; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:18px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Bold red-and-yellow fast-food identity with large food imagery, offer cards, and app-order CTA dominance"
      }
    },
    {
      "slug": "medium",
      "name": "Medium",
      "title": "Medium",
      "category": "media",
      "summary": "Reading and writing platform with magazine-like simplicity and strong black-and-green branding. Medium's public site uses restrained editorial layout, serif-forward reading tone, and the signature Medium green (`#1A8917`).",
      "density": "low",
      "source": "design-md/medium/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#1a8917",
        "accentAlt": "#1a8917",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#6ab268"
      },
      "fonts": {
        "display": "Charter",
        "body": "Georgia",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#1a8917; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Serif-led reading platform with Charter display font, minimal chrome, generous whitespace, and restrained green accent"
      }
    },
    {
      "slug": "metamask",
      "name": "MetaMask",
      "title": "Metamask",
      "category": "saas",
      "summary": "The most popular crypto wallet and web3 gateway. MetaMask combines a dark, cyber-focused foundation with fox-inspired branding and purple/blue accent tones for core actions. The system centers on dark mode as default, uses `#9269F3` (lavender purple) as primary brand color, `#8B5CF6` for buttons, `#3B82F6` (blue) for links, and `#10B981` (emerald) for positive states. White text on dark surfaces provides high contrast, while subtle transparency (rgba layers) creates depth and hierarchy.",
      "density": "high",
      "source": "design-md/metamask/DESIGN.md",
      "colors": {
        "bg": "#000000",
        "surface": "#1a1b1e",
        "accent": "#9269f3",
        "accentAlt": "#8b5cf6",
        "text": "#3b82f6",
        "mutedText": "#80aef9",
        "border": "#363a40",
        "success": "#10b981",
        "warning": "#f59e0b",
        "danger": "#ef4444",
        "grid": "#5a5d62",
        "chartFill": "#b89ef7"
      },
      "fonts": {
        "display": "Euclid Circular",
        "body": "Segment",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "8px",
        "md": "12px",
        "lg": "12px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        16,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: #9269F3; color: #FFFFFF; border: none; border-radius: 8px; min-height: 48px; padding: 12px 24px; font-size: 14px; font-weight: 600; transition: all 150ms ease;",
        "card": "background: #1A1B1E; border: 1px solid #363A40; border-radius: 12px; padding: 16px 20px;",
        "input": "background: rgba(0, 0, 0, 0.2); color: #FFFFFF; border: 1px solid #363A40; border-radius: 8px; min-height: 48px; padding: 12px 16px;"
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Purple-over-black crypto wallet with layered transparency depth"
      }
    },
    {
      "slug": "microsoft",
      "name": "Microsoft",
      "title": "Microsoft",
      "category": "saas",
      "summary": "Broad computing and productivity ecosystem with Fluent-driven clarity. Microsoft's current public site combines `Segoe UI Variable`, `Segoe UI`, and product-specific illustration gradients with a bright white foundation, soft gray surfaces, dark neutral text, and the familiar Microsoft blue (`#0067B8`) supported by multi-product accent colors.",
      "density": "medium",
      "source": "design-md/microsoft/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fafafa",
        "accent": "#0067b8",
        "accentAlt": "#0067b8",
        "text": "#1a1a1a",
        "mutedText": "#141414",
        "border": "#d1d1d1",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c0c0c0",
        "chartFill": "#599cd1"
      },
      "fonts": {
        "display": "Segoe UI Variable",
        "body": "Segoe UI",
        "mono": "Cascadia Code"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 10px 24px rgba(0, 0, 0, 0.06)",
        "md": "0 0 0 4px rgba(0, 120, 212, 0.18)",
        "lg": "0 8px 20px rgba(0, 0, 0, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0067b8; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #1a1a1a; border: 1px solid #d1d1d1; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Fluent multi-product ecosystem with blue-led action hierarchy and product-tile modularity"
      }
    },
    {
      "slug": "miro",
      "name": "Miro",
      "title": "Miro",
      "category": "saas",
      "summary": "Collaborative whiteboard software with bright yellow branding and board-first visual structure. Miro's public site pairs white surfaces, dark text, vivid yellow (`#FFD02F`), and board-like product demos that emphasize teamwork and ideation.",
      "density": "medium",
      "source": "design-md/miro/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#ffd02f",
        "accentAlt": "#ffd02f",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#ffd02f",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#e0b729"
      },
      "fonts": {
        "display": "Roobert",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "24px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(17,17,17,.06)",
        "md": "0 12px 24px rgba(17,17,17,.06)",
        "lg": "0 12px 24px rgba(17,17,17,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#111; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Vivid yellow brand punch on white with board-like collaborative workshop energy"
      }
    },
    {
      "slug": "monday",
      "name": "Monday.com",
      "title": "Monday",
      "category": "saas",
      "summary": "Work management with vivid color coding, polished SaaS structure, and strong product modularity. Monday.com's public site uses bright multicolor accents, white surfaces, dark text, and highly polished work-platform demos.",
      "density": "medium",
      "source": "design-md/monday/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fff",
        "accent": "#006bff",
        "accentAlt": "#ff3d71",
        "text": "#1f2430",
        "mutedText": "#171b24",
        "border": "#e7eaf3",
        "success": "#00c875",
        "warning": "#ffcb00",
        "danger": "#dc2626",
        "grid": "#d5d7e0",
        "chartFill": "#599fff"
      },
      "fonts": {
        "display": "Poppins",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "24px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(31,36,48,.06)",
        "md": "0 12px 24px rgba(31,36,48,.06)",
        "lg": "0 12px 24px rgba(31,36,48,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#006bff; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e7eaf3; border-radius:24px; box-shadow:0 12px 24px rgba(31,36,48,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Multicolor status-coded work platform with polished board demos and colorful pill tags everywhere"
      }
    },
    {
      "slug": "monzo",
      "name": "Monzo",
      "title": "Monzo",
      "category": "finance",
      "summary": "Mobile banking with cheerful confidence. Monzo's current public site centers its signature Hot Coral card, bright white and soft cream surfaces, rounded app-first modules, playful illustrations, and colorful trust-forward storytelling that makes money management feel friendly, immediate, and human.",
      "density": "medium",
      "source": "design-md/monzo/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fff7f0",
        "accent": "#ff5a5f",
        "accentAlt": "#ff5a5f",
        "text": "#1f2a37",
        "mutedText": "#172029",
        "border": "#e6e6e6",
        "success": "#2e8b57",
        "warning": "#c98600",
        "danger": "#d14343",
        "grid": "#d4d4d4",
        "chartFill": "#ff9497"
      },
      "fonts": {
        "display": "Monzo Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 32px rgba(31, 42, 55, 0.06)",
        "md": "0 0 0 4px rgba(159, 194, 255, 0.35)",
        "lg": "0 8px 20px rgba(31, 42, 55, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #ff5a5f; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2a37; border: 1px solid #e6e6e6; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Hot Coral card brand with warm cream surfaces and illustrated app-first mobile banking"
      }
    },
    {
      "slug": "n26",
      "name": "N26",
      "title": "N26",
      "category": "finance",
      "summary": "Digital banking with calm European clarity. N26's current public site combines white surfaces, deep charcoal and teal-green brand accents, soft gradients, clean app previews, and quiet premium plan framing to make mobile banking feel secure, transparent, and beautifully simple.",
      "density": "medium",
      "source": "design-md/n26/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f7f8",
        "accent": "#2aa89b",
        "accentAlt": "#2aa89b",
        "text": "#1f2933",
        "mutedText": "#171f26",
        "border": "#d8e1e4",
        "success": "#2e8b57",
        "warning": "#f59e0b",
        "danger": "#c74b4b",
        "grid": "#c7cfd2",
        "chartFill": "#75c6be"
      },
      "fonts": {
        "display": "N26 Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 34px rgba(17, 17, 17, 0.06)",
        "md": "0 0 0 4px rgba(158, 226, 217, 0.38)",
        "lg": "0 8px 20px rgba(17, 17, 17, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #111111; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2933; border: 1px solid #d8e1e4; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Calm European minimal banking with distinctive teal-green accent and quiet premium plan framing"
      }
    },
    {
      "slug": "netflix",
      "name": "Netflix",
      "title": "Netflix",
      "category": "media",
      "summary": "Streaming entertainment with cinematic contrast. The public Netflix signup site is built around `Netflix Sans` and a stark palette of black (`#000000`), charcoal (`#141414`, `#181818`), white (`#FFFFFF`), soft gray (`#B3B3B3`), and signature Netflix red (`#E50914`).",
      "density": "high",
      "source": "design-md/netflix/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#141414",
        "accent": "#e50914",
        "accentAlt": "#e50914",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#333333",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#2f2f2f",
        "chartFill": "#ee5f66"
      },
      "fonts": {
        "display": "Netflix Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 24px rgba(0, 0, 0, 0.45)",
        "md": "0 18px 48px rgba(0, 0, 0, 0.6)",
        "lg": "0 18px 48px rgba(0, 0, 0, 0.6)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #e50914; color: #ffffff; border: none; border-radius: 4px; min-height: 48px; padding: 0 24px; font-size: 18px; font-weight: 600;",
        "card": "",
        "input": "background: rgba(22, 22, 22, 0.75); color: #ffffff; border: 1px solid #666666; border-radius: 4px; min-height: 56px; padding: 16px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "ultra",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Stark black theater with red-only CTAs and poster-driven content carousels"
      }
    },
    {
      "slug": "netlify",
      "name": "Netlify",
      "title": "Netlify",
      "category": "saas",
      "summary": "Modern web platform with bright teal-blue energy, black-and-white structure, and agent-ready developer tooling. Netlify's public site uses clean sans typography, strong contrast, code examples, and bright cyan/teal accents.",
      "density": "medium",
      "source": "design-md/netlify/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5fbfa",
        "accent": "#00c7b7",
        "accentAlt": "#00c7b7",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#dceeeb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cadbd8",
        "chartFill": "#59dbd0"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(17,24,39,.06)",
        "md": "0 12px 24px rgba(17,24,39,.06)",
        "lg": "0 12px 24px rgba(17,24,39,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#00c7b7; color:#0f172a; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #dceeeB; border-radius:22px; box-shadow:0 12px 24px rgba(17,24,39,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright cyan-teal on white developer platform with code-card dark contrast zones"
      }
    },
    {
      "slug": "nike",
      "name": "Nike",
      "title": "Nike",
      "category": "retail",
      "summary": "Performance retail with aggressive simplicity and image-led energy. Nike's public site stays rooted in black (`#111111`), white (`#FFFFFF`), soft grays, strong product photography, and bold uppercase or condensed headline moments that keep the brand athletic and direct.",
      "density": "medium",
      "source": "design-md/nike/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#d33918",
        "accentAlt": "#d33918",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#12805c",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#e27e69"
      },
      "fonts": {
        "display": "Futura Condensed Extra Bold",
        "body": "Helvetica Neue Condensed",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 6px 18px rgba(0, 0, 0, 0.06)",
        "md": "0 10px 24px rgba(0, 0, 0, 0.08)",
        "lg": "0 10px 24px rgba(0, 0, 0, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #111111; color: #ffffff; border: none; border-radius: 999px; min-height: 40px; padding: 0 18px; font-size: 15px; font-weight: 500;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Stark black-and-white athletic retail with bold condensed display type and product-photography-first commerce"
      }
    },
    {
      "slug": "notion",
      "name": "Notion",
      "title": "Notion",
      "category": "developer",
      "summary": "Connected workspace with editorial calm. The live site currently serves `NotionInter` webfonts and pairs warm white surfaces (`#FFFFFF`, `#F9F9F8`, `#FCF8F5`) with charcoal content text (`#191919`, `#37352F`), quiet gray structure, and selective accent bursts from current marketing surfaces such as teal (`#03C1BA`), violet (`#A361FF`), yellow (`#FFB600`), and orange (`#FF6522`).",
      "density": "medium",
      "source": "design-md/notion/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f9f9f8",
        "accent": "#03c1ba",
        "accentAlt": "#a361ff",
        "text": "#191919",
        "mutedText": "#131313",
        "border": "#e9e9e7",
        "success": "#0f9d58",
        "warning": "#ffb110",
        "danger": "#ff3b30",
        "grid": "#d6d6d5",
        "chartFill": "#5bd7d2"
      },
      "fonts": {
        "display": "Notion Inter",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "8px",
        "md": "10px",
        "lg": "12px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 0 0 2px #ffffff, 0 0 0 4px #2383e2",
        "md": "none",
        "lg": "0 0 0 3px rgba(35, 131, 226, 0.14)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #191919; color: #ffffff; height: 40px; padding: 0 16px; border: none; border-radius: 10px; font-size: 14px; font-weight: 500; transition: background 150ms ease, transform 150ms ease;",
        "card": "",
        "input": "background: #ffffff; color: #37352f; border: 1px solid #e9e9e7; border-radius: 8px; min-height: 36px; padding: 8px 12px;"
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Warm-white paper-like canvas with border-first block composition and zero shadow language"
      }
    },
    {
      "slug": "nvidia",
      "name": "NVIDIA",
      "title": "NVIDIA",
      "category": "saas",
      "summary": "High-performance computing and AI with black surfaces, luminous green branding, and premium technical polish. NVIDIA's public site uses dark contrast, bright green (`#76B900`), and dramatic product/AI storytelling.",
      "density": "medium",
      "source": "design-md/nvidia/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fff",
        "accent": "#76b900",
        "accentAlt": "#76b900",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#2b2b2b",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#282828",
        "chartFill": "#a6d259"
      },
      "fonts": {
        "display": "NVIDIA Sans",
        "body": "Inter",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "22px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#76b900; color:#0b0b0b; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#171717; color:#fff; border:1px solid #2b2b2b; border-radius:22px;",
        "input": ""
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": true,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Black cinematic hardware surfaces with luminous NVIDIA green focal accent and AI drama"
      }
    },
    {
      "slug": "oneplus",
      "name": "OnePlus",
      "title": "OnePlus",
      "category": "saas",
      "summary": "Premium mobile technology with focused intensity. OnePlus's current public presence combines deep black and white contrast, unmistakable red brand accents, clean device photography, and a confident \"Never Settle\" tone across flagship phones, foldables, tablets, wearables, and ecosystem products.",
      "density": "medium",
      "source": "design-md/oneplus/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#eb0029",
        "accentAlt": "#eb0029",
        "text": "#1f1f1f",
        "mutedText": "#171717",
        "border": "#d9dde3",
        "success": "#148a58",
        "warning": "#be7b00",
        "danger": "#d14343",
        "grid": "#c8cbd1",
        "chartFill": "#f25974"
      },
      "fonts": {
        "display": "OnePlus Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 30px rgba(0, 0, 0, 0.06)",
        "md": "0 0 0 4px rgba(255, 179, 193, 0.42)",
        "lg": "0 8px 18px rgba(0, 0, 0, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #eb0029; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f1f1f; border: 1px solid #d9dde3; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "High-contrast black-white with Never Settle red accent and flagship device hero photography"
      }
    },
    {
      "slug": "openai",
      "name": "OpenAI",
      "title": "OpenAI",
      "category": "developer",
      "summary": "Research-driven AI company with academic elegance. Clean whites (#ffffff) and conversational darks (#212121, #343541), signature ChatGPT green (#10a37f), S\u00f6hne typeface with precise letter-spacing, research paper aesthetic meets modern product design.",
      "density": "low",
      "source": "design-md/openai/DESIGN.md",
      "colors": {
        "bg": "#212121",
        "surface": "#2f2f2f",
        "accent": "#10a37f",
        "accentAlt": "#10a37f",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#ececf1",
        "success": "#0d8a6a",
        "warning": "#f59e0b",
        "danger": "#ef4146",
        "grid": "#efeff4",
        "chartFill": "#64c3ac"
      },
      "fonts": {
        "display": "S\u00f6hne",
        "body": "-apple-system",
        "mono": "S\u00f6hne Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 0 0 2px #ffffff,\n              0 0 0 4px #10a37f",
        "md": "0 0 0 1px #10a37f",
        "lg": "0 0 0 1px #ef4146"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: #10a37f; color: #ffffff; font-size: 14px; font-weight: 500; padding: 10px 16px; height: 40px; border-radius: 6px; border: none; letter-spacing: 0; transition: background 150ms ease;",
        "card": "background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #ececf1; transition: box-shadow 200ms ease;",
        "input": "background: #ffffff; color: #202123; font-size: 16px; font-family: var(--font-sans); padding: 10px 12px; height: 44px; border-radius: 8px; border: 1px solid #d9d9e3; transition: border-color 150ms ease; width: 100%;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Academic research aesthetic with signature ChatGPT green and purposeful whitespace minimalism"
      }
    },
    {
      "slug": "oracle",
      "name": "Oracle",
      "title": "Oracle",
      "category": "saas",
      "summary": "Enterprise cloud and applications with stark red-black branding and high-density product breadth. Oracle's public site uses white, black, and Oracle red to frame an extensive enterprise product catalog.",
      "density": "high",
      "source": "design-md/oracle/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#c74634",
        "accentAlt": "#c74634",
        "text": "#1f1f1f",
        "mutedText": "#171717",
        "border": "#e3e3e3",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d1d1d1",
        "chartFill": "#db877b"
      },
      "fonts": {
        "display": "Oracle Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "18px",
        "md": "18px",
        "lg": "18px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 10px 22px rgba(0,0,0,.05)",
        "md": "0 10px 22px rgba(0,0,0,.05)",
        "lg": "0 10px 22px rgba(0,0,0,.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#c74634; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e3e3e3; border-radius:18px; box-shadow:0 10px 22px rgba(0,0,0,.05);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "solid",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Sharp red-black-white enterprise stack with extensive product-family catalog density"
      }
    },
    {
      "slug": "patreon",
      "name": "Patreon",
      "title": "Patreon",
      "category": "saas",
      "summary": "Creator membership platform with a warm coral identity, rounded UI, and creator-economy pragmatism. Patreon's public site uses bright coral (`#FF424D`), white surfaces, friendly sans-serif typography, and approachable community-focused messaging.",
      "density": "medium",
      "source": "design-md/patreon/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#fff7f6",
        "accent": "#ff424d",
        "accentAlt": "#ff424d",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e9ddda",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d6cbc9",
        "chartFill": "#ff848b"
      },
      "fonts": {
        "display": "ABC Favorit",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "24px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(17,17,17,.06)",
        "md": "0 12px 24px rgba(17,17,17,.06)",
        "lg": "0 12px 24px rgba(17,17,17,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#111; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e9ddda; border-radius:24px; box-shadow:0 12px 24px rgba(17,17,17,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Coral-anchored creator platform with warm off-white surfaces and community-first rounded UI"
      }
    },
    {
      "slug": "paypal",
      "name": "PayPal",
      "title": "PayPal",
      "category": "finance",
      "summary": "Digital payments with a polished blue trust system. PayPal's current public site combines `PayPal Pro` / `PayPal Sans`-style typography with deep navy (`#003087`), bright blue (`#0070E0`), softer cyan-blue (`#009CDE`), white (`#FFFFFF`), and pale neutral backgrounds for commerce and finance messaging.",
      "density": "medium",
      "source": "design-md/paypal/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ffffff",
        "accent": "#0070e0",
        "accentAlt": "#0070e0",
        "text": "#0c0c0d",
        "mutedText": "#09090a",
        "border": "#d9e2ec",
        "success": "#127a43",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c8d0d9",
        "chartFill": "#59a2eb"
      },
      "fonts": {
        "display": "PayPal Pro",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 32px rgba(0, 48, 135, 0.08)",
        "md": "0 0 0 4px rgba(0, 112, 224, 0.16)",
        "lg": "0 8px 20px rgba(0, 48, 135, 0.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0070e0; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "background: #ffffff; border: 1px solid #d9e2ec; border-radius: 24px; box-shadow: 0 14px 32px rgba(0, 48, 135, 0.08);",
        "input": "background: #ffffff; color: #0c0c0d; border: 1px solid #d9e2ec; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Layered navy-to-cyan blue trust palette with rounded consumer-finance white cards"
      }
    },
    {
      "slug": "playstation",
      "name": "PlayStation",
      "title": "PlayStation",
      "category": "saas",
      "summary": "Premium gaming ecosystem with iconic blue identity. PlayStation Blue (#003791), dark immersive backgrounds, SST typography, trophy achievements, and controller-centric interactions.",
      "density": "medium",
      "source": "design-md/playstation/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#1f1f1f",
        "accent": "#0070d1",
        "accentAlt": "#003791",
        "text": "#0070d1",
        "mutedText": "#00549d",
        "border": "#00c853",
        "success": "#00c853",
        "warning": "#ffb800",
        "danger": "#ff4444",
        "grid": "#00b84c",
        "chartFill": "#59a2e1"
      },
      "fonts": {
        "display": "SST",
        "body": "Sony SST",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "12px",
        "lg": "24px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 2px 8px rgba(0, 112, 209, 0.3)",
        "md": "0 4px 12px rgba(0, 112, 209, 0.4)",
        "lg": "none"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: linear-gradient(180deg, #0070d1 0%, #005bb5 100%); color: #ffffff; font-size: 14px; font-weight: 600; padding: 12px 24px; min-height: 44px; border-radius: 22px; border: none; text-transform: none; transition: all 200ms ease; box-shadow: 0 2px 8px rgba(0, 112, 209, 0.3);",
        "card": "",
        "input": "background: #2d2d2d; border: 1px solid transparent; border-radius: 24px; color: #ffffff; font-size: 14px; padding: 12px 16px 12px 44px; width: 100%; transition: all 200ms ease;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "none",
        "cardShadow": "dramatic",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Pure OLED black with PlayStation Blue accent and cinematic game-art hero cards"
      }
    },
    {
      "slug": "qualcomm",
      "name": "Qualcomm",
      "title": "Qualcomm",
      "category": "saas",
      "summary": "Intelligent computing everywhere with enterprise-scale polish. Qualcomm's current public site blends bright white sections, deep navy framing, vivid blue-teal gradients, chip-platform product families, and clean editorial hierarchy to make AI, connectivity, mobile, compute, and automotive technology feel expansive, credible, and future-facing.",
      "density": "medium",
      "source": "design-md/qualcomm/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4f7fb",
        "accent": "#0066ff",
        "accentAlt": "#0066ff",
        "text": "#10243e",
        "mutedText": "#0c1b2e",
        "border": "#d8e3f1",
        "success": "#119e73",
        "warning": "#b7791f",
        "danger": "#d14343",
        "grid": "#c7d1de",
        "chartFill": "#599cff"
      },
      "fonts": {
        "display": "Qualcomm Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 34px rgba(8, 26, 53, 0.06)",
        "md": "0 0 0 4px rgba(148, 223, 240, 0.35)",
        "lg": "0 8px 20px rgba(8, 26, 53, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0066ff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #10243e; border: 1px solid #d8e3f1; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "White canvas with deep navy anchors and blue-to-teal gradient for chip-platform hierarchy"
      }
    },
    {
      "slug": "realme",
      "name": "realme",
      "title": "realme",
      "category": "saas",
      "summary": "Youth-focused technology with energetic confidence. realme's current global site combines bright yellow, black, and white with bold product imagery, confident category labels, and trend-aware collaborations to create a consumer-tech design system that feels fast, youthful, and proudly performance-oriented.",
      "density": "medium",
      "source": "design-md/realme/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f6f8",
        "accent": "#ffd600",
        "accentAlt": "#3b82f6",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#d8dde5",
        "success": "#148a58",
        "warning": "#e0b800",
        "danger": "#d14343",
        "grid": "#c7cbd3",
        "chartFill": "#e0bc00"
      },
      "fonts": {
        "display": "realme Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 28px rgba(17, 17, 17, 0.05)",
        "md": "0 0 0 4px rgba(255, 241, 161, 0.45)",
        "lg": "0 8px 18px rgba(17, 17, 17, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #111111; color: #ffd600; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2937; border: 1px solid #d8dde5; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Signature yellow on black/white structural contrast for youth-focused energetic product launches"
      }
    },
    {
      "slug": "reddit",
      "name": "Reddit",
      "title": "Reddit",
      "category": "media",
      "summary": "Community-driven social platform with card-based content, threaded discussions, and the iconic orangered accent. Clean, scannable, and built for endless scrolling.",
      "density": "medium",
      "source": "design-md/reddit/DESIGN.md",
      "colors": {
        "bg": "#dae0e6",
        "surface": "#ffffff",
        "accent": "#ff4500",
        "accentAlt": "#ff4500",
        "text": "#1c1c1c",
        "mutedText": "#151515",
        "border": "#edeff1",
        "success": "#46d160",
        "warning": "#ffb000",
        "danger": "#ff0000",
        "grid": "#dadcde",
        "chartFill": "#ff8659"
      },
      "fonts": {
        "display": "Inter",
        "body": "Inter",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "4px",
        "lg": "4px",
        "pill": "9999px"
      },
      "shadow": {
        "sm": "0 0 0 1px rgba(0, 0, 0, 0.1)",
        "md": "0 2px 4px rgba(0, 0, 0, 0.1)",
        "lg": "0 2px 4px rgba(0, 0, 0, 0.5)"
      },
      "spacing": [
        4,
        8,
        12,
        13,
        16,
        20,
        24,
        32
      ],
      "components": {
        "button": "",
        "card": "",
        "input": "width: 100%; padding: 8px 12px; font-size: 14px; border: 1px solid #EDEFF1; border-radius: 4px; background: #F6F7F8; color: #1C1C1C;"
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Iconic Orangered upvote accent anchoring a card-dense community feed"
      }
    },
    {
      "slug": "revolut",
      "name": "Revolut",
      "title": "Revolut",
      "category": "finance",
      "summary": "Global money movement with sleek app-first confidence. Revolut's current public site uses bright white surfaces, deep near-black framing, sharp product screenshots, metallic card imagery, and blue-forward accents to make spending, saving, travel, and multi-currency money management feel premium, fast, and highly controlled.",
      "density": "medium",
      "source": "design-md/revolut/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f6f7fb",
        "accent": "#2563ff",
        "accentAlt": "#2563ff",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#d8e0ed",
        "success": "#119e5a",
        "warning": "#b7791f",
        "danger": "#d14343",
        "grid": "#c7ceda",
        "chartFill": "#719aff"
      },
      "fonts": {
        "display": "Aeonik",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 34px rgba(11, 13, 18, 0.07)",
        "md": "0 0 0 4px rgba(159, 185, 255, 0.35)",
        "lg": "0 8px 20px rgba(11, 13, 18, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0b0d12; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1f2937; border: 1px solid #d8e0ed; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "White canvas with near-black deep contrast panels and metallic card imagery for premium app-first fintech"
      }
    },
    {
      "slug": "robinhood",
      "name": "Robinhood",
      "title": "Robinhood",
      "category": "finance",
      "summary": "Investing and trading with a stripped-down, high-contrast fintech identity. Robinhood's public site uses a mostly black-and-white base with its signature vivid green (`#00C805`), minimal chrome, and direct product framing for investing, crypto, cards, and brokerage tools.",
      "density": "medium",
      "source": "design-md/robinhood/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#00c805",
        "accentAlt": "#00c805",
        "text": "#0a0a0a",
        "mutedText": "#080808",
        "border": "#e5e5e5",
        "success": "#ddfbe3",
        "warning": "#f59e0b",
        "danger": "#ff5000",
        "grid": "#d3d3d3",
        "chartFill": "#59db5c"
      },
      "fonts": {
        "display": "Graphik",
        "body": "Helvetica Neue",
        "mono": "Roboto Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 28px rgba(10, 10, 10, 0.06)",
        "md": "0 8px 18px rgba(10, 10, 10, 0.05)",
        "lg": "0 14px 30px rgba(10, 10, 10, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #00c805; color: #0a0a0a; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #0a0a0a; border: 1px solid #e5e5e5; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "High-contrast black/white shell with vivid green as the sole emotional and brand anchor"
      }
    },
    {
      "slug": "salesforce",
      "name": "Salesforce",
      "title": "Salesforce",
      "category": "saas",
      "summary": "Enterprise CRM with bright cloud-brand optimism and structured product breadth. Salesforce's public site uses `Salesforce Sans`, cloud-heavy imagery, white and sky-blue surfaces, and a vivid brand blue anchored around `#0176D3`.",
      "density": "high",
      "source": "design-md/salesforce/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eaf5fe",
        "accent": "#0176d3",
        "accentAlt": "#0176d3",
        "text": "#181818",
        "mutedText": "#121212",
        "border": "#d8e6f4",
        "success": "#2e844a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c7d4e0",
        "chartFill": "#5aa6e2"
      },
      "fonts": {
        "display": "Salesforce Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 28px rgba(3, 45, 96, 0.06)",
        "md": "0 0 0 4px rgba(1, 118, 211, 0.16)",
        "lg": "0 8px 20px rgba(3, 45, 96, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0176d3; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 15px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #181818; border: 1px solid #d8e6f4; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Sky-blue cloud-brand optimism with rounded modules, friendly illustrations, and deep navy footer anchors"
      }
    },
    {
      "slug": "samsung",
      "name": "Samsung",
      "title": "Samsung",
      "category": "saas",
      "summary": "Consumer electronics with premium hardware polish and broad product merchandising. Samsung's public site blends `Samsung Sharp Sans` with `SamsungOne`, using a black-and-white foundation, cool grays, brand blue highlights, and large product-stage imagery for phones, TVs, appliances, and accessories.",
      "density": "medium",
      "source": "design-md/samsung/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#1428a0",
        "accentAlt": "#0b5fff",
        "text": "#000000",
        "mutedText": "#000000",
        "border": "#e6e6e6",
        "success": "#12805c",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d4d4d4",
        "chartFill": "#6673c1"
      },
      "fonts": {
        "display": "Samsung Sharp Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 18px rgba(0, 0, 0, 0.05)",
        "md": "0 14px 30px rgba(0, 0, 0, 0.08)",
        "lg": "0 14px 30px rgba(0, 0, 0, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #000000; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #000000; border: 1px solid #e6e6e6; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Samsung Sharp Sans black-and-white product staging with large hero photography and restrained cobalt blue accent"
      }
    },
    {
      "slug": "shopify",
      "name": "Shopify Polaris",
      "title": "Shopify",
      "category": "saas",
      "summary": "Shopify Polaris is a comprehensive design system built to create consistent, efficient, and professional merchant experiences across the Shopify admin. The system emphasizes data-rich views, action-driven interfaces, and clean professional aesthetics optimized for e-commerce management workflows.",
      "density": "medium",
      "source": "design-md/shopify/DESIGN.md",
      "colors": {
        "bg": "#303030",
        "surface": "#3a3a3a",
        "accent": "#008060",
        "accentAlt": "#95bf47",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#5e5e5e",
        "success": "#008060",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#7b7b7b",
        "chartFill": "#59ac98"
      },
      "fonts": {
        "display": "var(--p-font-family-sans)",
        "body": "var(--p-font-size-350)",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "6px",
        "md": "10px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "var(--p-shadow-button-primary)",
        "md": "var(--p-shadow-button-primary-hover)",
        "lg": "var(--p-shadow-button-primary-inset)"
      },
      "spacing": [
        1,
        2,
        4,
        6,
        8,
        12,
        16,
        20
      ],
      "components": {
        "button": "background: var(--p-color-bg-fill-brand); color: var(--p-color-text-brand-on-bg-fill); box-shadow: var(--p-shadow-button-primary); border-radius: var(--p-border-radius-100); padding: 8px 16px; font-weight: var(--p-font-weight-medium);",
        "card": "background: var(--p-color-bg-surface); border-radius: var(--p-border-radius-200); box-shadow: var(--p-shadow-100); padding: var(--p-space-card-padding); / 16px /",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "soft",
        "cardBorder": "solid",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Polaris admin system with data-rich merchant UX, charcoal primary buttons, and Shopify green success accents"
      }
    },
    {
      "slug": "slack",
      "name": "Slack",
      "title": "Slack",
      "category": "saas",
      "summary": "Work collaboration with enterprise utility and brand warmth. Slack's current public site mixes `Larsseit`-style display typography with `Slack-Circular-Pro`-style UI text, anchored by aubergine (`#4A154B`), white (`#FFFFFF`), warm off-white (`#F8F5F0`), and the familiar multicolor accent system of green (`#2EB67D`), blue (`#36C5F0`), yellow (`#ECB22E`), and red (`#E01E5A`).",
      "density": "medium",
      "source": "design-md/slack/DESIGN.md",
      "colors": {
        "bg": "#f8f5f0",
        "surface": "#f4ede4",
        "accent": "#2eb67d",
        "accentAlt": "#36c5f0",
        "text": "#1d1c1d",
        "mutedText": "#161516",
        "border": "#ddd6d1",
        "success": "#2eb67d",
        "warning": "#4a154b",
        "danger": "#dc2626",
        "grid": "#cbc5c0",
        "chartFill": "#77d0aa"
      },
      "fonts": {
        "display": "Larsseit",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 30px rgba(29, 28, 29, 0.08)",
        "md": "0 0 0 4px rgba(97, 31, 105, 0.14)",
        "lg": "0 8px 24px rgba(29, 28, 29, 0.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #4a154b; color: #ffffff; border: 1px solid #4a154b; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 15px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #1d1c1d; border: 1px solid #c9c1bc; border-radius: 12px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "everywhere",
        "specialNote": "Aubergine anchor on warm ivory backgrounds with four-color categorical accent system"
      }
    },
    {
      "slug": "snapchat",
      "name": "Snapchat",
      "title": "Snapchat",
      "category": "saas",
      "summary": "Camera-first social platform with ephemeral messaging. Signature Yellow (#FFFC00), playful Gen-Z aesthetic, Bitmoji-integrated, designed for spontaneous visual communication.",
      "density": "medium",
      "source": "design-md/snapchat/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ffffff",
        "accent": "#fffc00",
        "accentAlt": "#fffc00",
        "text": "#000000",
        "mutedText": "#000000",
        "border": "#e8e8e8",
        "success": "#c4c4c4",
        "warning": "#ffb300",
        "danger": "#ff3b30",
        "grid": "#d5d5d5",
        "chartFill": "#e0de00"
      },
      "fonts": {
        "display": "Graphik",
        "body": "-apple-system",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "18px",
        "lg": "28px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 2px 8px rgba(0, 0, 0, 0.15)",
        "md": "0 4px 16px rgba(0, 0, 0, 0.15)",
        "lg": "0 1px 3px rgba(0,0,0,0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32
      ],
      "components": {
        "button": "background: #FFFC00; color: #000000; font-size: 15px; font-weight: 600; padding: 14px 24px; border-radius: 28px; border: none; min-height: 48px; transition: transform 150ms ease, background 150ms ease;",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "compact",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "dominant",
        "specialNote": "Signature yellow on pure black/white with camera-first ephemeral Gen-Z gesture UI"
      }
    },
    {
      "slug": "sofi",
      "name": "SoFi",
      "title": "SoFi",
      "category": "finance",
      "summary": "Consumer finance with a bright cyan-blue identity, rounded fintech surfaces, and benefit-led product framing. SoFi's public site uses strong teal/cyan branding, white cards, and mainstream financial product storytelling.",
      "density": "medium",
      "source": "design-md/sofi/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f3fbfe",
        "accent": "#00a3e0",
        "accentAlt": "#00a3e0",
        "text": "#0f172a",
        "mutedText": "#0b1120",
        "border": "#d9eef5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c8dbe1",
        "chartFill": "#59c3eb"
      },
      "fonts": {
        "display": "Apercu",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(15,23,42,.06)",
        "md": "0 12px 24px rgba(15,23,42,.06)",
        "lg": "0 12px 24px rgba(15,23,42,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#00a3e0; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #d9eef5; border-radius:20px; box-shadow:0 12px 24px rgba(15,23,42,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright cyan-teal on white rounded cards with benefit-bundle consumer fintech framing"
      }
    },
    {
      "slug": "sony",
      "name": "Sony",
      "title": "Sony",
      "category": "saas",
      "summary": "Consumer electronics with black-and-white premium restraint and entertainment-adjacent polish. Sony's public electronics site uses dark framing, white text and surfaces, and clean premium product presentation.",
      "density": "medium",
      "source": "design-md/sony/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#2563eb",
        "accentAlt": "#4c7fef",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#719af2"
      },
      "fonts": {
        "display": "SST",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#111; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "device_premium",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Black-dominant sections with SST custom typeface and near-zero accent color for controlled premium hardware restraint"
      }
    },
    {
      "slug": "spotify",
      "name": "Spotify",
      "title": "Spotify",
      "category": "media",
      "summary": "Streaming product with immersive dark-mode gravity. The current public Spotify web surfaces ship `SpotifyMixUI`, `SpotifyMixUITitle`, `SpotifyMixUITitleVariable`, and `SpotifyMixMono`, and rely on near-black surfaces (`#121212`, `#181818`, `#141414`, `#000000`), elevated charcoal panels (`#282828`, `#1F1F1F`), bright white text, subdued gray copy (`#B3B3B3`, `#A7A7A7`), and the signature Spotify green (`#1ED760`, `#1DB954`, `#1ABC54`, `#13873C`) with compact Encore spacing and small-to-medium corner radii.",
      "density": "high",
      "source": "design-md/spotify/DESIGN.md",
      "colors": {
        "bg": "#121212",
        "surface": "#181818",
        "accent": "#1ed760",
        "accentAlt": "#1ed760",
        "text": "#ffffff",
        "mutedText": "#ffffff",
        "border": "#ffffff",
        "success": "#96f0b6",
        "warning": "#ffd97e",
        "danger": "#e91429",
        "grid": "#ffffff",
        "chartFill": "#6de598"
      },
      "fonts": {
        "display": "SpotifyMixUI",
        "body": "CircularSp-Arab",
        "mono": "SpotifyMixMono"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "8px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 16px 24px rgba(0, 0, 0, 0.3), 0 6px 8px rgba(0, 0, 0, 0.2)",
        "md": "0 6px 8px rgba(0, 0, 0, 0.2)",
        "lg": "0 16px 24px rgba(0, 0, 0, 0.3)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #1ed760; color: #000000; border: none; border-radius: 999px; min-height: 48px; padding: 0 24px; font-size: 14px; font-weight: 700; transition: transform 100ms ease, background 150ms ease;",
        "card": "",
        "input": "background: #ffffff; color: #000000; border: none; border-radius: 4px; min-height: 48px; padding: 12px 16px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "none",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "filled_area",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Layered near-black surfaces with green as the sole CTA and brand accent"
      }
    },
    {
      "slug": "square",
      "name": "Square",
      "title": "Square",
      "category": "finance",
      "summary": "Commerce infrastructure with black-and-white precision and practical business breadth. Square's public site uses a clean sans system, sharp monochrome structure, and modest accent color while balancing payments, hardware, restaurants, retail, appointments, and services in one cohesive platform.",
      "density": "medium",
      "source": "design-md/square/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f6f6f6",
        "accent": "#12805c",
        "accentAlt": "#eaf2ff",
        "text": "#0d0d0d",
        "mutedText": "#0a0a0a",
        "border": "#e3e3e3",
        "success": "#12805c",
        "warning": "#a55f14",
        "danger": "#dc2626",
        "grid": "#d1d1d1",
        "chartFill": "#65ac95"
      },
      "fonts": {
        "display": "Square Sans Display",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 10px 24px rgba(13, 13, 13, 0.06)",
        "md": "0 8px 18px rgba(13, 13, 13, 0.05)",
        "lg": "0 14px 30px rgba(13, 13, 13, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0d0d0d; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #0d0d0d; border: 1px solid #e3e3e3; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Black-and-white monochrome precision with near-zero decorative color; operational premium"
      }
    },
    {
      "slug": "starbucks",
      "name": "Starbucks",
      "title": "Starbucks",
      "category": "saas",
      "summary": "Item added to bag. Total: 3 items.",
      "density": "medium",
      "source": "design-md/starbucks/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#6b7d7b",
        "accent": "#00704a",
        "accentAlt": "#00704a",
        "text": "#1e3932",
        "mutedText": "#162b26",
        "border": "#e0e0e0",
        "success": "#00754a",
        "warning": "#f2a900",
        "danger": "#d62b1f",
        "grid": "#cecece",
        "chartFill": "#59a289"
      },
      "fonts": {
        "display": "SoDo Sans",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "50px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 1px 3px rgba(0, 0, 0, 0.08)",
        "md": "0 8px 24px rgba(0, 0, 0, 0.12)",
        "lg": "0 0 0 4px rgba(0, 112, 74, 0.2)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "",
        "card": "padding: var(--space-6);",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Warm cream and deep house-green palette evoking coffeehouse warmth and community ritual"
      }
    },
    {
      "slug": "steam",
      "name": "Steam",
      "title": "Steam",
      "category": "saas",
      "summary": "Digital gaming distribution platform with dark, immersive aesthetic. Navy blue gradients (#1b2838), Steam cyan accent (#66c0f4), and commerce-focused UI patterns for the world's largest PC gaming storefront.",
      "density": "high",
      "source": "design-md/steam/DESIGN.md",
      "colors": {
        "bg": "#171a21",
        "surface": "#2a475e",
        "accent": "#1b2838",
        "accentAlt": "#66c0f4",
        "text": "#c7d5e0",
        "mutedText": "#dbe4eb",
        "border": "#57cbde",
        "success": "#5c7e10",
        "warning": "#f59e0b",
        "danger": "#a34c25",
        "grid": "#75d4e4",
        "chartFill": "#6b737e"
      },
      "fonts": {
        "display": "Motiva Sans",
        "body": "Arial",
        "mono": "Consolas"
      },
      "radius": {
        "sm": "2px",
        "md": "3px",
        "lg": "10px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 0 15px rgba(102, 192, 244, 0.3)",
        "md": "0 0 20px rgba(0, 0, 0, 0.5)",
        "lg": "0 0 10px rgba(0, 0, 0, 0.4)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24
      ],
      "components": {
        "button": "background: linear-gradient(to bottom, #6fa720 5%, #588a1b 95%); border-radius: 2px; border: none; color: #d2e885; font-size: 15px; padding: 0 15px; height: 30px; text-shadow: 1px 1px 0 rgba(0, 0, 0, 0.3); cursor: pointer;",
        "card": "",
        "input": "background: #32465a; border: 1px solid #233c4d; border-radius: 3px; color: #c7d5e0; font-size: 13px; padding: 10px 12px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "medium",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Deep navy-to-black gradient foundation with Steam cyan and bright green purchase CTAs"
      }
    },
    {
      "slug": "stripe",
      "name": "Stripe",
      "title": "Stripe",
      "category": "developer",
      "summary": "Financial infrastructure with developer-grade precision. The live site currently serves `Sohne` and `Source Code Pro`, combining white and mist-blue surfaces (`#FFFFFF`, `#F8FAFD`) with deep ink/navy foundations (`#061B31`, `#30313D`) and a vivid accent spectrum anchored by Stripe violet (`#533AFD`, `#635BFF`), electric blue (`#0073E6`, `#0570DE`), green (`#00D66F`), orange (`#FF6118`), and pink (`#FB76FA`).",
      "density": "high",
      "source": "design-md/stripe/DESIGN.md",
      "colors": {
        "bg": "#f8fafd",
        "surface": "#fcfdfe",
        "accent": "#533afd",
        "accentAlt": "#635bff",
        "text": "#061b31",
        "mutedText": "#041425",
        "border": "#e3ecf7",
        "success": "#00d66f",
        "warning": "#ffcf5e",
        "danger": "#df1b41",
        "grid": "#d1d9e3",
        "chartFill": "#8f7ffe"
      },
      "fonts": {
        "display": "Sohne",
        "body": "-apple-system",
        "mono": "Source Code Pro"
      },
      "radius": {
        "sm": "4px",
        "md": "18px",
        "lg": "18px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 20px rgba(83, 58, 253, 0.24)",
        "md": "0 0 0 3px rgba(5, 112, 222, 0.2), 0 8px 20px rgba(83, 58, 253, 0.24)",
        "lg": "0 18px 40px rgba(13, 23, 56, 0.15)"
      },
      "spacing": [
        2,
        4,
        8,
        12,
        16,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: #533afd; color: #ffffff; height: 44px; padding: 0 18px; border: none; border-radius: 999px; font-size: 15px; font-weight: 500; box-shadow: 0 8px 20px rgba(83, 58, 253, 0.24); transition: transform 150ms ease, box-shadow 150ms ease, background 150ms ease;",
        "card": "background: #ffffff; border: 1px solid rgba(212, 222, 233, 0.75); border-radius: 18px; box-shadow: 0 18px 40px rgba(13, 23, 56, 0.15);",
        "input": "background: #ffffff; color: #30313d; border: 1px solid #d4dee9; border-radius: 4px; padding: 12px; font-family: var(--font-ui);"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "medium",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Vivid Stripe violet atop mist-blue surfaces with kinetic gradient marketing; developer-grade precision"
      }
    },
    {
      "slug": "substack",
      "name": "Substack",
      "title": "Substack",
      "category": "media",
      "summary": "Publishing with literary simplicity, serif display tone, and restrained orange brand cues. Substack's public site uses a clean editorial layout, black-and-white structure, and orange accents to frame newsletters, writers, and subscriptions.",
      "density": "medium",
      "source": "design-md/substack/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f8f8",
        "accent": "#ff6719",
        "accentAlt": "#ff6719",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#ff9c6a"
      },
      "fonts": {
        "display": "Georgia",
        "body": "Iowan Old Style",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "18px",
        "md": "18px",
        "lg": "18px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#ff6719; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:18px;",
        "input": ""
      },
      "overrides": {
        "variant": "editorial",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Georgia serif display with restrained orange brand cue; literary independent-publishing minimalism"
      }
    },
    {
      "slug": "supabase",
      "name": "Supabase",
      "title": "Supabase",
      "category": "developer",
      "summary": "### Brand Identity Supabase is the open-source Firebase alternative, providing a suite of backend tools built around PostgreSQL. The brand embodies developer empowerment, open-source philosophy, and technical sophistication while maintaining approachability.",
      "density": "medium",
      "source": "design-md/supabase/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#252525",
        "accent": "#3ecf8e",
        "accentAlt": "#4ff8a8",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#2e2e2e",
        "success": "#3ecf8e",
        "warning": "#facc15",
        "danger": "#ef4444",
        "grid": "#2a2a2a",
        "chartFill": "#82e0b6"
      },
      "fonts": {
        "display": "-apple-system",
        "body": "BlinkMacSystemFont",
        "mono": "Source Code Pro"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "12px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 4px 12px rgba(62, 207, 142, 0.3)",
        "md": "0 0 0 3px rgba(62, 207, 142, 0.15)",
        "lg": "0 0 0 3px var(--error-light)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "background: var(--brand-green); color: #111111; padding: var(--button-padding-md); border-radius: 6px; font-weight: 500; font-size: 14px; border: none; cursor: pointer; transition: all 0.2s ease;",
        "card": "background: var(--surface-dark); border: 1px solid var(--border-default); border-radius: 8px; padding: var(--card-padding-md); transition: all 0.2s ease;",
        "input": "background: var(--surface-dark); border: 1px solid var(--border-default); border-radius: 6px; padding: var(--input-padding-md); font-size: 14px; color: var(--text-primary); width: 100%; transition: all 0.2s ease;"
      },
      "overrides": {
        "variant": "dark_technical",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "medium",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Near-black surfaces with vivid Supabase green; open-source dev-tool dark default"
      }
    },
    {
      "slug": "target",
      "name": "Target",
      "title": "Target",
      "category": "retail",
      "summary": "Target Corporation is one of America's largest retailers, known for its distinctive red bullseye logo and commitment to delivering an elevated shopping experience at affordable prices. Founded in 1962, Target has cultivated a brand identity that balances approachability with style, often described as \"cheap chic.\" The design system reflects Target's mission to help all families discover the joy of everyday life through accessible design, quality products, and exceptional value.",
      "density": "medium",
      "source": "design-md/target/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#cc0000",
        "accentAlt": "#cc0000",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#ededed",
        "success": "#008300",
        "warning": "#ffb800",
        "danger": "#cc0000",
        "grid": "#dadada",
        "chartFill": "#de5959"
      },
      "fonts": {
        "display": "Helvetica Neue",
        "body": "Helvetica",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "6px",
        "md": "10px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 4px 12px rgba(0, 0, 0, 0.12)",
        "md": "0 0 0 3px rgba(204, 0, 0, 0.2)",
        "lg": "0 0 0 3px rgba(204, 0, 0, 0.2)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32,
        40
      ],
      "components": {
        "button": "",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "dominant",
        "specialNote": "Bullseye red used as both brand and functional color across dense retail commerce surfaces"
      }
    },
    {
      "slug": "threads",
      "name": "Threads (Meta)",
      "title": "Threads",
      "category": "media",
      "summary": "A comprehensive design guide for Threads' visual identity (2023-2026)",
      "density": "medium",
      "source": "design-md/threads/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f5f5",
        "accent": "#feda77",
        "accentAlt": "#f58529",
        "text": "#000000",
        "mutedText": "#000000",
        "border": "#e0e0e0",
        "success": "#00a400",
        "warning": "#feda77",
        "danger": "#ed4956",
        "grid": "#cecece",
        "chartFill": "#e0c069"
      },
      "fonts": {
        "display": "-apple-system",
        "body": "BlinkMacSystemFont",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "10px",
        "md": "12px",
        "lg": "16px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 2px 12px rgba(0, 0, 0, 0.15)",
        "md": "0 4px 24px rgba(0, 0, 0, 0.2)",
        "lg": "0 -4px 20px rgba(0, 0, 0, 0.15)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "",
        "card": "",
        "input": "background-color: #F0F0F0; border: none; border-radius: 12px; padding: 12px 16px; font-size: 16px; color: #000000; width: 100%; outline: none;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "normal",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Binary pure-white / pure-black mode system; zero decorative chrome, text and avatars only"
      }
    },
    {
      "slug": "tiktok",
      "name": "TikTok",
      "title": "TikTok",
      "category": "media",
      "summary": "### Core Identity TikTok's design is bold, immersive, and unapologetically Gen-Z. The interface disappears to let content shine\u2014video is the hero, and everything else exists to amplify creator expression.",
      "density": "medium",
      "source": "design-md/tiktok/DESIGN.md",
      "colors": {
        "bg": "#fe2c55",
        "surface": "#1a1a1a",
        "accent": "#25f4ee",
        "accentAlt": "#fe2c55",
        "text": "#111111",
        "mutedText": "#646464",
        "border": "#333333",
        "success": "#00f076",
        "warning": "#ffe135",
        "danger": "#ff4444",
        "grid": "#585858",
        "chartFill": "#21d7d1"
      },
      "fonts": {
        "display": "TikTok Sans",
        "body": "Proxima Nova",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "12px",
        "lg": "16px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 0 20px rgba(254, 44, 85, 0.6)",
        "md": "0 0 20px rgba(37, 244, 238, 0.6)",
        "lg": "-3px 0 15px rgba(37, 244, 238, 0.5),\n  3px 0 15px rgba(254, 44, 85, 0.5)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        20,
        24,
        32
      ],
      "components": {
        "button": "",
        "card": "box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);",
        "input": ""
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "ultra",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "dramatic",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "normal",
        "accentUsage": "everywhere",
        "specialNote": "Full-bleed pure-black with cyan-to-pink gradient pulse; video UI disappears to show content"
      }
    },
    {
      "slug": "trello",
      "name": "Trello",
      "title": "Trello",
      "category": "saas",
      "summary": "Visual task management with playful productivity and board-first clarity. Trello's public site uses a bright, approachable design language rooted in white, pale blue, bold blue gradients, rounded cards, and simple productivity metaphors like boards, cards, inboxes, and planners.",
      "density": "medium",
      "source": "design-md/trello/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4f5f7",
        "accent": "#0c66e4",
        "accentAlt": "#0c66e4",
        "text": "#172b4d",
        "mutedText": "#11203a",
        "border": "#dfe1e6",
        "success": "#36b37e",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#cdcfd4",
        "chartFill": "#619ced"
      },
      "fonts": {
        "display": "Charlie Display",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "12px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(23, 43, 77, 0.06)",
        "md": "0 8px 18px rgba(23, 43, 77, 0.05)",
        "lg": "0 16px 28px rgba(23, 43, 77, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0c66e4; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #172b4d; border: 1px solid #dfe1e6; border-radius: 12px; min-height: 44px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "playful",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Bright blue gradient with rounded illustrated board cards and friendly productivity metaphors"
      }
    },
    {
      "slug": "tripadvisor",
      "name": "Tripadvisor",
      "title": "Tripadvisor",
      "category": "saas",
      "summary": "Travel discovery with content-heavy browsing, green brand cues, and review-driven utility. Tripadvisor's public site uses white surfaces, black text, rounded search controls, and the familiar Tripadvisor green (`#34E0A1`) with review-and-discovery framing.",
      "density": "medium",
      "source": "design-md/tripadvisor/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f7f7",
        "accent": "#34e0a1",
        "accentAlt": "#34e0a1",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e5e5e5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d3d3",
        "chartFill": "#2ec58e"
      },
      "fonts": {
        "display": "Trip Sans",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#111; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:600;",
        "card": "background:#fff; border:1px solid #e5e5e5; border-radius:20px;",
        "input": ""
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Vivid mint-green brand accent as highlight-only on white review-and-search discovery interface"
      }
    },
    {
      "slug": "twitch",
      "name": "Twitch",
      "title": "Twitch",
      "category": "media",
      "summary": "Live streaming platform with gaming-first aesthetic. Twitch Purple (#9146FF) accent, dark immersive backgrounds, real-time engagement through chat, emotes, and community features.",
      "density": "medium",
      "source": "design-md/twitch/DESIGN.md",
      "colors": {
        "bg": "#f7f7f8",
        "surface": "#18181b",
        "accent": "#9146ff",
        "accentAlt": "#9146ff",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#00f593",
        "success": "#00f593",
        "warning": "#ffca5f",
        "danger": "#eb0400",
        "grid": "#00e187",
        "chartFill": "#b887ff"
      },
      "fonts": {
        "display": "Roobert",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "6px",
        "lg": "8px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 4px 8px rgba(0, 0, 0, 0.4)",
        "md": "0 8px 32px rgba(0, 0, 0, 0.6)",
        "lg": "0 8px 32px rgba(0, 0, 0, 0.6)"
      },
      "spacing": [
        4,
        8,
        10,
        16,
        20,
        24,
        32
      ],
      "components": {
        "button": "background: #9146ff; color: #ffffff; font-size: 13px; font-weight: 600; padding: 8px 16px; height: 30px; border-radius: 4px; border: none; transition: background-color 100ms ease;",
        "card": "",
        "input": "background: #3d3d40; border: 2px solid transparent; border-radius: 6px; color: #efeff1; font-size: 14px; padding: 8px 12px 8px 36px; width: 100%; height: 36px;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "medium",
        "metricStyle": "stat_badge",
        "chartFeel": "filled_area",
        "densityClass": "dense",
        "accentUsage": "dominant",
        "specialNote": "Twitch Purple on near-black with pulsing live indicators and dense chat overlay"
      }
    },
    {
      "slug": "uber",
      "name": "Uber",
      "title": "Uber",
      "category": "saas",
      "summary": "Urban mobility with a crisp black-and-white interface core. Uber's current public site uses `Uber Move Display` and `Uber Move Text`, leaning on black (`#000000`), white (`#FFFFFF`), light gray (`#F6F6F6`), border gray (`#E2E2E2`), and a small set of functional greens for positive states and map-related emphasis.",
      "density": "medium",
      "source": "design-md/uber/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ffffff",
        "accent": "#0a7f5a",
        "accentAlt": "#a85f00",
        "text": "#111111",
        "mutedText": "#0d0d0d",
        "border": "#e2e2e2",
        "success": "#e8f5ef",
        "warning": "#a85f00",
        "danger": "#dc2626",
        "grid": "#d0d0d0",
        "chartFill": "#60ac94"
      },
      "fonts": {
        "display": "Uber Move Display",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "10px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 8px 20px rgba(0, 0, 0, 0.08)",
        "md": "0 16px 32px rgba(0, 0, 0, 0.10)",
        "lg": "0 16px 32px rgba(0, 0, 0, 0.10)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #000000; color: #ffffff; border: none; border-radius: 10px; min-height: 48px; padding: 0 20px; font-size: 16px; font-weight: 600;",
        "card": "",
        "input": "background: #f6f6f6; color: #111111; border: 1px solid transparent; border-radius: 10px; min-height: 52px; padding: 14px 16px;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "none",
        "metricStyle": "large_mono",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Pure black-and-white with zero brand hue; typeface does all the heavy lifting"
      }
    },
    {
      "slug": "udemy",
      "name": "Udemy",
      "title": "Udemy",
      "category": "saas",
      "summary": "Course marketplace with strong category browsing, educational commerce clarity, and a dark-purple brand anchor. Udemy's public site combines white surfaces, black text, purple accents, and broad catalog navigation.",
      "density": "high",
      "source": "design-md/udemy/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f9fa",
        "accent": "#a435f0",
        "accentAlt": "#a435f0",
        "text": "#1c1d1f",
        "mutedText": "#151617",
        "border": "#d1d7dc",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c0c6ca",
        "chartFill": "#c47cf5"
      },
      "fonts": {
        "display": "Udemy Sans",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "8px",
        "md": "14px",
        "lg": "14px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#a435f0; color:#fff; border:none; border-radius:8px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #d1d7dc; border-radius:14px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "solid",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Vivid purple anchoring a broad educational-marketplace catalog with dense course-shelf browsing"
      }
    },
    {
      "slug": "venmo",
      "name": "Venmo",
      "title": "Venmo",
      "category": "finance",
      "summary": "Peer-to-peer payments with bright blue consumer-fintech energy and playful simplicity. Venmo's public site uses its iconic blue, white space, rounded consumer UI, and social payment framing.",
      "density": "medium",
      "source": "design-md/venmo/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f4faff",
        "accent": "#008cff",
        "accentAlt": "#008cff",
        "text": "#0f172a",
        "mutedText": "#0b1120",
        "border": "#d9eaf8",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#c8d7e4",
        "chartFill": "#59b4ff"
      },
      "fonts": {
        "display": "Scto Grotesk",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "22px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#008cff; color:#fff; border:none; border-radius:999px; min-height:44px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #d9eaf8; border-radius:22px;",
        "input": ""
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "airy",
        "accentUsage": "dominant",
        "specialNote": "Bright Venmo blue on pale-blue surface with pill buttons and social payment mobile-first framing"
      }
    },
    {
      "slug": "vercel",
      "name": "Vercel",
      "title": "Vercel",
      "category": "developer",
      "summary": "Developer infrastructure platform with extreme minimalism. Pure black (#171717) and white (#ffffff) foundation, Geist typeface with aggressive letter-spacing, shadow-as-border technique, gallery-like whitespace.",
      "density": "low",
      "source": "design-md/vercel/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#111111",
        "accent": "#999999",
        "accentAlt": "#f81ce5",
        "text": "#171717",
        "mutedText": "#111111",
        "border": "#eaeaea",
        "success": "#0a72ef",
        "warning": "#de1d8d",
        "danger": "#ff5b4f",
        "grid": "#d7d7d7",
        "chartFill": "#bdbdbd"
      },
      "fonts": {
        "display": "Geist",
        "body": "-apple-system",
        "mono": "Geist Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "8px",
        "lg": "12px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 0 0 1px rgba(0, 0, 0, 0.08)",
        "md": "0 0 0 2px #ffffff,\n              0 0 0 4px hsla(212, 100%, 48%, 1)",
        "lg": "0 0 0 1px rgba(0, 0, 0, 0.15)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        36,
        48
      ],
      "components": {
        "button": "background: #171717; color: #ffffff; font-size: 14px; font-weight: 500; padding: 0 12px; height: 36px; border-radius: 6px; border: none; letter-spacing: 0; transition: all 150ms ease; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);",
        "card": "background: #ffffff; border-radius: 8px; padding: 24px; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08); transition: box-shadow 200ms ease;",
        "input": "background: #ffffff; color: #171717; font-size: 14px; font-family: var(--font-sans); padding: 0 12px; height: 40px; border-radius: 6px; border: none; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08); transition: box-shadow 150ms ease; width: 100%;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "none",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "airy",
        "accentUsage": "minimal",
        "specialNote": "Shadow-as-border technique replaces visible edges; gallery-level whitespace with Geist typeface as sole design element"
      }
    },
    {
      "slug": "walmart",
      "name": "Walmart",
      "title": "Walmart",
      "category": "retail",
      "summary": "### Brand Identity Walmart is the world's largest retailer, founded in 1962 by Sam Walton with a mission to help people save money and live better. The brand represents accessibility, value, and everyday low prices for millions of customers worldwide.",
      "density": "medium",
      "source": "design-md/walmart/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f8f8",
        "accent": "#0071dc",
        "accentAlt": "#0071dc",
        "text": "#2e2f32",
        "mutedText": "#222326",
        "border": "#e6e6e6",
        "success": "#2e7d32",
        "warning": "#ffc220",
        "danger": "#b00020",
        "grid": "#d4d4d4",
        "chartFill": "#59a3e8"
      },
      "fonts": {
        "display": "Bogle",
        "body": "Helvetica Neue",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "8px",
        "lg": "24px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 4px 12px rgba(0, 0, 0, 0.1)",
        "md": "0 0 0 4px #0071DC",
        "lg": "0 1px 2px rgba(0, 0, 0, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "",
        "card": "",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "dominant",
        "specialNote": "Walmart Blue and Spark Yellow dual-accent system with rollback red for price promotions"
      }
    },
    {
      "slug": "wayfair",
      "name": "Wayfair",
      "title": "Wayfair",
      "category": "retail",
      "summary": "Home furnishings retail with broad catalog density, warm merchandising, and soft home-oriented polish. Wayfair's public site uses a white base, dark text, subtle category framing, and the Wayfair purple identity across a very broad home-goods catalog.",
      "density": "high",
      "source": "design-md/wayfair/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f8f7f5",
        "accent": "#7b189f",
        "accentAlt": "#7b189f",
        "text": "#1f2937",
        "mutedText": "#171f29",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#a969c1"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "16px",
        "md": "16px",
        "lg": "16px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 1px 2px rgba(15, 23, 42, 0.08)",
        "md": "0 10px 30px rgba(15, 23, 42, 0.12)",
        "lg": "0 20px 50px rgba(15, 23, 42, 0.16)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#7b189f; color:#fff; border:none; border-radius:999px; min-height:42px; padding:0 18px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e5e7eb; border-radius:16px;",
        "input": ""
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "dense",
        "accentUsage": "moderate",
        "specialNote": "Purple brand with sale-red urgency on warm-neutral home-goods catalog of extreme breadth"
      }
    },
    {
      "slug": "webflow",
      "name": "Webflow",
      "title": "Webflow",
      "category": "saas",
      "summary": "Visual website building with premium black-and-white structure and electric blue product energy. Webflow's current public site pairs a sharp sans-serif system with black, white, bright electric blue (`#146EF5`), and high-contrast product imagery for designers, marketers, developers, and agencies.",
      "density": "medium",
      "source": "design-md/webflow/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f7f8fa",
        "accent": "#146ef5",
        "accentAlt": "#146ef5",
        "text": "#111827",
        "mutedText": "#0d121d",
        "border": "#e5e7eb",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d3d5d8",
        "chartFill": "#66a1f8"
      },
      "fonts": {
        "display": "Inter",
        "body": "Helvetica Neue",
        "mono": "Roboto Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 30px rgba(17, 24, 39, 0.08)",
        "md": "0 8px 18px rgba(17, 24, 39, 0.06)",
        "lg": "0 18px 36px rgba(17, 24, 39, 0.10)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #146ef5; color: #ffffff; border: none; border-radius: 999px; min-height: 46px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #111827; border: 1px solid #e5e7eb; border-radius: 14px; min-height: 46px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "sharp",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Black structural frame with electric blue product accent; premium creative-tech SaaS precision"
      }
    },
    {
      "slug": "wise",
      "name": "Wise",
      "title": "Wise",
      "category": "finance",
      "summary": "Global money movement with practical clarity. Wise's current public site uses a fresh green brand palette, white and pale-mint surfaces, bold product-led typography, and straightforward app visuals to make international money movement feel fast, transparent, and modern instead of mysterious or bank-like.",
      "density": "medium",
      "source": "design-md/wise/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#eaf8e2",
        "accent": "#9fe870",
        "accentAlt": "#9fe870",
        "text": "#0f1720",
        "mutedText": "#0b1118",
        "border": "#d7e7cf",
        "success": "#2e8b57",
        "warning": "#a66b00",
        "danger": "#bf3b3b",
        "grid": "#c6d5be",
        "chartFill": "#8ccc63"
      },
      "fonts": {
        "display": "Wise Sans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 32px rgba(15, 23, 32, 0.05)",
        "md": "0 0 0 4px rgba(201, 245, 174, 0.45)",
        "lg": "0 8px 20px rgba(15, 23, 32, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #163300; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #0f1720; border: 1px solid #d7e7cf; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "fintech",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "large_mono",
        "chartFeel": "crisp_line",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Fresh lime-green on pale-mint surfaces with deep green text; anti-bank transparency tone"
      }
    },
    {
      "slug": "x",
      "name": "X (Twitter)",
      "title": "X",
      "category": "media",
      "summary": "A comprehensive design guide for X's current visual identity (2024-2026)",
      "density": "medium",
      "source": "design-md/x/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#16181c",
        "accent": "#f4212e",
        "accentAlt": "#1d9bf0",
        "text": "#0f1419",
        "mutedText": "#0b0f13",
        "border": "#eff3f4",
        "success": "#00ba7c",
        "warning": "#ffd400",
        "danger": "#f4212e",
        "grid": "#dce0e0",
        "chartFill": "#f86f77"
      },
      "fonts": {
        "display": "-apple-system",
        "body": "BlinkMacSystemFont",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "4px",
        "md": "12px",
        "lg": "16px",
        "pill": "9999px"
      },
      "shadow": {
        "sm": "0 0 0 1px #1D9BF0",
        "md": "0 0 0 1px rgba(255, 255, 255, 0.15)",
        "lg": "0 0 0 1px rgba(255, 255, 255, 0.15),\n    0 0 15px rgba(255, 255, 255, 0.1)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "",
        "card": "border: 1px solid #2F3336;",
        "input": "background-color: transparent; border: 1px solid #333639; border-radius: 4px; padding: 12px; font-size: 17px; color: #E7E9EA; width: 100%; outline: none;"
      },
      "overrides": {
        "variant": "minimal_modern",
        "darkCard": true,
        "headerWeight": "normal",
        "buttonRadius": "pill",
        "cardBorder": "none",
        "cardShadow": "none",
        "metricStyle": "inline_label",
        "chartFeel": "minimal_sparkline",
        "densityClass": "normal",
        "accentUsage": "minimal",
        "specialNote": "Pure-black dark-mode default with monochromatic palette; blue only on interactive elements"
      }
    },
    {
      "slug": "xbox",
      "name": "Xbox",
      "title": "Xbox",
      "category": "saas",
      "summary": "Microsoft Fluent Design meets gaming. Xbox Green (#107C10), deep dark backgrounds, Segoe UI typography, Game Pass branding, achievement gamerscore, and controller-centric Xbox ecosystem.",
      "density": "medium",
      "source": "design-md/xbox/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#1f1f1f",
        "accent": "#107c10",
        "accentAlt": "#107c10",
        "text": "#107c10",
        "mutedText": "#0c5d0c",
        "border": "#8a8a8a",
        "success": "#10b910",
        "warning": "#f7630c",
        "danger": "#e81123",
        "grid": "#7f7f7f",
        "chartFill": "#64aa64"
      },
      "fonts": {
        "display": "Segoe UI",
        "body": "Segoe UI Variable",
        "mono": "JetBrains Mono"
      },
      "radius": {
        "sm": "2px",
        "md": "8px",
        "lg": "12px",
        "pill": "50%"
      },
      "shadow": {
        "sm": "0 8px 24px rgba(0, 0, 0, 0.4)",
        "md": "0 0 12px rgba(0, 180, 255, 0.5)",
        "lg": "0 16px 48px rgba(0, 0, 0, 0.5)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48
      ],
      "components": {
        "button": "background: #107C10; color: #ffffff; font-size: 14px; font-weight: 600; padding: 10px 24px; min-height: 40px; border-radius: 4px; border: none; text-transform: none; transition: all 150ms ease;",
        "card": "",
        "input": "background: #2d2d2d; border: 2px solid transparent; border-radius: 4px; color: #ffffff; font-size: 14px; padding: 10px 12px 10px 40px; width: 100%; transition: all 150ms ease;"
      },
      "overrides": {
        "variant": "dark_cinema",
        "darkCard": true,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "none",
        "cardShadow": "medium",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Xbox Green on deep charcoal with Fluent acrylic blur panels and achievement gamerscore iconography"
      }
    },
    {
      "slug": "xiaomi",
      "name": "Xiaomi",
      "title": "Xiaomi",
      "category": "saas",
      "summary": "Consumer technology at global scale with bold accessibility. Xiaomi's current public site combines bright white surfaces, vivid orange brand accents, broad product-category merchandising, and ecosystem storytelling around phones, AIoT, home tech, wearables, and cars, creating a design system that feels energetic, expansive, and user-centric.",
      "density": "medium",
      "source": "design-md/xiaomi/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f6f8",
        "accent": "#ff6900",
        "accentAlt": "#ff6900",
        "text": "#222222",
        "mutedText": "#1a1a1a",
        "border": "#d9dee5",
        "success": "#148a58",
        "warning": "#be7b00",
        "danger": "#d14343",
        "grid": "#c8ccd3",
        "chartFill": "#ff9e59"
      },
      "fonts": {
        "display": "MiSans",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 30px rgba(25, 25, 25, 0.05)",
        "md": "0 0 0 4px rgba(255, 196, 154, 0.38)",
        "lg": "0 8px 18px rgba(25, 25, 25, 0.04)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #ff6900; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #222222; border: 1px solid #d9dee5; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "retail_bold",
        "darkCard": false,
        "headerWeight": "ultra",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "stat_badge",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "dominant",
        "specialNote": "Vivid orange CTA anchor on bright white with large hero product imagery and ecosystem merchandise blocks"
      }
    },
    {
      "slug": "zapier",
      "name": "Zapier",
      "title": "Zapier",
      "category": "saas",
      "summary": "Automation software with a bold orange identity, practical workflow structure, and AI workflow emphasis. Zapier's public site uses orange (`#FF4F00`), white space, dark text, and modular cards for apps, workflows, and automation tools.",
      "density": "medium",
      "source": "design-md/zapier/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#ff4f00",
        "accent": "#ff4f00",
        "accentAlt": "#ff4f00",
        "text": "#191919",
        "mutedText": "#131313",
        "border": "#e8ddd5",
        "success": "#16a34a",
        "warning": "#f59e0b",
        "danger": "#dc2626",
        "grid": "#d5cbc4",
        "chartFill": "#ff8d59"
      },
      "fonts": {
        "display": "Degular",
        "body": "Inter",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "22px",
        "md": "22px",
        "lg": "22px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 24px rgba(25,25,25,.06)",
        "md": "0 12px 24px rgba(25,25,25,.06)",
        "lg": "0 12px 24px rgba(25,25,25,.06)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background:#ff4f00; color:#fff; border:none; border-radius:999px; min-height:46px; padding:0 20px; font-weight:700;",
        "card": "background:#fff; border:1px solid #e8ddd5; border-radius:22px; box-shadow:0 12px 24px rgba(25,25,25,.06);",
        "input": ""
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "pill",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "stepped_bar",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Zapier orange on warm-white with modular connected workflow-block card patterns"
      }
    },
    {
      "slug": "zillow",
      "name": "Zillow",
      "title": "Zillow",
      "category": "saas",
      "summary": "Real-estate discovery with high-trust search flows and map-driven clarity. Zillow's public site uses a white and soft-blue foundation, dark text, large search-led hero areas, and the strong Zillow blue (`#006AFF`) to anchor rentals, homes, agents, and loans.",
      "density": "medium",
      "source": "design-md/zillow/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8ff",
        "accent": "#006aff",
        "accentAlt": "#006aff",
        "text": "#1b1f23",
        "mutedText": "#14171a",
        "border": "#dce5f5",
        "success": "#16825d",
        "warning": "#a76014",
        "danger": "#dc2626",
        "grid": "#cad3e1",
        "chartFill": "#599eff"
      },
      "fonts": {
        "display": "Zillow Sans",
        "body": "Open Sans",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "20px",
        "md": "20px",
        "lg": "20px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 12px 26px rgba(15, 74, 161, 0.06)",
        "md": "0 8px 18px rgba(15, 74, 161, 0.05)",
        "lg": "0 16px 30px rgba(15, 74, 161, 0.08)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #006aff; color: #ffffff; border: none; border-radius: 999px; min-height: 44px; padding: 0 20px; font-size: 15px; font-weight: 600;",
        "card": "",
        "input": "background: #ffffff; color: #1b1f23; border: 1px solid #dce5f5; border-radius: 999px; min-height: 48px; padding: 0 16px;"
      },
      "overrides": {
        "variant": "consumer_warm",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "soft",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Blue on soft-blue tinted surfaces; search-led real-estate discovery with high trust-signal density"
      }
    },
    {
      "slug": "zoom",
      "name": "Zoom",
      "title": "Zoom",
      "category": "saas",
      "summary": "Communication software with a bright, approachable productivity frame. Zoom's current public site combines `Happy Display`-style headlines with `Almaden Sans`-style UI text, using Zoom blue (`#0B5CFF`), white (`#FFFFFF`), deep navy (`#0B1739`), soft blue surfaces, and rounded product cards for meetings, AI, and collaboration tools.",
      "density": "medium",
      "source": "design-md/zoom/DESIGN.md",
      "colors": {
        "bg": "#ffffff",
        "surface": "#f5f8ff",
        "accent": "#0b5cff",
        "accentAlt": "#0b5cff",
        "text": "#0b1739",
        "mutedText": "#08112b",
        "border": "#d6e2ff",
        "success": "#1e8e5a",
        "warning": "#a96800",
        "danger": "#dc2626",
        "grid": "#c5d0eb",
        "chartFill": "#6095ff"
      },
      "fonts": {
        "display": "Happy Display",
        "body": "Helvetica Neue",
        "mono": "SF Mono"
      },
      "radius": {
        "sm": "14px",
        "md": "24px",
        "lg": "24px",
        "pill": "999px"
      },
      "shadow": {
        "sm": "0 14px 34px rgba(11, 23, 57, 0.06)",
        "md": "0 0 0 4px rgba(11, 92, 255, 0.14)",
        "lg": "0 8px 20px rgba(11, 23, 57, 0.05)"
      },
      "spacing": [
        4,
        8,
        12,
        16,
        24,
        32,
        48,
        64
      ],
      "components": {
        "button": "background: #0b5cff; color: #ffffff; border: none; border-radius: 999px; min-height: 48px; padding: 0 22px; font-size: 16px; font-weight: 700;",
        "card": "",
        "input": "background: #ffffff; color: #101828; border: 1px solid #d6e2ff; border-radius: 14px; min-height: 48px; padding: 12px 14px;"
      },
      "overrides": {
        "variant": "enterprise",
        "darkCard": false,
        "headerWeight": "heavy",
        "buttonRadius": "rounded",
        "cardBorder": "hairline",
        "cardShadow": "subtle",
        "metricStyle": "inline_label",
        "chartFeel": "flat_bars",
        "densityClass": "normal",
        "accentUsage": "moderate",
        "specialNote": "Zoom blue with deep navy anchors on white; AI-forward platform breadth with optimistic rounded cards"
      }
    }
  ]
};
