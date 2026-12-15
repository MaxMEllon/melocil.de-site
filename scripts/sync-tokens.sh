#!/usr/bin/env bash
# design-system の生成物 dist/css/tokens.css を app/tokens.css に取り込む。
# 値は MaxMEllon/design-system の tokens/tokens.json が正で、こちらでは手で直さない。
# 公開中の melocil.de/design-system/ から取るので、非公開リポジトリのトークンは要らない。
set -euo pipefail

cd "$(dirname "$0")/.."
src="${1:-https://melocil.de/design-system/dist/css/tokens.css}"

tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT
curl -fsSL "$src" -o "$tmp"
grep -q -- '--ds-color-core-bg' "$tmp" || { echo "tokens.css に見えない: ${src}" >&2; exit 1; }
# mktemp の作るファイルは 0600 なので、ほかのユーザー（CI など）からも読めるように直す
chmod 644 "$tmp"
mv "$tmp" app/tokens.css
echo "app/tokens.css を更新しました（${src}）"
