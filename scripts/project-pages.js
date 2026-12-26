import { projectSlugs as slugs } from '../src/projects.js'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// GitHub Pages serves directories directly, including on a reload or shared link.
const html = await readFile('dist/index.html', 'utf8')
if (!slugs.length) throw new Error('No project links found')
for (const slug of slugs) {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid project slug')
  const dir = 'dist/projects/' + slug
  await mkdir(dir, { recursive: true })
  await writeFile(dir + '/index.html', html)
}
console.log('Built project pages:', [...slugs].join(', '))
