from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCAFFOLD_SOURCE = ROOT / "gallery" / "brand-scaffolds.json"
MANIFEST = ROOT / "gallery" / "subagent-scaffolds" / "invocation-manifest.json"


def main() -> int:
    data = json.loads(SCAFFOLD_SOURCE.read_text(encoding="utf-8"))
    slugs = sorted(data["scaffolds"].keys())
    records = []

    for slug in slugs:
        proc = subprocess.run(
            [sys.executable, str(ROOT / "tools" / "compile_one_scaffold.py"), slug],
            cwd=str(ROOT),
            capture_output=True,
            text=True,
        )
        records.append(
            {
                "slug": slug,
                "command": f"{sys.executable} tools/compile_one_scaffold.py {slug}",
                "exitCode": proc.returncode,
                "stdout": proc.stdout.strip(),
                "stderr": proc.stderr.strip(),
                "isolatedProcess": True,
            }
        )

    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(
        json.dumps(
            {
                "meta": {
                    "count": len(records),
                    "successful": sum(1 for r in records if r["exitCode"] == 0),
                    "mode": "one-process-per-brand",
                },
                "records": records,
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    print(f"Wrote {MANIFEST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
