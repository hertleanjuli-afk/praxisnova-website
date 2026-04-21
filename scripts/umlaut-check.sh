#!/usr/bin/env bash
set -e
# Prueft ob ASCII-Umlaut-Umschreibungen in DE-Content vorkommen.
# Source of truth: i18n-Strings mit "de:" Prefix in LanguageContext.tsx,
# plus hardcoded DE-Strings in app-Code.
# Exclude: Kommentare, Variablennamen, Funktionsnamen, URL-Slugs, EN-Blocks.
PATTERNS=(
  "'fuer "        # "fuer" als Wort-Anfang (nicht Teil von URLs)
  "ueber "
  "Ueber "
  "Erstgespraech"
  "Gespraech"
  "Foerder"
  "foerder[^a-z]"  # foerderbar etc. erlauben (legal-scan-blacklist separat), aber "Foerderung"-ASCII bannen
  "Loesung"
  "loesung"
  "koennen"
  "muessen"
  "waehrend"
  "Aemter"
  "naechste"
  "zurueck"
  "groesste"
  "Fuss[^b]"       # "Fussball" erlaubt (kein common case), sonst Fuss-as-word
  "heisst"
  "fuer uns"
  "ueber die"
  "moeglich"
  "schliess"
  "schoen"
  "laesst"
)
RC=0
# Scope: nur DE-Context, also i18n-DE-Values und hardcoded DE in JSX-Text-Nodes.
# Practical approach: grep in src/context/LanguageContext.tsx (DE-Values) und
# in app-Pages deren JSX-Text-Knoten.
TARGET_FILES=$(find src -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null)
for p in "${PATTERNS[@]}"; do
  hits=$(echo "$TARGET_FILES" | xargs grep -HnE "$p" 2>/dev/null \
    | grep -v "node_modules" \
    | grep -v "^\./\.git/" \
    | grep -v "^\./\.next/" \
    | grep -vE "//.*$p" \
    | grep -vE "^\s*//" \
    || true)
  if [ -n "$hits" ]; then
    echo "UMLAUT-BLOCK: ASCII-Umschreibung '$p' in DE-Content gefunden:"
    echo "$hits"
    RC=1
  fi
done
if [ $RC -eq 0 ]; then echo "umlaut-check.sh OK"; fi
exit $RC
