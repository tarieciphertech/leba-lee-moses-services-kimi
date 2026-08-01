#!/usr/bin/env bash
set -e
npm run build
cd dist
git init
git checkout -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages"

echo "Run this command to publish:"
echo "git remote add origin https://github.com/tarieciphertech/leba-lee-moses-services-kimi.git"
echo "git push -f origin gh-pages"
