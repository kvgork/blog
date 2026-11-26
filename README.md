# Blog

Source of <https://kvgork.github.io/blog/>, built with [Astro](https://astro.build) 7 and deployed to GitHub Pages
on every push to `main`.

This repo only holds finished posts. It is generated from a private workspace with
`npm run sync-public`, so edits made here are overwritten on the next sync.

```sh
nvm use      # Node 22.23.4+, see .nvmrc
npm ci
npm run dev  # http://localhost:4321/blog/
```
