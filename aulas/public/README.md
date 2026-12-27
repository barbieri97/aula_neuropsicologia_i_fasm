# Imagens das aulas

Esta pasta é a `public/` do Slidev: ele trata a pasta do arquivo `.md` como raiz do projeto, e as
aulas moram em `aulas/`. No markdown o caminho é absoluto e sem o nome da pasta:
`aulas/public/ressonancia.png` vira `/ressonancia.png`.

- **Nome**: comece pelo número da aula (`aula-03-ressonancia.png`), para saber de quem é.
- **Fonte**: toda imagem de terceiros leva crédito no slide (`legenda:` ou `<Fonte>`).
- **Paciente**: nunca publique imagem ou dado que permita identificar alguém. O site é público.
- **Mapa do cérebro**: não vem daqui. Use `<Cerebro>`.

`catalogo-curva-normal.svg` é usado por `aulas/_design-system.md`.

## Caminho em componente novo

`![texto](/foto.png)` funciona sozinho. Caminho que chega por prop só funciona porque o componente
o passa por `asset()` (`aulas/lib/asset.ts`). Sem isso a imagem aparece no computador e some no site.
