#!/usr/bin/env bash
# Pulls the owner's public GitHub events (no private data: the public events API only returns public
# repositories) and writes the per-repository summary the site reads. Needs `gh` and a token with no
# extra scopes. Run locally to test: bash scripts/refresh-data.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OWNER="${GITHUB_REPOSITORY_OWNER:-jacksangster03}"
gh api "users/${OWNER}/events/public?per_page=100" \
  --jq '[.[] | {type, repo: .repo.name, created_at}] | group_by(.repo) | map({repo: .[0].repo, n: length, last: (map(.created_at) | max)}) | sort_by(.last) | reverse' \
  > site/src/data/github-events.json
echo "wrote site/src/data/github-events.json ($(python3 -c "import json;print(len(json.load(open('site/src/data/github-events.json'))))") repositories)"
