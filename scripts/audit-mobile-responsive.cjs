const fs = require('fs/promises')
const path = require('path')
const http = require('http')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '..', 'web', 'dist')
const port = 4177
const browserCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
]

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
}

async function fileExists(file) {
  try {
    await fs.access(file)
    return true
  } catch {
    return false
  }
}

async function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0])
  const candidates = [
    path.join(root, clean),
    path.join(root, clean, 'index.html'),
    path.join(root, clean.replace(/^\//, ''), 'index.html'),
  ]

  for (const candidate of candidates) {
    try {
      const stat = await fs.stat(candidate)
      if (stat.isDirectory()) {
        const index = path.join(candidate, 'index.html')
        if (await fileExists(index)) return index
      }
      if (stat.isFile()) return candidate
    } catch {
      // Try next candidate.
    }
  }

  return path.join(root, '404.html')
}

async function startServer() {
  const server = http.createServer(async (req, res) => {
    try {
      const file = await resolveFile(req.url || '/')
      const data = await fs.readFile(file)
      res.writeHead(200, { 'content-type': mime[path.extname(file)] || 'application/octet-stream' })
      res.end(data)
    } catch {
      res.writeHead(404)
      res.end('not found')
    }
  })

  await new Promise(resolve => server.listen(port, '127.0.0.1', resolve))
  return server
}

async function main() {
  const sitemap = await fs.readFile(path.join(root, 'sitemap-0.xml'), 'utf8')
  const pages = [...sitemap.matchAll(/<loc>https:\/\/hj6abc\.lat([^<]*)<\/loc>/g)].map(match => match[1])
  const uniquePages = Array.from(new Set(['/', ...pages]))

  let executablePath
  for (const candidate of browserCandidates) {
    if (await fileExists(candidate)) {
      executablePath = candidate
      break
    }
  }

  const server = await startServer()
  const browser = await chromium.launch({ headless: true, executablePath })
  const results = []

  for (const pagePath of uniquePages) {
    const page = await browser.newPage({
      viewport: { width: 375, height: 812 },
      deviceScaleFactor: 2,
      isMobile: true,
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })

    await page.goto(`http://127.0.0.1:${port}${pagePath}`, { waitUntil: 'networkidle' })
    const audit = await page.evaluate(() => {
      const clientWidth = document.documentElement.clientWidth
      const scrollWidth = document.documentElement.scrollWidth
      const offenders = []

      for (const el of Array.from(document.body.querySelectorAll('*'))) {
        const rect = el.getBoundingClientRect()
        if (rect.width <= 0 || rect.height <= 0) continue
        if (rect.right > clientWidth + 2 || rect.left < -2) {
          offenders.push({
            tag: el.tagName.toLowerCase(),
            id: el.id || '',
            className: typeof el.className === 'string' ? el.className : '',
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            text: (el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 80),
          })
        }
        if (offenders.length >= 10) break
      }

      const mobileMenu = document.querySelector('#mobile-menu')
      const summary = mobileMenu?.querySelector('summary')
      return {
        clientWidth,
        scrollWidth,
        hasHorizontalOverflow: scrollWidth > clientWidth + 2,
        offenders,
        mobileMenuDisplay: mobileMenu ? getComputedStyle(mobileMenu).display : null,
        mobileSummaryDisplay: summary ? getComputedStyle(summary).display : null,
      }
    })

    results.push({ path: pagePath, ...audit, errors })
    await page.close()
  }

  await browser.close()
  server.close()

  const failing = results.filter(result =>
    result.hasHorizontalOverflow ||
    result.mobileSummaryDisplay === 'none' ||
    result.errors.length > 0
  )

  console.log(JSON.stringify({ checked: results.length, failing }, null, 2))
}

main().catch(error => {
  console.error(error)
  process.exit(1)
})
