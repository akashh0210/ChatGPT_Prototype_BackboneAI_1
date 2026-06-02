import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

async function getRequestBody(req: import('http').IncomingMessage): Promise<Uint8Array | null> {
  return new Promise((resolve, reject) => {
    const chunks: Uint8Array[] = []
    req.on('data', (chunk) => chunks.push(Buffer.from(chunk)))
    req.on('end', () => resolve(chunks.length ? Buffer.concat(chunks) : null))
    req.on('error', reject)
  })
}

async function loadApiHandler(path: string) {
  const module = await import(`./api/${path}.ts`)
  return module.default
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-api-proxy',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (!req.url || !req.url.startsWith('/api/')) {
            return next()
          }

          const urlPath = req.url.split('?')[0]
          const apiName = urlPath.slice('/api/'.length)
          if (!apiName) {
            return next()
          }

          try {
            const handler = await loadApiHandler(apiName)
            if (!handler) {
              return next()
            }

            const body = await getRequestBody(req)
            const request = new Request(`http://localhost${req.url}`, {
              method: req.method,
              headers: req.headers as any,
              body,
            })

            const response = await handler(request)
            res.statusCode = response.status
            response.headers.forEach((value, key) => res.setHeader(key, value))
            const arrayBuffer = await response.arrayBuffer()
            res.end(Buffer.from(arrayBuffer))
          } catch (error) {
            console.error('Local API proxy error:', error)
            next()
          }
        })
      },
    },
  ],
})
