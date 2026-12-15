#!/usr/bin/env python3
"""Check external HTTP(S) links in a built Hugo site (scheduled monitoring).

Usage:
  python3 tools/check_external_links.py public [--timeout 10] [--concurrency 6] [--exclude domain]
"""
from __future__ import annotations

import argparse
import concurrent.futures
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit

LINK_RE = re.compile(r'(?:href|src)\s*=\s*(?:"([^"]+)"|\'([^\']+)\'|([^\s"\'=<>`]+))', re.I)


def collect_links(root: Path, excludes: list[str]) -> list[str]:
    urls: set[str] = set()
    for path in root.rglob("*.html"):
        try:
            text = path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        for m in LINK_RE.finditer(text):
            url = (m.group(1) or m.group(2) or m.group(3) or "").strip()
            if not url.startswith(("http://", "https://")):
                continue
            host = urlsplit(url).hostname or ""
            if host in ("127.0.0.1", "localhost") or any(host == e or host.endswith("." + e) for e in excludes):
                continue
            # strip fragment for checking
            urls.add(url.split("#", 1)[0])
    return sorted(urls)


def check(url: str, timeout: int) -> tuple[str, int | None, str]:
    headers = {"User-Agent": "Mozilla/5.0 (compatible; ResoundLinkChecker/1.0)"}
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return url, resp.status, ""
        except urllib.error.HTTPError as exc:
            if method == "HEAD" and exc.code in (400, 403, 405, 501):
                continue
            return url, exc.code, str(exc)
        except Exception as exc:
            if method == "HEAD":
                continue
            return url, None, str(exc)
    return url, None, "request failed"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("public", help="built public directory")
    ap.add_argument("--timeout", type=int, default=10)
    ap.add_argument("--concurrency", type=int, default=6)
    ap.add_argument("--exclude", action="append", default=["example.com", "via.placeholder.com"])
    ap.add_argument("--allow-status", action="append", type=int, default=[403, 429], help="HTTP codes treated as warnings")
    args = ap.parse_args()

    root = Path(args.public)
    if not root.is_dir():
        print(f"error: {root} is not a directory", file=sys.stderr)
        return 2
    urls = collect_links(root, [e.lower() for e in args.exclude])
    print(f"check_external_links: checking {len(urls)} external URL(s)")
    failures: list[str] = []
    warnings: list[str] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.concurrency) as pool:
        futures = [pool.submit(check, u, args.timeout) for u in urls]
        for fut in concurrent.futures.as_completed(futures):
            url, status, err = fut.result()
            if status and 200 <= status < 400:
                continue
            if status in args.allow_status:
                warnings.append(f"{status} {url}")
                continue
            failures.append(f"{status or 'ERR'} {url} {err}".strip())
    for warning in sorted(warnings):
        print(f"  WARN {warning}")
    for failure in sorted(failures):
        print(f"  FAIL {failure}", file=sys.stderr)
    if failures:
        print(f"check_external_links: FAILED with {len(failures)} issue(s)", file=sys.stderr)
        return 1
    print(f"check_external_links: OK ({len(urls) - len(warnings)} ok, {len(warnings)} allowed warning(s))")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
