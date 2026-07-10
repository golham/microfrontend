#!/bin/sh
set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REGISTRY="http://localhost:4873"

echo "Publishing @erp packages to Verdaccio at $REGISTRY"

for pkg in mfe-contract auth-client theme i18n; do
  echo "Building @erp/$pkg..."
  npm run build -w "@erp/$pkg"
  echo "Publishing @erp/$pkg..."
  npm publish -w "@erp/$pkg" --registry "$REGISTRY" --access public
done

echo "Done. Configure npm with: npm set @erp:registry $REGISTRY"
