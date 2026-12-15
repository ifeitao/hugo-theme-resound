#!/usr/bin/env python3
"""Validate a built Hugo site.

Checks:
  * internal links and embedded resources resolve to files in the build
  * taxonomy term pages (/tags/<term>/, /categories/<term>/) are not empty
  * every JSON file (search indexes, etc.) parses
  * hreflang alternates are not duplicated on a page
  * duplicate element IDs and <img> tags missing alt text

Usage: python3 tools/check_site.py public --base-url https://example.org/
"""

from __future__ import annotations

import argparse
import json
import os
import posixpath
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit

SKIP_SCHEMES = {"mailto", "tel", "javascript", "data", "ftp", "sms"}
VOID_TAGS = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.links: list[tuple[str, str, str]] = []
        self.hreflangs: list[str] = []
        self.ids: list[tuple[str, str]] = []
        self.missing_alt = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.append((tag, attrs["id"]))
        if tag == "img" and "alt" not in attrs:
            self.missing_alt += 1
        for attr in ("href", "src"):
            value = attrs.get(attr)
            if value:
                self.links.append((tag, attr, value))
        if tag in ("img", "source") and attrs.get("srcset"):
            for candidate in attrs["srcset"].split(","):
                url = candidate.strip().split(" ")[0].strip()
                if url:
                    self.links.append((tag, "srcset", url))
        if tag == "link" and "alternate" in (attrs.get("rel") or "").lower().split():
            lang = attrs.get("hreflang")
            if lang:
                self.hreflangs.append(lang.lower())

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)


def map_to_file(public: str, path: str) -> str | None:
    """Map a site URL path to a file in public, or None if outside the root."""
    norm = posixpath.normpath("/" + unquote(path))
    rel = norm.lstrip("/")
    candidates = []
    if path.endswith("/") or rel == "":
        candidates.append(posixpath.join(rel, "index.html"))
    else:
        candidates.append(rel)
        candidates.append(posixpath.join(rel, "index.html"))
        if not rel.endswith(".html"):
            candidates.append(rel + ".html")
    for candidate in candidates:
        if candidate.startswith(".."):
            continue
        full = os.path.join(public, candidate)
        if os.path.isfile(full):
            return full
    return None


def is_external(parts, base_host: str | None) -> bool:
    scheme = (parts.scheme or "").lower()
    if scheme in SKIP_SCHEMES:
        return True
    if parts.netloc:
        if base_host and parts.netloc.lower() == base_host.lower():
            return False
        return True
    return False


def page_url_path(rel: str) -> str:
    if rel.endswith("index.html"):
        return "/" + rel[: -len("index.html")]
    return "/" + rel


def check_links(public: str, html_files: list[str], base_url: str) -> tuple[list[str], int]:
    errors: list[str] = []
    parsed_base = urlsplit(base_url)
    base_host = parsed_base.hostname
    base_path = unquote(parsed_base.path).rstrip("/")
    checked = 0

    for rel in html_files:
        full = os.path.join(public, rel)
        with open(full, encoding="utf-8", errors="replace") as fh:
            html = fh.read()
        parser = PageParser()
        try:
            parser.feed(html)
        except Exception as exc:  # html.parser is tolerant; keep going on odd docs
            errors.append(f"{rel}: failed to parse HTML: {exc}")
            continue

        seen_langs = set()
        for lang in parser.hreflangs:
            if lang in seen_langs:
                errors.append(f"{rel}: duplicate hreflang={lang}")
            seen_langs.add(lang)

        seen_ids: set[str] = set()
        for tag, element_id in parser.ids:
            if element_id in seen_ids:
                errors.append(f"{rel}: duplicate id={element_id!r} on <{tag}>")
            seen_ids.add(element_id)
        if parser.missing_alt:
            errors.append(f"{rel}: {parser.missing_alt} <img> tag(s) missing alt attribute")

        current = page_url_path(rel)
        for tag, attr, raw in parser.links:
            value = raw.strip()
            if not value or value.startswith("#"):
                continue
            parts = urlsplit(value)
            if (parts.scheme or "").lower() in SKIP_SCHEMES:
                continue
            if is_external(parts, base_host):
                continue
            if parts.scheme and parts.scheme.lower() not in ("http", "https"):
                continue

            target_path = parts.path
            if not target_path:
                continue  # query-string only link to the current page

            if parts.netloc:  # absolute URL on the same host
                path = unquote(target_path)
                if base_path and (path == base_path or path.startswith(base_path + "/")):
                    path = path[len(base_path):] or "/"
            elif target_path.startswith("/"):
                path = unquote(target_path)
                if base_path and (path == base_path or path.startswith(base_path + "/")):
                    path = path[len(base_path):] or "/"
            else:
                resolved = urlsplit(urljoin("https://local" + current, value))
                path = unquote(resolved.path)

            checked += 1
            if map_to_file(public, path) is None:
                errors.append(f"{rel}: broken internal {tag}[{attr}] -> {value}")
    return errors, checked


def check_term_pages(public: str, html_files: list[str]) -> list[str]:
    errors: list[str] = []
    for rel in html_files:
        parts = rel.split("/")
        if len(parts) < 3 or parts[-1] != "index.html":
            continue
        if parts[-3] not in ("tags", "categories"):
            continue
        full = os.path.join(public, rel)
        with open(full, encoding="utf-8", errors="replace") as fh:
            html = fh.read()
        match = re.search(r"<article\b[^>]*>(.*?)</article>", html, re.S | re.I)
        if not match or not re.search(r"<a\b[^>]*href=", match.group(1), re.I):
            errors.append(f"{rel}: taxonomy term page has no article links")
    return errors


def check_json(public: str) -> tuple[list[str], int]:
    errors: list[str] = []
    count = 0
    for root, _dirs, files in os.walk(public):
        for name in files:
            if not name.endswith(".json"):
                continue
            full = os.path.join(root, name)
            rel = os.path.relpath(full, public)
            count += 1
            try:
                with open(full, encoding="utf-8") as fh:
                    json.load(fh)
            except Exception as exc:
                errors.append(f"{rel}: invalid JSON: {exc}")
    return errors, count


def check_jsonld(public: str, html_files: list[str]) -> tuple[list[str], int]:
    errors: list[str] = []
    count = 0
    pattern = re.compile(r'<script[^>]*type=(?:"application/ld\+json"|application/ld\+json)[^>]*>(.*?)</script>', re.S | re.I)
    for rel in html_files:
        full = os.path.join(public, rel)
        with open(full, encoding="utf-8", errors="replace") as fh:
            html = fh.read()
        for match in pattern.finditer(html):
            count += 1
            try:
                json.loads(match.group(1))
            except Exception as exc:
                errors.append(f"{rel}: invalid JSON-LD: {exc}")
    return errors, count


def check_xml(public: str) -> tuple[list[str], int]:
    errors: list[str] = []
    count = 0
    for root, _dirs, files in os.walk(public):
        for name in files:
            if not name.endswith(".xml"):
                continue
            full = os.path.join(root, name)
            rel = os.path.relpath(full, public)
            count += 1
            try:
                ET.parse(full)
            except Exception as exc:
                errors.append(f"{rel}: invalid XML: {exc}")
    return errors, count


def main() -> int:
    argp = argparse.ArgumentParser(description=__doc__)
    argp.add_argument("public", help="path to the built public/ directory")
    argp.add_argument("--base-url", default="https://example.org/",
                      help="baseURL the site was built with")
    args = argp.parse_args()

    public = os.path.abspath(args.public)
    if not os.path.isdir(public):
        print(f"check_site: {public} is not a directory", file=sys.stderr)
        return 2

    html_files = []
    for root, _dirs, files in os.walk(public):
        for name in files:
            if name.endswith(".html"):
                html_files.append(os.path.relpath(os.path.join(root, name), public).replace(os.sep, "/"))
    html_files.sort()

    link_errors, link_count = check_links(public, html_files, args.base_url)
    term_errors = check_term_pages(public, html_files)
    json_errors, json_count = check_json(public)
    jsonld_errors, jsonld_count = check_jsonld(public, html_files)
    xml_errors, xml_count = check_xml(public)
    errors = link_errors + term_errors + json_errors + jsonld_errors + xml_errors

    print(f"check_site: {len(html_files)} HTML pages, {link_count} internal links, "
          f"{json_count} JSON files, {jsonld_count} JSON-LD blocks, {xml_count} XML files")
    if errors:
        for err in errors[:60]:
            print(f"  ERROR {err}", file=sys.stderr)
        if len(errors) > 60:
            print(f"  ... and {len(errors) - 60} more", file=sys.stderr)
        print(f"check_site: FAILED with {len(errors)} error(s)", file=sys.stderr)
        return 1
    print("check_site: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
