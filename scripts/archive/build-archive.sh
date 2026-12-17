#!/usr/bin/env bash
# Builds the frozen docs archive for iofog.org (W1.1; decision
# 2026-12-17-iofog-org-site in Datasance/company-knowledge).
#
# Builds the Gatsby site from a fixed ref (default: tag pre-docusaurus) with
# only the kept versions (3.7 and 3), no analytics and no service worker, then
# keeps only the archived doc pages and what they load. Versions 1.0.0 to 2
# are dropped; the live site redirects their paths.
#
# Usage: scripts/archive/build-archive.sh <output-dir> [ref]
# The output is what the orphan `archive` branch holds. Deploys copy it into
# the live build without overwriting live files.
set -euo pipefail

OUT="$(realpath -m "${1:?usage: build-archive.sh <output-dir> [ref]}")"
REF="${2:-pre-docusaurus}"
KEEP_VERSIONS=(3.7 3)
REPO="$(git rev-parse --show-toplevel)"
HERE="$REPO/scripts/archive"
SRC="$(mktemp -d)"
trap 'git -C "$REPO" worktree remove --force "$SRC" >/dev/null 2>&1 || true' EXIT

git -C "$REPO" worktree add --detach "$SRC" "$REF"
cd "$SRC"

# Drop the versions we do not keep, and the staging copy.
for dir in content/docs/*/; do
  v="$(basename "$dir")"
  keep=no
  for k in "${KEEP_VERSIONS[@]}"; do [ "$v" = "$k" ] && keep=yes; done
  [ "$keep" = yes ] || rm -rf "$dir"
done

# No analytics and no service worker in the archive.
node "$HERE/strip-plugins.js" gatsby-config.js

npm ci --no-audit --no-fund
npx gatsby build

cd public
keep_root=(docs page-data _gatsby static fonts images logos styles swagger quick-start
  chunk-map.json webpack.stats.json)
for entry in * .[!.]*; do
  [ -e "$entry" ] || continue
  keep=no
  for k in "${keep_root[@]}"; do [ "$entry" = "$k" ] && keep=yes; done
  # Hashed runtime bundles and the hashed asset folders Gatsby writes.
  [[ "$entry" == *.js ]] && keep=yes
  [[ "$entry" =~ ^[0-9a-f]{32}$ ]] && keep=yes
  [ "$keep" = yes ] || rm -rf "$entry"
done
find . \( -name '*.map' -o -name '*.LICENSE.txt' \) -delete
rm -f sw.js workbox-*.js idb-keyval-*.js

# Only the kept doc versions, in pages and in page data.
for base in docs page-data/docs; do
  for dir in "$base"/*; do
    v="$(basename "$dir")"
    keep=no
    for k in "${KEEP_VERSIONS[@]}"; do [ "$v" = "$k" ] && keep=yes; done
    [ "$keep" = yes ] || rm -rf "$dir"
  done
done
find page-data -mindepth 1 -maxdepth 1 ! -name docs ! -name sq ! -name app-data.json -exec rm -rf {} +

# No third-party fonts; archived pages are not for search engines.
find docs -name '*.html' -exec sed -i \
  -e 's#<link[^>]*fonts\.googleapis\.com[^>]*>##g' \
  -e 's#<head>#<head><meta name="robots" content="noindex"/>#' {} +

rm -rf "$OUT"
mkdir -p "$(dirname "$OUT")"
cp -a . "$OUT"
cat > "$OUT/README.md" <<'MD'
# Frozen docs archive

Static build of the iofog.org docs versions 3.7 and 3, made from tag
`pre-docusaurus` by `scripts/archive/build-archive.sh` on `develop`.
Do not edit by hand: rebuild. Deploys copy these files into the live build
without overwriting live files. Paths stay `/docs/3.7/...` and `/docs/3/...`.
MD
echo "Archive written to $OUT ($(du -sh "$OUT" | cut -f1))"
