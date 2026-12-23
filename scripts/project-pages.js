import { mkdir, readFile, writeFile } from 'node:fs/promises'

// GitHub Pages serves directories directly, including on a reload or shared link.
const html = await readFile('dist/index.html', 'utf8')
const slugs = new Set(Array.from(html.matchAll(/href="\/projects\/([a-z-]+)\/?"/g), m => m[1]))
if (!slugs.size) throw new Error('No project links found')
for (const slug of slugs) {
  const dir = 'dist/projects/' + slug
  await mkdir(dir, { recursive: true })
  await writeFile(dir + '/index.html', html)
}
console.log('Built project pages:', [...slugs].join(', '))
