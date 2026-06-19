# Bug Tracking (CPS-31)

All bugs must be filed as [GitHub Issues](https://docs.github.com/en/issues) using the **Bug Report** template so the TA finds no undocumented bugs.

## Filing a bug

1. Go to **Issues → New issue → Bug Report**.
2. Fill in every required field. **Date created** is set automatically by GitHub.
3. Confirm labels after submit:
   - `bug` and `New` are applied by the template.
   - Add the matching **severity** label (`P0`–`P5`) from your dropdown selection.

## Severity labels

| Label | Meaning |
|-------|---------|
| `P0` | Crash, must fix |
| `P1` | Sometimes crash / glitch |
| `P2` | Reproducible, should fix |
| `P3` | Should fix, shippable / patch later |
| `P4` | Annoying, shippable |
| `P5` | Future idea / suggestion |

## State labels

| Label | When to use |
|-------|-------------|
| `New` | Just reported; no owner yet |
| `Open` | Acknowledged and assigned; fix not started yet |
| `In Progress` | Owner is actively working on a fix |
| *(close issue)* | Fixed — remove state labels (`New` / `Open` / `In Progress`); keep severity label |
| `Won't-Fix` | Not fixing — close the issue and document the reason in the issue body |

Typical flow: `New` → `Open` → `In Progress` → close (fixed) or `Won't-Fix` (closed without fix).

## One-time repo setup

After cloning, sync labels to GitHub (requires [GitHub CLI](https://cli.github.com/) auth):

```powershell
# Windows
.\.github\scripts\sync-labels.ps1
```

```bash
# macOS / Linux
./.github/scripts/sync-labels.sh
```

Label definitions live in [`.github/labels.yml`](labels.yml).
