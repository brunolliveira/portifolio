# Arquitetura de informacao

## Objetivo

Organizar navegacao, hierarquia de secoes e blocos de texto da home de forma logica e facil de escanear.

## Principio estrutural

A pagina segue uma ordem de leitura de baixo esforco:

1. identidade
2. prova
3. contexto
4. capacidade
5. continuidade
6. conversao

## Mapa da home

```text
Home
|
|-- Header
|   |-- Logo / nome
|   `-- Menu
|       |-- Inicio
|       |-- Sobre mim
|       |-- Projetos
|       |-- Habilidades
|       `-- Contato
|
|-- Hero
|   |-- Eyebrow
|   |-- Nome
|   |-- Titulo profissional
|   |-- Resumo curto
|   `-- CTAs
|       |-- GitHub
|       |-- LinkedIn
|       |-- E-mail
|       `-- Baixar CV
|
|-- Projetos em destaque
|   |-- Titulo da secao
|   |-- Link para GitHub
|   `-- Cards de projeto
|       |-- Imagem
|       |-- Nome
|       |-- Descricao
|       |-- Tecnologias
|       |-- Aprendizados
|       |-- Repositorio
|       `-- Demo
|
|-- Sobre mim
|   |-- Titulo da secao
|   |-- Texto principal
|   `-- Blocos de apoio
|       |-- Foco
|       |-- Estudando agora
|       `-- Objetivo
|
|-- Habilidades
|   |-- Linguagens e tecnologias
|   |-- Ferramentas
|   |-- Conceitos
|   `-- Em aprendizado
|
|-- Projetos privados / estudos
|   |-- Texto explicativo
|   `-- Lista de projetos
|
|-- Contato
|   |-- Titulo da secao
|   |-- Texto curto
|   `-- Acoes
|       |-- E-mail
|       |-- LinkedIn
|       |-- GitHub
|       `-- Copiar e-mail
|
`-- Footer
    |-- Direitos autorais
    `-- Links finais
```

## Hierarquia de navegacao

### Menu principal

Ordem recomendada:

1. `Inicio`
2. `Sobre mim`
3. `Projetos`
4. `Habilidades`
5. `Contato`

Justificativa:

- `Inicio` ancora o hero
- `Sobre mim` humaniza o perfil
- `Projetos` e a prova mais forte, mas no menu continua facil de localizar
- `Habilidades` organiza a leitura tecnica
- `Contato` fecha a jornada com acao

## Hierarquia de conteudo por prioridade

### Nivel 1

Conteudo que precisa ser entendido mesmo em leitura muito rapida:

- nome
- posicionamento profissional
- CTA principal
- projetos em destaque

### Nivel 2

Conteudo que sustenta confianca:

- resumo profissional
- aprendizados dos projetos
- foco atual
- stacks e ferramentas

### Nivel 3

Conteudo complementar:

- projetos privados
- detalhes de estudo
- links secundarios no rodape

## Regras para organizacao dos textos

- cada secao deve responder a uma unica pergunta central
- titulos devem ser autoexplicativos mesmo fora de contexto
- paragrafos devem ser curtos e orientados a leitura por scan
- listas tecnicas devem ser agrupadas por afinidade
- links externos precisam deixar claro o destino

## Pergunta que cada secao responde

- `Hero`: quem e essa pessoa e o que ela faz?
- `Projetos`: o que ela ja construiu?
- `Sobre mim`: qual e o contexto de carreira?
- `Habilidades`: com o que ela trabalha e estuda?
- `Projetos privados / estudos`: o que ainda nao esta publico?
- `Contato`: como continuar a conversa?

## Rotulos recomendados

Usar:

- `Inicio`
- `Sobre mim`
- `Projetos`
- `Habilidades`
- `Contato`
- `Projetos em destaque`
- `Projetos privados / estudos`
- `Vamos conversar?`

Evitar:

- `Quem sou`
- `Trabalhos`
- `Portfolio` no menu
- `Fale comigo` como unico CTA

Motivo:

- os rotulos recomendados sao mais padrao e previsiveis
- reduzem ambiguidade para recrutadores e pessoas nao tecnicas

## Dependencias de conteudo

### Hero

Precisa de:

- nome final
- titulo profissional
- resumo de 2 a 3 frases
- links reais
- arquivo de CV

### Projetos

Precisa de:

- nome
- thumbnail
- descricao curta
- tecnologias
- aprendizado ou impacto
- link de repositorio
- link de demo quando existir

### Sobre mim

Precisa de:

- narrativa curta de carreira
- foco atual
- objetivo profissional

### Habilidades

Precisa de:

- stacks dominadas
- ferramentas usadas no dia a dia
- fundamentos tecnicos
- itens em estudo

### Contato

Precisa de:

- e-mail principal
- GitHub
- LinkedIn
- mensagem curta de abertura

## Regras de escalabilidade

- se surgir mais de uma pagina, `Projetos` pode virar listagem dedicada
- se o numero de projetos aumentar, a home continua com no maximo 3 destaques
- se houver blog ou artigos, eles entram depois de `Habilidades`, nunca antes de `Projetos`
- qualquer nova secao precisa justificar seu papel no fluxo de conversao
