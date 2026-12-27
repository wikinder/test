# wikinder-site-test

[WIP] The Wikinder site prototype: renders the GFM exported by
`@wikinder/github-wiki` as a static HTML site, deployed to GitHub Pages at
https://yuuki7.github.io/wikinder-site-test/ by the workflow in
`.github/workflows/deploy.yml` on every push to `main`.

The NPM module is a workspace package at `github-wiki/`: in CI the workflow
checks out `yuuki7/wikinder-github-wiki-js-test` there, exports its test
wiki, and stages the result as `data/md/` (gitignored) beside the tracked
`data/md-translations/` and `data/site.json`. Locally, symlink the NPM module
checkout instead:

```sh
ln -s ../wikinder-github-wiki-js-test_muse github-wiki
pnpm install
cp -r github-wiki/data/md data/md
pnpm run build
```
