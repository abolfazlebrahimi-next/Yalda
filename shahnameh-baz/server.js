// server.js — single-port entrypoint: Next.js pages + Express REST API + Socket.IO realtime
const http = require('http')
const express = require('express')
const next = require('next')
const { Server } = require('socket.io')
const { createApi } = require('./server/api')
const { Engine } = require('./server/engine')

const dev = process.env.NODE_ENV !== 'production'
const port = parseInt(process.env.PORT || '3000', 10)

const app = next({ dev })
const handle = app.getRequestHandler()

async function main() {
  await app.prepare()

  const expressApp = express()
  expressApp.use(express.json({ limit: '64kb' }))

  const server = http.createServer(expressApp)
  const io = new Server(server, {
    cors: { origin: true, credentials: true },
    transports: ['websocket', 'polling'],
    pingInterval: 20000,
    pingTimeout: 25000,
    maxHttpBufferSize: 1e5,
  })

  const engine = new Engine(io)
  engine.bind()
  createApi(expressApp, engine)

  // everything that is not /api falls through to Next.js (pages, assets)
  expressApp.all(/^(?!\/api\/).*/, (req, res) => handle(req, res))

  server.listen(port, '0.0.0.0', () => {
    console.log(`[server] شاهنامه‌باز is up on http://0.0.0.0:${port} (${dev ? 'dev' : 'production'})`)
  })
}

main().catch((err) => {
  console.error('[server] fatal:', err)
  process.exit(1)
})
