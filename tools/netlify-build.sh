#!/usr/bin/env bash
set -euo pipefail

base_url="${1:-http://localhost:1313}"
shift || true

if ! command -v sass >/dev/null 2>&1; then
  sass_version="1.109.0"
  tmp_dir="${TMPDIR:-/tmp}"
  curl -sSL "https://github.com/sass/dart-sass/releases/download/${sass_version}/dart-sass-${sass_version}-linux-x64.tar.gz" | tar -xz -C "$tmp_dir"
  export PATH="${tmp_dir}/dart-sass:$PATH"
fi

cd "$(dirname "$0")/../exampleSite"
hugo --gc --minify -b "$base_url" "$@"
