# Working tree do projeto

## Objetivo

Definir uma estrutura de trabalho simples, escalavel e orientada a uma landing page de portfolio pessoal baseada no layout de referencia enviado.

## Premissas

- A primeira versao do projeto sera uma pagina principal com secoes bem definidas.
- A estrutura deve funcionar bem para HTML, CSS e JavaScript sem amarrar o repositorio a um framework agora.
- Conteudos variaveis, como projetos e habilidades, devem ficar separados da marcacao visual.
- A documentacao de produto e design fica dentro de `docs/design/`.

## Tese visual

Portfolio pessoal com aparencia limpa, profissional e leve, usando destaque em azul, bastante respiro visual, secoes claras e foco em legibilidade.

## Plano de conteudo

- Hero: nome, cargo inicial, resumo rapido e links principais.
- Prova: projetos em destaque com imagem, tecnologias e links.
- Profundidade: apresentacao pessoal, habilidades e estudos em andamento.
- Conversao: contato rapido com canais diretos.

## Tese de interacao

- Navegacao com destaque de secao ativa.
- Hover discreto em botoes, cards e links de projeto.
- Revelacao suave por scroll nas secoes principais.

## Estrutura proposta

```text
/
|-- docs/
|   `-- design/
|       |-- README.md
|       `-- working-tree.md
|-- public/
|   `-- assets/
|       |-- documents/
|       |   `-- cv/
|       |-- icons/
|       |-- images/
|       |   |-- profile/
|       |   |-- projects/
|       |   `-- ui/
|       `-- logos/
|-- src/
|   |-- content/
|   |   |-- profile.json
|   |   |-- projects.json
|   |   `-- skills.json
|   |-- scripts/
|   |   |-- main.js
|   |   |-- navigation.js
|   |   |-- sections.js
|   |   `-- contact.js
|   |-- styles/
|   |   |-- tokens.css
|   |   |-- base.css
|   |   |-- layout.css
|   |   |-- components.css
|   |   `-- sections/
|   |       |-- header.css
|   |       |-- hero.css
|   |       |-- featured-projects.css
|   |       |-- about.css
|   |       |-- skills.css
|   |       |-- private-projects.css
|   |       |-- contact.css
|   |       `-- footer.css
|   `-- index.html
|-- .gitignore
`-- README.md
```

## Responsabilidade de cada area

### `docs/design/`

Centraliza decisoes de UX, UI, estrutura, conteudo e referencias para evitar que a implementacao comece sem criterio.

### `public/assets/`

Agrupa arquivos estaticos finais usados pela interface.

- `documents/cv/`: curriculo em PDF e variacoes.
- `icons/`: icones de interface e redes sociais.
- `images/profile/`: foto principal e retratos alternativos.
- `images/projects/`: thumbnails e mockups dos projetos.
- `images/ui/`: fundos, texturas leves e elementos decorativos.
- `logos/`: marca pessoal e variacoes simplificadas.

### `src/content/`

Separa conteudo estruturado da camada visual.

- `profile.json`: nome, cargo, resumo, localizacao e links.
- `projects.json`: projetos em destaque e projetos privados/estudos.
- `skills.json`: stacks, ferramentas, conceitos e itens em aprendizado.

### `src/scripts/`

Concentra comportamentos de interface.

- `main.js`: bootstrap geral da pagina.
- `navigation.js`: scroll spy, destaque do menu e navegacao suave.
- `sections.js`: animacoes leves de entrada e controle de secoes.
- `contact.js`: acoes de contato e eventos dos CTAs.

### `src/styles/`

Mantem o CSS dividido por responsabilidade.

- `tokens.css`: cores, espacamentos, sombras, bordas e tamanhos.
- `base.css`: reset, tipografia e elementos base.
- `layout.css`: grid, containers, breakpoints e espacamento global.
- `components.css`: botoes, cards, tags, links e listas reutilizaveis.
- `sections/`: estilos especificos de cada bloco da home.

### `src/index.html`

Arquivo principal da landing page. Cada secao deve ser identificada com `id` para permitir navegacao por ancora e scroll spy.

## Ordem recomendada de construcao

1. `docs/design/`: consolidar as proximas definicoes visuais e de conteudo.
2. `src/styles/tokens.css`: estabelecer a base visual do sistema.
3. `src/index.html`: montar a estrutura semantica da home.
4. `src/styles/layout.css` e `src/styles/sections/`: aplicar composicao e responsividade.
5. `src/content/*.json`: preencher dados reais do portfolio.
6. `src/scripts/*.js`: adicionar interacoes e refinamentos.
7. `public/assets/`: substituir placeholders por imagens e arquivos finais.

## Convencoes recomendadas

- Nomear arquivos em `kebab-case`.
- Manter uma unica responsabilidade por arquivo de estilo de secao.
- Evitar texto fixo espalhado no HTML quando ele puder vir de `src/content/`.
- Salvar imagens de projetos em proporcao consistente para manter a grade visual limpa.
- Tratar a pagina inicial como fonte de verdade do portfolio; outras paginas so devem surgir se houver necessidade real.

## Expansao futura

Se o projeto crescer para multiplas paginas ou migrar para um bundler como Vite, esta estrutura continua valida com poucos ajustes:

- `src/index.html` pode virar ponto de entrada do app.
- `src/content/` pode migrar para modulos JS ou TypeScript.
- `src/styles/sections/` pode evoluir para CSS Modules ou componentes estilizados.
