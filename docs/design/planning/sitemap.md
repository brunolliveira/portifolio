# Mapa do site

## Objetivo

Definir a estrutura do site e a quantidade de paginas necessaria para a primeira versao do portfolio, com criterio claro para futuras expansoes.

## Decisao principal

A V1 do projeto deve ter `1 pagina`.

Motivo:

- o layout de referencia e uma landing page completa
- o fluxo principal de conversao funciona melhor sem troca de contexto
- nome, projetos, habilidades e contato cabem em uma leitura unica
- para um portfolio inicial, simplicidade aumenta manutencao e clareza

## Estrutura recomendada para a V1

```text
Site
|
`-- Home (/)
    |-- Inicio
    |-- Sobre mim
    |-- Projetos
    |-- Habilidades
    `-- Contato
```

## Pagina necessaria na V1

### 1. Home

URL:
`/`

Responsabilidade:

- apresentar identidade profissional
- provar capacidade com projetos
- organizar stack e contexto de carreira
- direcionar para contato ou links externos

Secoes internas:

1. `Inicio`
2. `Projetos em destaque`
3. `Sobre mim`
4. `Habilidades`
5. `Projetos privados / estudos`
6. `Contato`
7. `Rodape`

## Paginas que nao sao necessarias na V1

### Pagina de projetos separada

Nao necessaria agora porque:

- a home ja acomoda os projetos principais
- o objetivo inicial e validar perfil rapidamente
- abrir outra pagina adiciona friccao sem ganho imediato

### Pagina sobre separada

Nao necessaria agora porque:

- o bloco `Sobre mim` ja cumpre o papel de contexto
- o portfolio precisa ser objetivo e escaneavel

### Pagina de contato separada

Nao necessaria agora porque:

- o CTA final da home ja resolve a conversao
- o visitante nao precisa preencher fluxo adicional

### Blog ou artigos

Nao necessario agora porque:

- desvia o foco da prova principal, que sao os projetos
- aumenta manutencao antes de existir demanda real

## Mapa do site da V1 em detalhe

```text
/
|
|-- Header
|   |-- Logo
|   `-- Navegacao por ancora
|       |-- #inicio
|       |-- #sobre
|       |-- #projetos
|       |-- #habilidades
|       `-- #contato
|
|-- Main
|   |-- Hero
|   |-- Projetos em destaque
|   |-- Sobre mim
|   |-- Habilidades
|   |-- Projetos privados / estudos
|   `-- Contato
|
`-- Footer
    |-- Direitos autorais
    `-- Links externos
```

## Navegacao recomendada

### Menu principal

Usar:

- `Inicio`
- `Sobre mim`
- `Projetos`
- `Habilidades`
- `Contato`

### CTAs globais

Usar:

- `GitHub`
- `LinkedIn`
- `E-mail`
- `Baixar CV`

## Quantidade de paginas por fase

### Fase 1

Quantidade:
`1 pagina`

Estrutura:

- `Home`

Objetivo:

- lancar o portfolio com fluxo rapido e direto

### Fase 2

Quantidade:
`2 a 3 paginas`, apenas se houver necessidade real

Possiveis expansoes:

- `Projetos` com listagem completa
- `Projeto` com estudo de caso individual
- `Artigos` ou `Notas`, se houver producao recorrente

### Fase 3

Quantidade:
`3+ paginas`, apenas se o portfolio evoluir para presenca profissional mais ampla

Possiveis expansoes:

- `Sobre` detalhado
- `Experiencia`
- `Artigos`
- `Contato` com formulario ou briefing

## Criterios para criar novas paginas

Uma nova pagina so deve existir se cumprir pelo menos um destes criterios:

- existe conteudo demais para a home sem prejudicar a leitura
- a secao exige profundidade que nao cabe em resumo
- ha necessidade de indexacao separada em busca
- o visitante ganha clareza real com a separacao

## Criterios para manter pagina unica

Manter uma unica pagina enquanto:

- houver ate 3 projetos em destaque suficientes para provar capacidade
- a narrativa profissional puder ser resumida em blocos curtos
- a conversao principal continuar sendo clique em CTA externo ou e-mail
- o objetivo do portfolio for apresentacao rapida

## Recomendacao final

Para este repositorio, a melhor estrutura inicial e:

```text
1 pagina
`-- Home (/)
```

Essa decisao esta alinhada com o mockup recebido, com a arquitetura de informacao da home e com o fluxo de conversao definido na documentacao de UX.
