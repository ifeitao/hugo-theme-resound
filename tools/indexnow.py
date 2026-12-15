#!/usr/bin/env python3
"""Submit site URLs to IndexNow (Bing, Yandex, Seznam, Naver, etc.).

Usage:
  python3 tools/indexnow.py [public_dir] --base-url https://example.com/ \
      --key <key> [--key-file static/<key>.txt] [--dry-run] [--limit 500]

If public_dir is omitted, sitemaps are fetched from --base-url (useful in a
deploy job after the site is live). IndexNow expects the key file at
https://host/<key>.txt containing the key.
"""
from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ENDPOINT = "https://api.indexnow.org/indexnow"


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "resound-indexnow/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def collect_sitemap_xml(blobs: list[bytes]) -> list[str]:
    urls: list[str] = []
    seen: set[str] = set()
    for blob in blobs:
        try:
            root = ET.fromstring(blob)
        except ET.ParseError:
            continue
        tag = root.tag.split("}")[-1]
        if tag == "urlset":
            for loc in root.iter():
                if loc.tag.split("}")[-1] == "loc" and loc.text:
                    u = loc.text.strip()
                    if u not in seen:
                        seen.add(u)
                        urls.append(u)
        elif tag == "sitemapindex":
            child_urls = [loc.text.strip() for loc in root.iter() if loc.tag.split("}")[-1] == "loc" and loc.text]
            for cu in child_urls:
                if cu in seen:
                    continue
                seen.add(cu)
                try:
                    urls.extend(collect_sitemap_xml([fetch(cu)]))
                except Exception as exc:  # pragma: no cover - network diagnostics
                    print(f"warn: failed to fetch child sitemap {cu}: {exc}", file=sys.stderr)
    return urls


def collect_urls_remote(base_url: str) -> list[str]:
    sitemap_url = urljoin(base_url.rstrip("/") + "/", "sitemap.xml")
    return collect_sitemap_xml([fetch(sitemap_url)])


def collect_urls_local(public_dir: Path, base_url: str) -> list[str]:
    host = urlsplit(base_url).netloc
    candidates = sorted(public_dir.rglob("sitemap*.xml"))
    if not candidates:
        candidates = sorted(public_dir.rglob("sitemap.xml"))
    urls: list[str] = []
    seen: set[str] = set()
    for path in candidates:
        try:
            root = ET.parse(path).getroot()
        except ET.ParseError:
            continue
        if root.tag.split("}")[-1] != "urlset":
            continue
        for loc in root.iter():
            if loc.tag.split("}")[-1] == "loc" and loc.text:
                u = loc.text.strip()
                if host and urlsplit(u).netloc and urlsplit(u).netloc != host:
                    continue
                if u not in seen:
                    seen.add(u)
                    urls.append(u)
    return urls


def main() -> int:
    parser = argparse.ArgumentParser(description="Submit URLs to IndexNow")
    parser.add_argument("public_dir", nargs="?", help="Built site directory (optional)")
    parser.add_argument("--base-url", required=True, help="Site base URL")
    parser.add_argument("--key", required=True, help="IndexNow key")
    parser.add_argument("--key-file", help="Local key file to verify before submitting")
    parser.add_argument("--host", help="Host sent to IndexNow (defaults to base URL host)")
    parser.add_argument("--limit", type=int, default=500, help="URLs per request (max 10000)")
    parser.add_argument("--dry-run", action="store_true", help="Print payloads without sending")
    args = parser.parse_args()

    key = args.key.strip()
    if not (8 <= len(key) <= 128) or not all(c.isalnum() or c == "-" for c in key):
        print("error: IndexNow key must be 8-128 letters, digits or hyphens", file=sys.stderr)
        return 2

    if args.key_file:
        kp = Path(args.key_file)
        if not kp.exists():
            print(f"error: key file not found: {kp}", file=sys.stderr)
            return 2
        if kp.read_text(encoding="utf-8").strip() != key:
            print(f"error: key file {kp} content does not match key", file=sys.stderr)
            return 2
        if kp.name != f"{key}.txt":
            print(f"error: key file must be named {key}.txt at the site root", file=sys.stderr)
            return 2

    base_url = args.base_url.rstrip("/") + "/"
    host = args.host or urlsplit(base_url).netloc

    if args.public_dir:
        urls = collect_urls_local(Path(args.public_dir), base_url)
    else:
        urls = collect_urls_remote(base_url)

    # de-duplicate while preserving order
    seen: set[str] = set()
    urls = [u for u in urls if not (u in seen or seen.add(u))]
    if not urls:
        print("error: no URLs found to submit", file=sys.stderr)
        return 1

    chunk_size = max(1, min(args.limit, 10000))
    key_location = urljoin(base_url, f"{key}.txt")
    submitted = 0
    for start in range(0, len(urls), chunk_size):
        chunk = urls[start:start + chunk_size]
        payload = {
            "host": host,
            "key": key,
            "keyLocation": key_location,
            "urlList": chunk,
        }
        if args.dry_run:
            print(json.dumps(payload, ensure_ascii=False))
            submitted += len(chunk)
            continue
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        req = urllib.request.Request(
            ENDPOINT,
            data=data,
            method="POST",
            headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": "resound-indexnow/1.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                status = resp.status
                body = resp.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as exc:
            status = exc.code
            body = exc.read().decode("utf-8", "replace")
        print(f"IndexNow {len(chunk)} URLs -> HTTP {status} {body[:200]}")
        if status not in (200, 202):
            return 1
        submitted += len(chunk)
    print(f"Submitted {submitted} URL(s) from {len(urls)} found.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
