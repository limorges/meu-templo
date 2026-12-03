#!/usr/bin/env python3
"""Reordena ranks dos objetivos ``open`` sob pedido explícito.

Uso:
  python3 scripts/reorder_objetivos.py cafe-colombiano lava-loucas-samsung ...
  python3 scripts/reorder_objetivos.py --prices cafe-colombiano=200 whisky-escoces=2800

Itens ``done`` preservam o rank. Só ``open`` são renumerados 1..N na ordem
pedida (ids omitidos ficam depois, na ordem de rank atual). Não roda sozinho.
"""

from __future__ import annotations

import argparse
import json
import sys
import tempfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PATH = ROOT / "objetivos.json"


def _atomic_write(path: Path, payload: dict) -> None:
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    fd, tmp_name = tempfile.mkstemp(
        prefix=f".{path.name}.",
        suffix=".tmp",
        dir=str(path.parent),
    )
    try:
        with open(fd, "w", encoding="utf-8") as handle:
            handle.write(text)
            handle.flush()
        Path(tmp_name).replace(path)
    except Exception:
        try:
            Path(tmp_name).unlink(missing_ok=True)
        except OSError:
            pass
        raise


def _parse_prices(raw: list[str]) -> dict[str, float]:
    out: dict[str, float] = {}
    for entry in raw:
        if "=" not in entry:
            raise SystemExit(f"Preço inválido (use id=valor): {entry}")
        item_id, value = entry.split("=", 1)
        item_id = item_id.strip()
        try:
            price = float(value.strip().replace(",", "."))
        except ValueError as exc:
            raise SystemExit(f"Preço inválido: {entry}") from exc
        if not item_id or price < 0:
            raise SystemExit(f"Preço inválido: {entry}")
        out[item_id] = price
    return out


def reorder(
    path: Path,
    open_order: list[str],
    prices: dict[str, float] | None = None,
) -> dict:
    data = json.loads(path.read_text(encoding="utf-8"))
    items = data.get("items")
    if not isinstance(items, list):
        raise SystemExit("objetivos.json sem items")

    by_id = {}
    for row in items:
        if isinstance(row, dict) and row.get("id"):
            by_id[str(row["id"])] = row

    missing = [item_id for item_id in open_order if item_id not in by_id]
    if missing:
        raise SystemExit(f"ids desconhecidos: {', '.join(missing)}")

    open_items = [
        row
        for row in items
        if isinstance(row, dict)
        and str(row.get("status") or "open").lower() == "open"
    ]
    open_items.sort(key=lambda row: (int(row.get("rank") or 0), str(row.get("id"))))

    ordered_ids: list[str] = []
    seen: set[str] = set()
    for item_id in open_order:
        if item_id not in seen:
            ordered_ids.append(item_id)
            seen.add(item_id)
    for row in open_items:
        item_id = str(row["id"])
        if item_id not in seen:
            ordered_ids.append(item_id)
            seen.add(item_id)

    for index, item_id in enumerate(ordered_ids, start=1):
        by_id[item_id]["rank"] = index

    if prices:
        for item_id, price in prices.items():
            if item_id not in by_id:
                raise SystemExit(f"id desconhecido no --prices: {item_id}")
            by_id[item_id]["price_brl"] = float(price)

    data["updated"] = date.today().isoformat()
    _atomic_write(path, data)
    return data


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "ids",
        nargs="*",
        help="Ordem desejada dos objetivos open (ids)",
    )
    parser.add_argument(
        "--prices",
        nargs="*",
        default=[],
        help="Ajustes id=preço_brl (opcional)",
    )
    parser.add_argument(
        "--path",
        type=Path,
        default=DEFAULT_PATH,
        help=f"Caminho do JSON (default {DEFAULT_PATH})",
    )
    args = parser.parse_args(argv)
    if not args.ids and not args.prices:
        parser.error("informe ids para reordenar e/ou --prices")
    prices = _parse_prices(args.prices) if args.prices else {}
    data = reorder(args.path, list(args.ids), prices=prices or None)
    open_sorted = sorted(
        (
            row
            for row in data["items"]
            if str(row.get("status") or "open").lower() == "open"
        ),
        key=lambda row: int(row.get("rank") or 0),
    )
    print("open ranks:")
    for row in open_sorted:
        print(f"  {row['rank']:>2}  {row['id']}  ~R$ {row.get('price_brl')}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
