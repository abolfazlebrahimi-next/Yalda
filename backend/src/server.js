// backend/src/server.js — API + realtime server (Express REST + Socket.IO), MySQL backed
require('dotenv').config()

const http = require('http')
const express = require('express')
const { Server } = require('socket.io')

const DB = require('./db')
const { createApi } = require('./api')
const { Engine } = require('./engine')

const PORT = parseInt(process.env.PORT || '4000', 10)
const HOST = process.env.HOST || '0.0.0.0'
const CORS_ORIGINS = String(process.env.CORS_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean)
const DB_RETRIES = Math.max(1, parseInt(process.env.DB_CONNECT_RETRIES || '10', 10))
const DB_RETRY_DELAY = Math.max(500, parseInt(process.env.DB_CONNECT_DELAY_MS || '3000', 10))

const sleep = ms => new Promise(r => setTimeout(r, ms))

/** MySQL may still be booting (docker-compose / fresh host) — retry before giving up. */
async function connectDatabase() {
  for (let attempt = 1; attempt <= DB_RETRIES; attempt++) {
    try {
      await DB.init()
      return
    } catch (err) {
      const last = attempt === DB_RETRIES
      console.error(`[db] connection attempt ${attempt}/${DB_RETRIES} failed: ${err.code || ''} ${err.message}`)
      if (String(err.code || '').includes('PUBLIC_KEY_RETRIEVAL')) {
        console.error('[db] hint: MySQL wants TLS or an explicit RSA key exchange. Set DB_ALLOW_PUBLIC_KEY=true, or DB_SSL=true for a remote server.')
      } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
        console.error('[db] hint: user/password mismatch — check DB_USER / DB_PASSWORD (docker compose reads .env).')
      } else if (err.code === 'ECONNREFUSED') {
        console.error('[db] hint: nothing is listening on that port — is MySQL running? (docker compose up -d mysql)')
      }
      if (last) {
        console.error('[db] giving up. Check DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME and that MySQL is running.')
        throw err
      }
      await sleep(DB_RETRY_DELAY)
    }
  }
}

function corsMiddleware(req, res, next) {
  const origin = req.headers.origin
  if (origin) {
    const allowed = CORS_ORIGINS.length === 0 || CORS_ORIGINS.includes(origin) || CORS_ORIGINS.includes('*')
    if (allowed) {
      res.setHeader('Access-Control-Allow-Origin', CORS_ORIGINS.includes('*') && CORS_ORIGINS.length === 1 ? '*' : origin)
      res.setHeader('Vary', 'Origin')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Player-Id, X-Admin-Token')
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
      res.setHeader('Access-Control-Max-Age', '86400')
    }
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
}

async function main() {
  await connectDatabase()

  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', true)
  app.use(corsMiddleware)
  app.use(express.json({ limit: '64kb' }))

  const server = http.createServer(app)
  const io = new Server(server, {
    cors: {
      origin: CORS_ORIGINS.length && !CORS_ORIGINS.includes('*') ? CORS_ORIGINS : true,
      credentials: true,
      methods: ['GET', 'POST'],
    },
    transports: ['polling', 'websocket'], // polling first: works through any reverse proxy, upgrades when possible
    pingInterval: 20000,
    pingTimeout: 25000,
    maxHttpBufferSize: 1e5,
  })

  const engine = new Engine(io)
  await engine.init()
  engine.bind()
  createApi(app, engine)

  app.get('/', (_req, res) => {
    res.json({
      ok: true,
      service: 'هفت‌خوان یلدا · backend',
      endpoints: ['/api/health', '/api/meta', '/api/leaderboard', '/api/session', '/api/leads', '/api/admin/questions'],
      realtime: '/socket.io',
    })
  })

  app.use((req, res) => res.status(404).json({ ok: false, error: 'مسیر مورد نظر پیدا نشد.', path: req.path }))

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, _next) => {
    console.error('[api] unhandled error:', err && err.stack ? err.stack : err)
    if (res.headersSent) return
    res.status(500).json({ ok: false, error: 'خطای غیرمنتظره در سرور رخ داد.' })
  })

  server.listen(PORT, HOST, () => {
    console.log(`[server] هفت‌خوان یلدا backend is up on http://${HOST}:${PORT} (${process.env.NODE_ENV || 'development'})`)
  })

  const shutdown = async (signal) => {
    console.log(`[server] ${signal} received — shutting down`)
    io.close()
    server.close(async () => {
      await DB.close()
      process.exit(0)
    })
    setTimeout(() => process.exit(0), 8000).unref()
  }
  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('unhandledRejection', (err) => console.error('[server] unhandled rejection:', err))
}

main().catch((err) => {
  console.error('[server] fatal:', err && err.stack ? err.stack : err)
  process.exit(1)
})
