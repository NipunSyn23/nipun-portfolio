import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function staticDemoIndexRewrite(): Plugin {
  const rewrite = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url && /^\/demos\/[^/?#]+\/?(\?.*)?$/.test(req.url)) {
      const [pathname, query = ''] = req.url.split('?')
      const base = pathname.endsWith('/') ? pathname : `${pathname}/`
      req.url = `${base}index.html${query ? `?${query}` : ''}`
    }
    next()
  }
  return {
    name: 'static-demo-index-rewrite',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [staticDemoIndexRewrite(), react(), tailwindcss()],
})
