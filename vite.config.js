import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig } from 'vite'
import { projectAt, projects } from './src/projects'
import { Page } from './src/Page'

// Emit real documents so a direct visit works on a static host, even without JS.
const portfolioPages = photos => ({
  name: 'portfolio-pages',
  buildStart() {
    if (!photos) return
    for (const path of Object.values(photos)) {
      this.emitFile({
        type: 'asset',
        fileName: path.slice(1),
        source: readFileSync('.private' + path),
      })
    }
  },
  transformIndexHtml: {
    order: 'post',
    handler(html, context) {
      function page(project) {
        const render = locale => renderToStaticMarkup(createElement(Page, { project, locale, photos }))
        const template = project
          ? html.replace(/<title>.*?<\/title>/, '<title>' + project.title + ' — ISMAIL</title>')
          : html
        return template
          .replace('<!--arabic-->', () => render('ar'))
          .replace('<!--portfolio-->', () => render('en'))
      }
      if (context.bundle) {
        for (const project of projects) {
          this.emitFile({
            type: 'asset',
            fileName: project.path.slice(1) + '/index.html',
            source: page(project),
          })
        }
      }
      const url = new URL(context.originalUrl || context.path, 'http://localhost')
      return page(projectAt(url.pathname))
    },
  },
})

export default defineConfig(({ mode, command }) => {
  const review = command === 'build' && mode === 'portrait-review'
  const photos = review ? { hero: '/portrait.webp', about: '/about.webp' } : null
  return {
    define: { __REVIEW_PHOTOS__: JSON.stringify(photos) },
    plugins: [portfolioPages(photos)],
    build: { outDir: review ? '.private/review' : 'dist' },
    server: {
      fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] },
    },
  }
})
