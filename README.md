# Neuropsicologia I · FASM

As aulas da disciplina, escritas em [Slidev](https://sli.dev/) e publicadas no GitHub Pages. Cada
arquivo de [`aulas/`](aulas/) é uma aula, com a sua própria URL.

## Uso diário

```bash
npm install                      # uma vez
npm run dev                      # abre a primeira aula, com atualização ao salvar
npm run dev -- 03                # abre a aula cujo nome contém "03"
npm run ref                      # catálogo do design system
npm run lint                     # confere os decks
npm run build                    # gera dist/, igual ao que vai para o site
npm run referencias              # material de referência, no navegador
npm run nova-referencia -- 02    # cria referencias/aula-02/
```

## Criar uma aula

1. Crie `aulas/aula-NN-titulo-em-slug.md`. O nome do arquivo vira a URL.
2. Comece com este bloco:

   ```yaml
   ---
   theme: none
   title: Título da aula
   info: Uma linha para a página inicial
   colorSchema: light
   download: true
   layout: capa
   kicker: Neuropsicologia I · FASM
   subtitle: A pergunta que a aula responde
   meta: Aula NN
   ---
   ```

3. Abra cada parte com `layout: secao`. A trilha do rodapé aparece sozinha.
4. Rode `npm run lint` e `npm run dev -- NN`.

As peças disponíveis, e quando usar cada uma, estão em
[`docs/design-system.md`](docs/design-system.md). As convenções completas, para pessoas e agentes,
estão em [`AGENTS.md`](AGENTS.md).

## O que tem dentro

```
aulas/              as aulas e o design system (styles, layouts, components, lib, public)
referencias/        o texto que embasa cada aula, uma pasta por aula
docs/               o guia do design system
scripts/            dev, lint, build e criação de referências
site.config.json    nome da disciplina, textos da página inicial e o que é publicado
```

## Publicação

Todo push na `main` publica o site. Antes do primeiro, em **Settings → Pages → Source**, escolha
`GitHub Actions`: com outra opção o workflow falha.

- O nome do repositório faz parte das URLs. Se ele mudar, rode o workflow de novo.
- O PDF de cada aula é gerado no build e inclui as respostas das perguntas e as etapas dos casos.
- `publicarReferencias` e `publicarExternos`, em `site.config.json`, estão desligados. Ligados, eles
  tornam públicos os textos de `docs/` e os arquivos de `externos/` de cada aula.
- `referencias/aula-NN/privados/` nunca é versionado nem publicado.
