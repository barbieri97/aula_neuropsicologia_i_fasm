#!/usr/bin/env node
// Builda cada aula de aulas/*.md como um deck Slidev independente em dist/<slug>/
// e gera a landing dist/index.html que lista todas.
//
//   node scripts/build-site.mjs
//   SITE_BASE=/meu-repo/ node scripts/build-site.mjs
//
// Um `slidev build` por aula, de propósito: o `--base` do CLI vale para a invocação inteira,
// e cada aula precisa do seu (é o que faz os assets resolverem sob /<repo>/<slug>/).
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { binOf, deckFiles, readHeadmatter, referenciasDir, root, siteConfig, stylesDir } from './lib.mjs'

const distDir = join(root, 'dist')

// '/' local; '/<nome-do-repo>/' no GitHub Actions. Normalizado para começar e terminar com '/'.
const siteBase = `/${(process.env.SITE_BASE ?? '/').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/')

// Título, instituição e ementa do site vêm de site.config.json — é o arquivo que se edita
// para mudar os textos da página inicial.
const site = siteConfig()

const run = (bin, args) => execFileSync(process.execPath, [bin, ...args], { cwd: root, stdio: 'inherit' })

const slidevBin = binOf('@slidev/cli', 'slidev')

const escapeHtml = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

/** Os tokens do design system, para a landing usar as mesmas cores dos slides. */
const tokensCss = readFileSync(join(stylesDir, 'tokens.css'), 'utf-8')

/** A mesma fonte dos slides, copiada do npm para dist/fontes/. */
const PESOS = [400, 500]
const fonteDe = (peso) => `ibm-plex-sans-latin-${peso}-normal.woff2`

// ---------------------------------------------------------------- descobrir as aulas

const decks = deckFiles().map((path) => {
  const head = readHeadmatter(path)
  const slug = basename(path, '.md')
  return {
    path,
    slug,
    title: head.title ?? slug,
    info: head.info ?? '',
    num: /^aula-(\d+)-/.exec(slug)?.[1] ?? null,
  }
})

if (!decks.length) {
  throw new Error('nenhuma aula encontrada em aulas/*.md — crie a primeira (aulas/aula-01-<slug>.md) antes de buildar')
}

console.log(`\n${decks.length} aula(s) · base ${siteBase}\n`)

// ---------------------------------------------------------------- validar antes de buildar

// O lint sai com código != 0 em erro, e o execFileSync propaga — falha aqui aborta o build.
run(join(root, 'scripts', 'lint.mjs'), [])

// ---------------------------------------------------------------- buildar cada deck

// Limpar na mão: o outDir fica fora do root do Vite (que é aulas/), então o Vite não o esvazia.
rmSync(distDir, { recursive: true, force: true })
mkdirSync(distDir, { recursive: true })

for (const deck of decks) {
  console.log(`\n── ${deck.slug} ──`)
  run(slidevBin, [
    'build', deck.path,
    '--base', `${siteBase}${deck.slug}/`,
    '--out', join(distDir, deck.slug),
    // hash é o modo que o Slidev documenta para deploy em subdiretório: o GitHub Pages só serve
    // o 404.html da raiz do site, então history quebraria o refresh dentro de /<slug>/.
    '--router-mode', 'hash',
  ])
}

// ---------------------------------------------------------------- referências (opcional)

// O VitePress de referencias/ só vai para o site com `publicarReferencias: true` em
// site.config.json (ou PUBLICAR_REFERENCIAS=1 no ambiente). Desligado, o site fica só com as aulas.
const publicarReferencias = site.publicarReferencias === true && existsSync(referenciasDir)

if (publicarReferencias) {
  console.log('\n── referencias (VitePress) ──')
  run(binOf('vitepress', 'vitepress'), [
    'build', referenciasDir,
    '--base', `${siteBase}referencias/`,
    '--outDir', join(distDir, 'referencias'),
  ])
}

// ---------------------------------------------------------------- landing page

const cards = decks.map((deck, i) => `
      <li class="aula">
        <a class="deck" href="./${deck.slug}/">
          <span class="num">${deck.num ? Number(deck.num) : i + 1}</span>
          <span>
            <span class="title">${escapeHtml(deck.title)}</span>
            ${deck.info ? `<span class="info">${escapeHtml(deck.info)}</span>` : ''}
          </span>
        </a>
      </li>`).join('')

// Landing estática e self-contained, pintada com os tokens do design system (ver tokensCss).
// Os textos de identidade vêm de site.config.json; só o `intro` aceita HTML (você o escreve).
const pageTitle = [site.title, site.institution].filter(Boolean).join(' · ')

const indexHtml = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(pageTitle)}</title>
<meta name="description" content="${escapeHtml(site.description)}">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><rect width='16' height='16' rx='2' fill='%2316304f'/><circle cx='8' cy='8' r='3.5' fill='%23f1f5fa'/></svg>">
<style>
/* --- tokens: cópia literal de aulas/styles/tokens.css --- */
${tokensCss}
/* --- fonte --- */
${PESOS.map((p) => `@font-face { font-family: "IBM Plex Sans"; font-weight: ${p}; font-display: swap; src: url("./fontes/${fonteDe(p)}") format("woff2"); }`).join('\n')}
/* --- página --- */
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--ds-bg); color: var(--ds-ink);
    font: 17px/1.5 var(--ds-font-sans);
    -webkit-font-smoothing: antialiased;
  }
  .faixa { max-width: 48rem; margin: 0 auto; padding: 0 1.25rem; }
  header { padding: clamp(3rem, 9vw, 6rem) 0 clamp(2.5rem, 6vw, 4rem); background: var(--ds-deep); color: var(--ds-deep-ink); }
  h1 { margin: .4rem 0 .8rem; font-size: clamp(2.2rem, 7vw, 3.4rem); font-weight: 500; line-height: 1.12; letter-spacing: -.01em; }
  .instituicao, .sub { margin: 0; color: var(--ds-deep-muted); }
  .sub { max-width: 36rem; }
  main { padding-top: 2rem; padding-bottom: 4rem; }
  ul { list-style: none; margin: 0; padding: 0; }
  .aula { border-bottom: 1px solid var(--ds-rule); }
  .deck { display: grid; grid-template-columns: 3rem minmax(0, 1fr); padding: 1.3rem 0; color: inherit; text-decoration: none; }
  .num, .info { color: var(--ds-muted); }
  .title { display: block; color: var(--ds-titulo); font-size: 1.2rem; font-weight: 500; }
  .deck:hover .title { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .2em; }
  a:focus-visible { outline: 2px solid var(--ds-accent); outline-offset: 4px; border-radius: var(--ds-radius); }
  .refs { margin: 2rem 0 0; }
  .refs a { color: var(--ds-accent); }
</style>
</head>
<body>
<header>
  <div class="faixa">
    ${site.institution ? `<p class="instituicao">${escapeHtml(site.institution)}</p>` : ''}
    <h1>${escapeHtml(site.title)}</h1>
    ${site.intro ? `<p class="sub">${site.intro}</p>` : ''}
  </div>
</header>
<main class="faixa">
  <ul>${cards}
  </ul>${publicarReferencias ? `
  <p class="refs"><a href="./referencias/">Material de referência das aulas</a></p>` : ''}
</main>
</body>
</html>
`

mkdirSync(join(distDir, 'fontes'), { recursive: true })
for (const p of PESOS) {
  copyFileSync(join(root, 'node_modules/@fontsource/ibm-plex-sans/files', fonteDe(p)), join(distDir, 'fontes', fonteDe(p)))
}
writeFileSync(join(distDir, 'index.html'), indexHtml, 'utf-8')
writeFileSync(join(distDir, '.nojekyll'), '', 'utf-8')

console.log(`\n✓ dist/ pronto — index + ${decks.length} deck(s)`)
for (const deck of decks) console.log(`   ${siteBase}${deck.slug}/`)
console.log(publicarReferencias ? `   ${siteBase}referencias/` : '   (referências não publicadas — publicarReferencias: false)')
console.log()
