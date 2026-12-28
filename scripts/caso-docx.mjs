#!/usr/bin/env node
// Gera o Word de um estudo de caso, para editar e entregar aos alunos.
//
//   node scripts/caso-docx.mjs 04      referencias/aula-04/estudo-de-caso.md → .docx
//
// O markdown é a fonte: rodar de novo sobrescreve o .docx, inclusive o que foi mudado no Word.
// O visual é um só para todos os casos, nas cores das aulas. O markdown aceita `#`, `##`, `###`,
// parágrafos, negrito, itálico, listas com `-`, citação com `>` e tabelas. Uma linha com
// `<div style="break-before: page"></div>` começa página nova.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, LevelFormat, Packer, PageNumber,
  Paragraph, ShadingType, Table, TableCell, TableRow, TabStopType, TextRun, WidthType,
} from 'docx'
import MarkdownIt from 'markdown-it'
import { referenciasDir, siteConfig, stylesDir } from './lib.mjs'

const arg = process.argv[2]
if (!arg || !/^\d+$/.test(arg)) {
  console.error('Uso: node scripts/caso-docx.mjs <número da aula>   (ex.: 04)')
  process.exit(1)
}
const aula = `aula-${arg.padStart(2, '0')}`
const origem = join(referenciasDir, aula, 'estudo-de-caso.md')
if (!existsSync(origem)) {
  console.error(`Não achei ${origem}`)
  process.exit(1)
}

const tokensCss = readFileSync(join(stylesDir, 'tokens.css'), 'utf-8')
const cor = (nome) => {
  const m = tokensCss.match(new RegExp(`--ds-${nome}:\\s*#([0-9a-fA-F]{6})\\b`))
  if (!m) throw new Error(`--ds-${nome} não é uma cor #rrggbb em tokens.css`)
  return m[1]
}
const TITULO = cor('titulo'), TEXTO = cor('ink'), LINHA = cor('rule'), FUNDO = cor('surface'), SUAVE = '52637A'

const FONTE = 'Calibri'
const MARGEM = 1077 // 19 mm
const LARGURA = 11906 - 2 * MARGEM

const naoSuportado = (t) => { throw new Error(`${origem}: "${t.type}" não é suportado pelo gerador (${t.content || t.tag})`) }

/** Texto corrido com negrito e itálico. */
function trechos(inline, base = {}) {
  let bold = base.bold ?? false, italics = false
  return inline.children.flatMap((t) => {
    switch (t.type) {
      case 'strong_open': bold = true; return []
      case 'strong_close': bold = base.bold ?? false; return []
      case 'em_open': italics = true; return []
      case 'em_close': italics = false; return []
      case 'softbreak': return [new TextRun({ ...base, text: ' ' })]
      case 'text': return t.content ? [new TextRun({ ...base, text: t.content, bold, italics })] : []
      default: return naoSuportado(t)
    }
  })
}

const semBorda = { style: BorderStyle.NONE, size: 0, color: 'auto' }
const fio = { style: BorderStyle.SINGLE, size: 4, color: LINHA }

function tabela(linhas) {
  // Largura de cada coluna conforme o maior texto dela, com limites para não espremer nem sobrar.
  const pesos = linhas[0].celulas.map((_, c) => Math.min(48, Math.max(9, ...linhas.map((l) => l.celulas[c].content.length))))
  const soma = pesos.reduce((a, b) => a + b, 0)
  const larguras = pesos.map((p) => Math.floor((p / soma) * LARGURA))
  larguras[0] += LARGURA - larguras.reduce((a, b) => a + b, 0)
  return new Table({
    width: { size: LARGURA, type: WidthType.DXA },
    columnWidths: larguras,
    borders: { top: semBorda, bottom: fio, left: semBorda, right: semBorda, insideVertical: semBorda, insideHorizontal: fio },
    rows: linhas.map((l, i) => new TableRow({
      tableHeader: l.cabecalho,
      cantSplit: true,
      children: l.celulas.map((c, k) => new TableCell({
        width: { size: larguras[k], type: WidthType.DXA },
        margins: { top: 50, bottom: 50, left: 100, right: 100 },
        ...(l.cabecalho && { shading: { type: ShadingType.CLEAR, color: 'auto', fill: FUNDO } }),
        children: [new Paragraph({
          spacing: { before: 0, after: 0 },
          keepNext: l.cabecalho || i === linhas.length - 2,
          children: trechos(c, l.cabecalho ? { size: 21, bold: true, color: TITULO } : { size: 21 }),
        })],
      })),
    })),
  })
}

const texto = readFileSync(origem, 'utf-8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
const tokens = new MarkdownIt({ html: true, typographer: false }).parse(texto, {})
const niveis = { h1: HeadingLevel.HEADING_1, h2: HeadingLevel.HEADING_2, h3: HeadingLevel.HEADING_3 }

const corpo = []
let quebra = false, citacao = false, lista = false
const novaPagina = () => { const q = quebra; quebra = false; return q }

for (let i = 0; i < tokens.length; i++) {
  const t = tokens[i]
  switch (t.type) {
    case 'heading_open':
      if (!niveis[t.tag]) naoSuportado(t)
      corpo.push(new Paragraph({ heading: niveis[t.tag], pageBreakBefore: novaPagina(), children: trechos(tokens[++i], { bold: true }) }))
      break
    case 'paragraph_open': {
      const inline = tokens[++i]
      // Linha que só apresenta a lista ou a tabela seguinte não fica sozinha no pé da página.
      const seguinte = tokens[i + 2]?.type
      corpo.push(new Paragraph({
        pageBreakBefore: novaPagina(),
        keepNext: seguinte === 'table_open' || seguinte === 'bullet_list_open',
        ...(lista && { numbering: { reference: 'marcador', level: 0 }, spacing: { after: 60 } }),
        ...(citacao && { indent: { left: 280 }, border: { left: { style: BorderStyle.SINGLE, size: 18, color: TITULO, space: 10 } } }),
        children: trechos(inline),
      }))
      break
    }
    case 'blockquote_open': citacao = true; break
    case 'blockquote_close': citacao = false; break
    case 'bullet_list_open': lista = true; break
    case 'bullet_list_close': lista = false; break
    case 'table_open': {
      const linhas = []
      let cabecalho = false
      for (i++; tokens[i].type !== 'table_close'; i++) {
        if (tokens[i].type === 'thead_open') cabecalho = true
        if (tokens[i].type === 'thead_close') cabecalho = false
        if (tokens[i].type === 'tr_open') linhas.push({ cabecalho, celulas: [] })
        if (tokens[i].type === 'inline') linhas.at(-1).celulas.push(tokens[i])
      }
      corpo.push(tabela(linhas), new Paragraph({ spacing: { before: 0, after: 80, line: 160 }, children: [] }))
      break
    }
    case 'html_block':
      if (!/^<div style="break-before: page"><\/div>\s*$/.test(t.content)) naoSuportado(t)
      quebra = true
      break
    case 'paragraph_close': case 'heading_close': case 'list_item_open': case 'list_item_close': break
    default: naoSuportado(t)
  }
}

const site = siteConfig()
const miudo = (props) => new TextRun({ size: 17, color: SUAVE, ...props })
const titulo = (size, before, after, extra = {}) => ({
  run: { font: FONTE, size, bold: true, color: TITULO },
  paragraph: { spacing: { before, after }, keepNext: true, ...extra },
})

const doc = new Document({
  title: `Estudo de caso · ${tokens.find((t) => t.type === 'inline')?.content ?? aula}`,
  creator: site.title ?? '',
  styles: {
    default: {
      document: { run: { font: FONTE, size: 22, color: TEXTO, language: { value: 'pt-BR' } }, paragraph: { spacing: { after: 130, line: 269 } } },
      heading1: titulo(38, 0, 160),
      heading2: titulo(26, 260, 110, { border: { top: { style: BorderStyle.SINGLE, size: 4, color: LINHA, space: 7 } } }),
      heading3: titulo(22, 160, 80),
    },
  },
  numbering: {
    config: [{
      reference: 'marcador',
      levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 220 } } } }],
    }],
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1247, bottom: 1077, left: MARGEM, right: MARGEM, header: 560, footer: 500 } } },
    headers: { default: new Header({ children: [new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: LARGURA }],
      children: [miudo({ text: `${site.title ?? ''} · ${site.institution ?? ''}\tEstudo de caso · Caso fictício` })],
    })] }) },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [miudo({ children: [PageNumber.CURRENT, ' de ', PageNumber.TOTAL_PAGES] })],
    })] }) },
    children: corpo,
  }],
})

writeFileSync(join(referenciasDir, aula, 'estudo-de-caso.docx'), await Packer.toBuffer(doc))
console.log(`✓ referencias/${aula}/estudo-de-caso.docx`)
