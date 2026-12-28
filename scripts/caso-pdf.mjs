#!/usr/bin/env node
// Gera o PDF de um estudo de caso, para entregar aos alunos.
//
//   node scripts/caso-pdf.mjs 04      referencias/aula-04/estudo-de-caso.md → .pdf
//
// O visual é um só para todos os casos e sai dos tokens das aulas. O markdown não precisa de
// nada especial: um `# ` com o título, `## ` para as partes e tabelas para os dados.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import MarkdownIt from 'markdown-it'
import { chromium } from 'playwright-chromium'
import { referenciasDir, root, siteConfig, stylesDir } from './lib.mjs'

const arg = process.argv[2]
if (!arg || !/^\d+$/.test(arg)) {
  console.error('Uso: node scripts/caso-pdf.mjs <número da aula>   (ex.: 04)')
  process.exit(1)
}

const pasta = join(referenciasDir, `aula-${arg.padStart(2, '0')}`)
const origem = join(pasta, 'estudo-de-caso.md')
if (!existsSync(origem)) {
  console.error(`Não achei ${origem}`)
  process.exit(1)
}

const fonte = (peso) => {
  const f = join(root, `node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${peso}-normal.woff2`)
  return `@font-face { font-family: "IBM Plex Sans"; font-weight: ${peso};
    src: url(data:font/woff2;base64,${readFileSync(f).toString('base64')}) format("woff2"); }`
}

const site = siteConfig()
const texto = readFileSync(origem, 'utf-8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
const corpo = new MarkdownIt({ html: true, typographer: false }).render(texto)

const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Estudo de caso</title><style>
${fonte(400)}
${fonte(500)}
${readFileSync(join(stylesDir, 'tokens.css'), 'utf-8')}
* { box-sizing: border-box; }
body { margin: 0; font: 400 10.5pt/1.5 var(--ds-font-sans); color: var(--ds-ink); }
h1, h2, h3 { color: var(--ds-titulo); font-weight: 500; line-height: 1.2; break-after: avoid; }
h1 { font-size: 19pt; margin: 0 0 4mm; }
h2 { font-size: 13pt; margin: 6mm 0 2mm; padding-top: 3mm; border-top: 1px solid var(--ds-rule); }
h3 { font-size: 11pt; margin: 4mm 0 1.5mm; }
p, ul, ol { margin: 0 0 2.5mm; }
ul, ol { padding-left: 5mm; }
strong { font-weight: 500; color: var(--ds-titulo); }
table { width: 100%; border-collapse: collapse; margin: 2mm 0 4mm; font-size: 9.5pt; }
tr { break-inside: avoid; }
th, td { text-align: left; padding: 1.4mm 2mm; border-bottom: 1px solid var(--ds-rule); vertical-align: top; }
th { font-weight: 500; color: var(--ds-titulo); background: var(--ds-surface); }
</style><body>${corpo}</body></html>`

const faixa = (conteudo) => `<div style="width:100%;padding:0 18mm;font:7.5pt 'Segoe UI',sans-serif;color:#52637a;
  display:flex;justify-content:space-between">${conteudo}</div>`

const navegador = await chromium.launch()
try {
  const pagina = await navegador.newPage()
  await pagina.setContent(html, { waitUntil: 'load' })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.pdf({
    path: join(pasta, 'estudo-de-caso.pdf'),
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    margin: { top: '20mm', bottom: '17mm', left: '18mm', right: '18mm' },
    headerTemplate: faixa(`<span>${site.title ?? ''} · ${site.institution ?? ''}</span><span>Estudo de caso · Caso fictício</span>`),
    footerTemplate: faixa('<span></span><span><span class="pageNumber"></span> de <span class="totalPages"></span></span>'),
  })
  console.log(`✓ referencias/aula-${arg.padStart(2, '0')}/estudo-de-caso.pdf`)
} finally {
  await navegador.close()
}
