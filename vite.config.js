import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: mode === 'portrait-review' ? [{
    name: 'approved-preview-portrait',
    apply: 'build',
    buildStart() {
      this.emitFile({
        type: 'asset',
        fileName: 'portrait.webp',
        source: readFileSync('.private/portrait.webp'),
      })
    },
  }] : [],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.private/**'] },
  },
}))
