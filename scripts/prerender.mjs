// After `vite build`, fills each page's empty <div id="root"></div> in dist/
// with that page's rendered HTML, so the full text is in the file itself.
// Search engines and AI crawlers that don't run JavaScript can then read it.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrDir = resolve('dist-ssr')
const { render, pages } = await import(pathToFileURL(resolve(ssrDir, 'prerender.js')).href)

for (const page of pages) {
  const file = resolve('dist', page)
  const html = await readFile(file, 'utf8')
  const marker = '<div id="root"></div>'
  if (!html.includes(marker)) throw new Error(`${page}: no empty #root to fill`)
  await writeFile(file, html.replace(marker, `<div id="root">${render(page)}</div>`))
  console.log(`prerendered ${page}`)
}

await rm(ssrDir, { recursive: true, force: true })
