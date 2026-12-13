import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig } from 'vite'
import { projectAt, projects } from './src/projects'
import { CaseStudy, StaticIndex } from './src/Work'

// Emit real documents so a direct visit works on a static host, even without JS.
const portfolioPages = {
  name: 'portfolio-pages',
  transformIndexHtml: {
    order: 'post',
    handler(html, context) {
      function page(project) {
        const content = project
          ? createElement(CaseStudy, { project, locale: 'en' })
          : createElement(StaticIndex)
        const template = project
          ? html.replace(/<title>.*?<\/title>/, '<title>' + project.title + ' — ISMAIL</title>')
          : html
        return template.replace('<!--portfolio-->', () => renderToStaticMarkup(content))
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
}

export default defineConfig(({ mode }) => ({
  plugins: [portfolioPages, mode === 'portrait-review' && {
    name: 'approved-preview-portrait',
    apply: 'build',
    buildStart() {
      this.emitFile({
        type: 'asset',
        fileName: 'portrait.webp',
        source: readFileSync('.private/portrait.webp'),
      })
    },
  }],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] },
  },
}))
