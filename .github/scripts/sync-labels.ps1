# Sync GitHub labels from .github/labels.yml (requires: gh auth login)
# Usage: .\.github\scripts\sync-labels.ps1

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$labelsFile = Join-Path $repoRoot ".github\labels.yml"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Error "GitHub CLI (gh) is required. Install from https://cli.github.com/ and run 'gh auth login'."
}

$labels = @(
    @{ name = "P0"; color = "B60205"; description = "Crash, must fix" },
    @{ name = "P1"; color = "D93F0B"; description = "Sometimes crash / glitch" },
    @{ name = "P2"; color = "FBCA04"; description = "Reproducible, should fix" },
    @{ name = "P3"; color = "FEF2C0"; description = "Should fix, shippable / patch later" },
    @{ name = "P4"; color = "C5DEF5"; description = "Annoying, shippable" },
    @{ name = "P5"; color = "D4C5F9"; description = "Future idea / suggestion" },
    @{ name = "New"; color = "0E8A16"; description = "Newly reported, not yet assigned" },
    @{ name = "Open"; color = "1D76DB"; description = "Acknowledged and assigned; fix not started yet" },
    @{ name = "In Progress"; color = "FBCA04"; description = "Assigned owner is actively working on a fix" },
    @{ name = "Won't-Fix"; color = "666666"; description = "Closed without fixing (document reason in issue body)" },
    @{ name = "bug"; color = "D73A4A"; description = "Something is not working as expected" }
)

Write-Host "Syncing labels to GitHub repo (source: $labelsFile)..."

foreach ($label in $labels) {
    gh label create $label.name `
        --color $label.color `
        --description $label.description `
        --force
    Write-Host "  $($label.name)"
}

Write-Host "Done."
