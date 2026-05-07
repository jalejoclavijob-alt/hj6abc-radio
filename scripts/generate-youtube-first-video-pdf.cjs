const fs = require('fs/promises')
const path = require('path')
const { marked } = require('marked')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '..')
const inputPath = path.join(root, 'YOUTUBE_FIRST_VIDEO.md')
const outputDir = path.join(root, 'entregables')
const outputPdf = path.join(outputDir, 'HJ6ABC_primer_video_youtube.pdf')
const outputHtml = path.join(outputDir, 'HJ6ABC_primer_video_youtube.html')
const browserCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
]

function wrapHtml(markdownHtml) {
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>HJ6ABC - Primer video de YouTube</title>
  <style>
    @page {
      size: Letter;
      margin: 18mm 17mm;
    }

    :root {
      --ink: #1A1814;
      --soft: #4A463E;
      --paper: #F4EFE6;
      --line: #C8C0B0;
      --amber: #D97706;
      --deep: #92400E;
      --panel: #2B2A28;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      color: var(--ink);
      background: white;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 10.8pt;
      line-height: 1.55;
    }

    main {
      max-width: 760px;
      margin: 0 auto;
    }

    .cover {
      min-height: 58vh;
      border: 2px solid var(--panel);
      padding: 34px 34px 28px;
      margin-bottom: 32px;
      background: linear-gradient(180deg, #fff 0%, var(--paper) 100%);
      break-after: page;
    }

    .kicker {
      color: var(--amber);
      font-family: Consolas, "Courier New", monospace;
      font-size: 10pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin: 0 0 18px;
    }

    .cover h1 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 32pt;
      line-height: 1.08;
      margin: 0 0 18px;
      max-width: 620px;
    }

    .subtitle {
      color: var(--soft);
      font-size: 13pt;
      line-height: 1.45;
      max-width: 600px;
      margin: 0 0 36px;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      margin-top: 38px;
    }

    .meta {
      border-left: 4px solid var(--amber);
      background: rgba(217, 119, 6, 0.08);
      padding: 10px 12px;
      font-family: Consolas, "Courier New", monospace;
      font-size: 9.2pt;
    }

    .meta strong {
      display: block;
      color: var(--panel);
      margin-bottom: 3px;
    }

    h1, h2, h3 {
      color: var(--ink);
      break-after: avoid;
    }

    main > h1 {
      display: none;
    }

    h2 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 18pt;
      margin: 30px 0 10px;
      padding-top: 14px;
      border-top: 1px solid var(--line);
    }

    h3 {
      font-size: 13pt;
      margin: 20px 0 8px;
      color: var(--deep);
    }

    p {
      margin: 0 0 9px;
    }

    blockquote {
      margin: 12px 0;
      padding: 10px 14px;
      border-left: 4px solid var(--amber);
      background: var(--paper);
      color: var(--ink);
      font-style: italic;
    }

    ul, ol {
      margin: 7px 0 12px 22px;
      padding: 0;
    }

    li {
      margin-bottom: 4px;
    }

    code {
      font-family: Consolas, "Courier New", monospace;
      font-size: 9.4pt;
      background: var(--paper);
      border: 1px solid var(--line);
      border-radius: 3px;
      padding: 1px 4px;
    }

    pre {
      white-space: pre-wrap;
      background: var(--panel);
      color: #F4EFE6;
      padding: 12px 14px;
      border-radius: 4px;
      font-size: 9pt;
      line-height: 1.45;
      break-inside: avoid;
    }

    pre code {
      background: transparent;
      border: 0;
      color: inherit;
      padding: 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px;
      font-size: 9.4pt;
      break-inside: avoid;
    }

    th, td {
      border: 1px solid var(--line);
      padding: 7px 8px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background: var(--panel);
      color: #F4EFE6;
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.8pt;
    }

    hr {
      border: 0;
      border-top: 1px solid var(--line);
      margin: 20px 0;
    }

    a {
      color: var(--deep);
      text-decoration: none;
    }

    .footer-note {
      margin-top: 28px;
      padding-top: 12px;
      border-top: 1px solid var(--line);
      color: var(--soft);
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.5pt;
    }
  </style>
</head>
<body>
  <main>
    <section class="cover">
      <p class="kicker">HJ6ABC · canal de YouTube</p>
      <h1>Primer video: Baofeng DM-1702 y el error Radio Read Fail</h1>
      <p class="subtitle">Guía de grabación para el operador HJ6ABC. El documento define el tema, la estructura del video, las tomas necesarias y las preguntas para construir comunidad.</p>
      <div class="meta-grid">
        <div class="meta"><strong>Duración ideal</strong>10 a 14 minutos</div>
        <div class="meta"><strong>Formato</strong>Operador en cámara + PC + radio</div>
        <div class="meta"><strong>Objetivo</strong>Resolver una falla concreta</div>
        <div class="meta"><strong>Siguiente video</strong>Programar el DM-1702 completo</div>
      </div>
    </section>
    ${markdownHtml}
    <p class="footer-note">Preparado para HJ6ABC. Proyecto: radioafición técnica en español desde Colombia.</p>
  </main>
</body>
</html>`
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true })
  const markdown = await fs.readFile(inputPath, 'utf8')
  marked.setOptions({
    gfm: true,
    breaks: false
  })
  const html = wrapHtml(marked.parse(markdown))
  await fs.writeFile(outputHtml, html, 'utf8')

  let executablePath
  for (const candidate of browserCandidates) {
    try {
      await fs.access(candidate)
      executablePath = candidate
      break
    } catch {
      // Try next browser.
    }
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath
  })
  const page = await browser.newPage()
  await page.goto(`file://${outputHtml.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' })
  await page.pdf({
    path: outputPdf,
    format: 'Letter',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `
      <div style="font-family: Arial, sans-serif; font-size: 8px; color: #777; width: 100%; padding: 0 18mm; display: flex; justify-content: space-between;">
        <span>HJ6ABC · Primer video YouTube</span>
        <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
      </div>
    `,
    margin: {
      top: '18mm',
      right: '17mm',
      bottom: '18mm',
      left: '17mm'
    }
  })
  await browser.close()

  console.log(outputPdf)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
