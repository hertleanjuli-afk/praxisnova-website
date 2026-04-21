#!/usr/bin/env bash
set -e
# Forbidden-Phrases per PLATFORM-STANDARDS-2026-04-20.md Section 1.1.
# Grep flags: -r (recursive), -i (case-insensitive), -E (extended regex).
# Exclude meta-docs that reference phrases for description, not usage:
#   ./Agent build/   - session docs, handovers, platform standards, prompts
#   ./.claude/skills/ - claude-code skill references (sales-enablement training material)
#   ./scripts/       - self-reference (this script defines the forbidden list)
#   ./CHANGELOG.md   - historical record
#   ./docs/          - internal documentation referencing legal topics
#   ./.next/         - website-specific: build output (mirrors source)
FORBIDDEN=(
  # Foerder-Claims (no go-digital/uWM/AZAV authorization yet)
  "Bildungsgutschein"
  "bis [0-9]+% foerderbar"
  "bis [0-9]+% förderbar"
  "bis zu [0-9]+% foerderbar"
  "bis zu [0-9]+% förderbar"
  "bis [0-9]+ [Pp]rozent foerderbar"
  "bis [0-9]+ [Pp]rozent förderbar"
  "foerderbar bis"
  "förderbar bis"
  "garantierte Foerderung"

  # Guarantee/Result-Claims (UWG risk)
  "garantierter ROI"
  "garantierte Ergebnisse"
  "100% sicher"
  "Testsieger"

  # Pilot references (no pilot phase anymore, new company)
  "Pilot-Kunden"
  "Pilot-Programm"
  "Pilotkunde"
  "Pilotprojekt"

  # Privacy/Compliance-Claims without audit
  "DSGVO-konform"
  "DSGVO-ready"
  "GDPR-ready"
  "Privacy-first"
  "Datenschutz-freundlich"

  # Certification-Claims without certificate
  "ISO 27001"
  "SOC 2"
)
RC=0
for phrase in "${FORBIDDEN[@]}"; do
  hits=$(grep -riE --include="*.md" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.json" --include="*.html" "$phrase" . 2>/dev/null \
    | grep -v "node_modules" \
    | grep -v "^\./\.git/" \
    | grep -v "^\./\.next/" \
    | grep -v "^\./\.claude/skills/" \
    | grep -v "^\./Agent build/" \
    | grep -v "^\./scripts/" \
    | grep -v "^\./CHANGELOG\.md" \
    | grep -v "^\./docs/" \
    || true)
  if [ -n "$hits" ]; then
    echo "BLOCK: Forbidden phrase found: $phrase"
    echo "$hits"
    RC=1
  fi
done
if [ $RC -eq 0 ]; then echo "legal-scan.sh OK"; fi
exit $RC
