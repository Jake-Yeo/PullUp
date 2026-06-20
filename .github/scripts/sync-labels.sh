#!/usr/bin/env bash
# Sync GitHub labels from .github/labels.yml (requires: gh auth login)
# Usage: ./.github/scripts/sync-labels.sh

set -euo pipefail

if ! command -v gh >/dev/null 2>&1; then
  echo "GitHub CLI (gh) is required. Install from https://cli.github.com/ and run 'gh auth login'." >&2
  exit 1
fi

declare -a labels=(
  "P0|B60205|Crash, must fix"
  "P1|D93F0B|Sometimes crash / glitch"
  "P2|FBCA04|Reproducible, should fix"
  "P3|FEF2C0|Should fix, shippable / patch later"
  "P4|C5DEF5|Annoying, shippable"
  "P5|D4C5F9|Future idea / suggestion"
  "New|0E8A16|Newly reported, not yet assigned"
  "Open|1D76DB|Acknowledged and assigned; fix not started yet"
  "In Progress|FBCA04|Assigned owner is actively working on a fix"
  "Won't-Fix|666666|Closed without fixing (document reason in issue body)"
  "bug|D73A4A|Something is not working as expected"
)

echo "Syncing labels to GitHub repo..."

for entry in "${labels[@]}"; do
  IFS='|' read -r name color description <<< "$entry"
  gh label create "$name" --color "$color" --description "$description" --force
  echo "  $name"
done

echo "Done."
