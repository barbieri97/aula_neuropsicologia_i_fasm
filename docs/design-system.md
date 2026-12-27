# O design system de Neuropsicologia I

O visual das aulas é um design system local, escrito em `aulas/`. Ele é sóbrio de propósito: cada
elemento na tela tem uma função de ensino, e o que não ensina não entra.

Para ver tudo renderizado, `npm run ref` abre `aulas/_design-system.md`, com um slide por peça e a
situação de uso nas notas.

## As regras do visual

1. **Cor tem significado.** Terracota é lesão ou prejuízo. Azul é função, estrutura ou desempenho
   preservado. Terracota nunca serve para enfeitar nem para dizer "atenção".
2. **A cor nunca informa sozinha.** Prejudicado e preservado levam sempre a palavra escrita.
3. **O cérebro é um mapa.** Ele entra para mostrar onde fica aquilo de que o slide fala.
4. **O aluno sabe onde está.** A trilha no rodapé mostra as partes da aula e a atual.
5. **A turma pensa antes de ver.** Casos e perguntas revelam uma etapa por clique.
6. **Azul-escuro marca mudança**: capa e abertura de parte. Fundo azul-claro marca pergunta.

## Que peça usar

| O raciocínio | A peça |
|---|---|
| Onde fica? | `<Cerebro>` |
| O que a lesão causa? | `<Relacao>`, ao lado de um `<Cerebro>` |
| Em que dois quadros diferem? | `<Comparacao>` |
| O que esse paciente tem? | layout `caso` |
| A turma lembra? | layout `pergunta` |
| O que significa esse termo? | `<Termo>` |

## Layouts

Vão no campo `layout:` do frontmatter. Os campos de cada um viram props.

| layout | quando usar | campos |
|---|---|---|
| `capa` | o primeiro slide | `kicker` `title` `subtitle` `meta` `areas[]` `vista` |
| `secao` | abre uma parte da aula e diz o objetivo | `title` `curto` `objetivo` |
| `roteiro` | o índice da aula | `title` `itens[]` `atual` `inicio` |
| `caso` | caso clínico em 2 a 4 etapas, uma por clique | `kicker` `title` `etapas[]` |
| `pergunta` | recuperação de memória; a resposta vem no clique | `title` `instrucao` `resposta` |
| `destaque` | uma frase sozinha | `title` `fonte` |
| `figura` | quando a imagem é o argumento | `imagem` `alt` `legenda` `lado` `ajuste` |
| `fecho` | o último slide | `title` `pontos[]` `proximo` |

Os layouts do próprio Slidev (`default`, `center`, `two-cols`, `image-right`…) continuam valendo.
Os campos que aceitam HTML estão indicados no comentário de cada `.vue`.

**A trilha** (`aulas/slide-top.vue`) e o "Parte 2 de 4" são calculados a partir dos slides `secao`.
Não há nada para numerar. Se o título da parte for longo, `curto:` define o nome na trilha. Sem
slides `secao`, a trilha não aparece. Funciona bem com até seis partes.

**No PDF para download**, as respostas de `pergunta` e todas as etapas de `caso` saem visíveis.

## Componentes

Ficam em `aulas/components/` e são auto-importados: basta escrever a tag.

| componente | quando usar |
|---|---|
| `<Cerebro>` | o mapa das áreas de Brodmann |
| `<Relacao>` | lesão → função → sintoma |
| `<Comparacao>` | dissociações entre quadros |
| `<Termo>` | a definição que a turma copia |
| `<Nota>` | o aparte; `tipo="alerta"` para o erro comum de interpretação |
| `<Grade>` + `<Cartao>` | conceitos do mesmo tipo, em 2 ou 3 colunas |
| `<LinhaDoTempo>` | história da área ou etapas de um processo |
| `<Pessoa>` | quem a aula cita |
| `<Citacao>` | a palavra de outra pessoa, com crédito |
| `<Fonte>` | o crédito no pé do slide |

### `<Cerebro>`

```md
<Cerebro conjunto="frontal" :lesao="[44, 45]" />
<Cerebro vista="medial" :areas="[28, 34, 35, 36]" />
```

| campo | o que faz |
|---|---|
| `vista` | `lateral` (padrão) ou `medial` |
| `areas` | áreas em azul, pelo número de Brodmann |
| `lesao` | áreas em terracota |
| `conjunto` | um lobo inteiro em azul-claro: `frontal` `parietal` `temporal` `occipital` `limbico` |
| `descricao` | texto para leitor de tela; sem ele, é montado a partir das áreas |

Algumas áreas só existem em uma das vistas: 44 e 45 só na lateral, 28 e 34 só na medial. Pedir uma
área ausente mostra um aviso no console do navegador.

Os desenhos (`aulas/lib/brodmann-lateral.svg` e `brodmann-medial.svg`) vêm do
[atlas do ZscorePro](https://www.zscorepro.com.br/simulacoes/broadman-areas). São cópias: mudança no
atlas não chega aqui sozinha.

### `<Comparacao>`

```md
<Comparacao
  :quadros="['Afasia de Broca', 'Afasia de Wernicke']"
  :linhas="[
    { funcao: 'Fluência', valores: ['- Prejudicada', '+ Preservada'] },
  ]"
/>
```

`-` no começo do valor é prejuízo e `+` é preservado. Sem sinal, o texto fica neutro.

## Onde mora cada coisa

O Slidev usa como raiz a pasta do arquivo `.md`, então tudo fica dentro de `aulas/`. Uma `public/`
ou `components/` na raiz do repositório seria ignorada.

```
aulas/
├── styles/        tokens.css (cor, tipo, espaço) · base.css (markdown) · utilities.css (ds-*)
├── layouts/       a forma do slide
├── components/    as peças de dentro do slide
├── slide-top.vue  a trilha
├── lib/           asset.ts · partes.ts · os SVGs do cérebro
└── public/        imagens; `/foto.png` no markdown = aulas/public/foto.png
```

## Tokens e utilitários

Toda decisão visual está em `aulas/styles/tokens.css`. Layouts e componentes só usam `var(--ds-*)`.
A página inicial do site e o VitePress leem o mesmo arquivo.

| grupo | tokens |
|---|---|
| base | `--ds-bg` `--ds-surface` `--ds-ink` `--ds-titulo` `--ds-muted` `--ds-rule` `--ds-accent` |
| significado | `--ds-funcao` `--ds-funcao-suave` `--ds-lesao` |
| azul-escuro | `--ds-deep` e `--ds-deep-*` |
| tipo | `--ds-font-*`, `--ds-text-xs` … `--ds-text-3xl`, `--ds-leading-*` |
| espaço e forma | `--ds-space-1` … `--ds-space-8`, `--ds-pad-*`, `--ds-radius`, `--ds-border` |

Classes para o markdown: `ds-grid` (duas colunas), `ds-lead`, `ds-muted`, `ds-small`, `ds-rotulo`,
`ds-funcao`, `ds-lesao` e `ds-escuro`, que troca as cores de tudo o que está dentro dela.

O tema é um só, claro: toda aula leva `colorSchema: light`. A fonte é IBM Plex Sans, instalada pelo
npm, e os slides não dependem de internet.

---

## As armadilhas do Slidev

As quatro coisas abaixo não são opinião de estilo. São comportamentos do Slidev que fazem um
slide sumir ou uma imagem quebrar **só depois de publicado**. `npm run lint` pega as três
primeiras.

### 1. `src:` no frontmatter apaga o slide

`src` é o campo com que o Slidev importa **outro arquivo `.md`** no lugar do slide. Um
`src: /foto.png` faz o Slidev tentar importar `/foto.png` como markdown: o slide desaparece do
deck, sem mensagem de erro nenhuma. Por isso o layout `figura` chama o campo de `imagem`.

### 2. Os campos que o Slidev não entrega ao layout

Estes nomes são consumidos pelo Slidev e **nunca chegam como prop**:

```
clicks · clicksStart · disabled · hide · hideInToc · layout · level · preload
routeAlias · src · title · transition · zoom · dragPos · lang · clickAnimation
```

`title` é o caso que mais aparece, porque é natural querer escrever o título do slide no
frontmatter. Ele chega pelo objeto `frontmatter`, que todo layout recebe inteiro:

```vue
const props = defineProps<{ frontmatter?: Record<string, any> }>()
const title = props.frontmatter?.title
```

Todos os layouts daqui fazem assim. O lint reclama de qualquer layout que declare uma prop com
nome reservado.

### 3. Caminho de imagem que chega por prop precisa de `asset()`

O Vite reescreve caminhos que consegue ver no build — `![](/foto.png)` no markdown, ou
`<img src="/foto.png">` escrito literalmente no template. Um caminho que chega por prop é só
uma string em tempo de execução: o Vite não a enxerga, e no GitHub Pages (onde o site vive em
`/<repo>/<slug>/`) o navegador pede a imagem na raiz do domínio e leva 404.

Localmente a base é `/` e tudo funciona — **o erro só aparece depois do deploy.** Por isso
`aulas/lib/asset.ts`, e por isso `figura.vue` e `Pessoa.vue` passam o caminho por ele.

### 4. Markdown dentro de componente precisa de linha em branco

Sem linha em branco, o conteúdo entre as tags é tratado como HTML puro e o `**negrito**`
aparece literal na tela:

```md
<Nota titulo="Assim não">
Isto sai com os **asteriscos** à mostra.
</Nota>

<Nota titulo="Assim sim">

Isto sai com o **negrito** certo.

</Nota>
```

Vale em qualquer nível de aninhamento — `<Cartao>` dentro de `<Grade>` também precisa.

---

## As regras de sempre

- **Todo frontmatter é cercado por `---` em cima e embaixo.** Entre dois slides sem corpo aparecem
  duas linhas `---` seguidas, e está certo.
- **O bloco de abertura é headmatter e frontmatter do primeiro slide ao mesmo tempo.** O `title:`
  dele é o título do deck e o que a `capa` mostra: não repita o campo.
- **CSS solto num slide é sinal de que falta um layout ou um componente.**
- **Layout ou componente novo ganha um slide em `aulas/_design-system.md`.**
