#!/usr/bin/env python3
"""Serve O Meu Templo em 127.0.0.1 e permita PATCH em objetivos.json."""

from __future__ import annotations

import json
import os
import re
import tempfile
from datetime import date
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
HOST = "127.0.0.1"
PORT = int(os.environ.get("TEMPLO_PORT", "8080"))
OBJETIVOS_PATH = ROOT / "objetivos.json"
_ID_RE = re.compile(r"^[a-z0-9][a-z0-9\-]*$")


def _atomic_write_json(path: Path, payload: dict) -> None:
    text = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    fd, tmp_name = tempfile.mkstemp(
        prefix=f".{path.name}.",
        suffix=".tmp",
        dir=str(path.parent),
    )
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            handle.write(text)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(tmp_name, path)
    except Exception:
        try:
            os.unlink(tmp_name)
        except OSError:
            pass
        raise


def _load_objetivos() -> dict:
    raw = json.loads(OBJETIVOS_PATH.read_text(encoding="utf-8"))
    if not isinstance(raw, dict) or not isinstance(raw.get("items"), list):
        raise ValueError("objetivos.json inválido")
    return raw


def _patch_objetivo(item_id: str, body: dict) -> dict:
    if not _ID_RE.match(item_id):
        raise ValueError("id inválido")
    if not isinstance(body, dict):
        raise ValueError("body inválido")

    data = _load_objetivos()
    target = None
    for row in data["items"]:
        if isinstance(row, dict) and str(row.get("id") or "") == item_id:
            target = row
            break
    if target is None:
        raise KeyError(item_id)

    if "status" in body:
        status = str(body.get("status") or "").strip().lower()
        if status not in {"open", "done"}:
            raise ValueError("status deve ser open ou done")
        target["status"] = status
        if status == "done":
            done_at = str(body.get("done_at") or date.today().isoformat()).strip()[:10]
            target["done_at"] = done_at
        else:
            target.pop("done_at", None)

    if "have" in body:
        have = str(body.get("have") or "").strip()
        if have:
            target["have"] = have
        else:
            target.pop("have", None)
    elif "done_at" in body and str(target.get("status") or "") == "done":
        done_at = str(body.get("done_at") or "").strip()[:10]
        if len(done_at) >= 10 and done_at[4] == "-" and done_at[7] == "-":
            target["done_at"] = done_at

    data["updated"] = date.today().isoformat()
    _atomic_write_json(OBJETIVOS_PATH, data)
    return target


class TemploHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        sys_stderr = __import__("sys").stderr
        print(f"[templo] {self.address_string()} {fmt % args}", file=sys_stderr)

    def _json(self, code: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length") or "0")
        if length <= 0 or length > 32_768:
            raise ValueError("body vazio ou grande demais")
        raw = self.rfile.read(length)
        data = json.loads(raw.decode("utf-8"))
        if not isinstance(data, dict):
            raise ValueError("JSON deve ser objeto")
        return data

    def do_GET(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path == "/api/health":
            self._json(200, {"ok": True, "writable": True})
            return
        super().do_GET()

    def do_OPTIONS(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path.startswith("/api/"):
            self.send_response(204)
            self.send_header("Access-Control-Allow-Origin", "http://127.0.0.1:8080")
            self.send_header("Access-Control-Allow-Methods", "GET, PATCH, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.end_headers()
            return
        self.send_error(404)

    def do_PATCH(self) -> None:  # noqa: N802
        path = unquote(urlparse(self.path).path)
        match = re.fullmatch(r"/api/objetivos/([a-z0-9][a-z0-9\-]*)", path)
        if not match:
            self._json(404, {"ok": False, "message": "Rota não encontrada."})
            return
        item_id = match.group(1)
        try:
            body = self._read_json()
            item = _patch_objetivo(item_id, body)
        except KeyError:
            self._json(404, {"ok": False, "message": "Objetivo não encontrado."})
            return
        except (ValueError, json.JSONDecodeError, OSError) as exc:
            self._json(400, {"ok": False, "message": str(exc)})
            return
        self._json(200, {"ok": True, "item": item})


def main() -> None:
    if not OBJETIVOS_PATH.is_file():
        raise SystemExit(f"Falta {OBJETIVOS_PATH}")
    server = ThreadingHTTPServer((HOST, PORT), TemploHandler)
    print(f"Limorges http://{HOST}:{PORT}/ · Templo http://{HOST}:{PORT}/templo.html (writable)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrado.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
