#!/usr/bin/env sh
# Run the checks, build the bundle, check the bundle, then deploy. A failing step stops the deploy.
set -e
cd "$(dirname "$0")"
node verify.cjs
node verify-mount.mjs
node verify-story.cjs
node verify-endings.cjs
TUS_S2=1 node build.cjs
node verify-story.cjs --bundle
node verify-story.cjs --bundle2
node verify-en.cjs
node verify-zh.cjs
node verify-memory.mjs
npx wrangler deploy
