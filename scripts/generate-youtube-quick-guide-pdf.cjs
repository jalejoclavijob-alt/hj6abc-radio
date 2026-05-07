const fs = require('fs/promises')
const path = require('path')
const { marked } = require('marked')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '..')
const inputPath = path.join(root, 'entregables', 'HJ6ABC_guia_rapida_grabacion_primer_video.md')
const outputDir = path.join(root, 'entregables')
const outputPdf = path.join(outputDir, 'HJ6ABC_guia_rapida_grabacion_primer_video.pdf')
const outputHtml = path.join(outputDir, 'HJ6ABC_guia_rapida_grabacion_primer_video.html')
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
  <title>HJ6ABC - Guia rapida de grabacion</title>
  <style>
    @page {
      size: Letter;
      margin: 12mm 12mm;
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

    * { box-sizing: border-box; }

    body {
      margin: 0;
      color: var(--ink);
      background: white;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9.2pt;
      line-height: 1.35;
    }

    main {
      max-width: 760px;
      margin: 0 auto;
    }

    h1 {
      margin: 0 0 8px;
      padding: 13px 16px;
      background: var(--panel);
      color: #F4EFE6;
      font-size: 19pt;
      line-height: 1.12;
      border-left: 8px solid var(--amber);
    }

    h2 {
      margin: 14px 0 6px;
      padding: 5px 0 3px;
      color: var(--deep);
      border-bottom: 1px solid var(--line);
      font-size: 13.5pt;
      break-after: avoid;
    }

    h3 {
      margin: 10px 0 4px;
      color: var(--ink);
      font-size: 10.8pt;
      break-after: avoid;
    }

    p {
      margin: 0 0 5px;
    }

    ul, ol {
      margin: 4px 0 7px 18px;
      padding: 0;
    }

    li {
      margin-bottom: 2px;
    }

    blockquote {
      margin: 6px 0 8px;
      padding: 7px 10px;
      border-left: 4px solid var(--amber);
      background: var(--paper);
      font-style: italic;
    }

    code {
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.6pt;
      background: var(--paper);
      border: 1px solid var(--line);
      padding: 1px 3px;
      border-radius: 3px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 6px 0 8px;
      font-size: 8.8pt;
      break-inside: avoid;
    }

    th, td {
      border: 1px solid var(--line);
      padding: 5px 6px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background: var(--panel);
      color: #F4EFE6;
    }

    hr {
      border: 0;
      border-top: 1px solid var(--line);
      margin: 9px 0;
    }

    strong {
      color: var(--panel);
    }

    .note {
      margin-top: 8px;
      padding: 7px 10px;
      background: rgba(217, 119, 6, 0.1);
      border-left: 4px solid var(--amber);
      font-family: Consolas, "Courier New", monospace;
      font-size: 8.2pt;
    }
  </style>
</head>
<body>
  <main>
    ${markdownHtml}
    <p class="note">Guia rapida preparada para HJ6ABC. Usar como apoyo durante la grabacion.</p>
  </main>
</body>
</html>`
}

async function main() {
  await fs.mkdir(outputDir, { recursive: true })
  const markdown = await fs.readFile(inputPath, 'utf8')
  marked.setOptions({ gfm: true, breaks: false })
  const html = wrapHtml(marked.parse(markdown))
  await fs.writeFile(outputHtml, html, 'utf8')

  let executablePath
  for (const candidate of browserCandidates) {
    try {
      await fs.access(candidate)
      executablePath = candidate
      break
    } catch {
      // Try next.
    }
  }

  const browser = await chromium.launch({ headless: true, executablePath })
  const page = await browser.newPage()
  await page.goto(`file://${outputHtml.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' })
  await page.pdf({
    path: outputPdf,
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true
  })
  await browser.close()

  console.log(outputPdf)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
