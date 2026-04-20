#!/usr/bin/env bash
set -e
# Exclude meta-docs and build output:
#   ./Agent build/  - session docs, handovers, prompts
#   ./scripts/      - self-reference
#   ./CHANGELOG.md  - historical record
#   ./docs/         - internal documentation
#   ./.next/        - website-specific: build output
PATTERNS=(
  "sk-[a-zA-Z0-9]{20,}"
  "Bearer [a-zA-Z0-9._-]{30,}"
  "ghp_[a-zA-Z0-9]{30,}"
  "NEXT_PUBLIC_[A-Z_]+_SECRET"
)
RC=0
for p in "${PATTERNS[@]}"; do
  hits=$(grep -riE --include="*.md" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.json" --include="*.env*" "$p" . 2>/dev/null \
    | grep -v "node_modules" \
    | grep -v "^\./\.git/" \
    | grep -v "^\./\.next/" \
    | grep -v "^\./Agent build/" \
    | grep -v "^\./scripts/" \
    | grep -v "^\./CHANGELOG\.md" \
    | grep -v "^\./docs/" \
    || true)
  if [ -n "$hits" ]; then
    echo "BLOCK: Secret-like pattern"
    echo "$hits"
    RC=1
  fi
done
if [ $RC -eq 0 ]; then echo "security-scan.sh OK"; fi
exit $RC
