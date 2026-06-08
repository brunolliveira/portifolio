# Responsividade

## Objetivo

Definir como a home deve se adaptar para celulares, tablets e computadores sem perder clareza, hierarquia e conversao.

## Breakpoints recomendados

| Faixa | Largura | Papel |
|---|---|---|
| Mobile | `0-767px` | leitura empilhada e toque |
| Tablet | `768-1023px` | transicao entre pilha e grade |
| Desktop | `1024-1439px` | composicao principal do layout |
| Wide | `1440px+` | respiracao maior sem aumentar demais a linha de leitura |

## Principios responsivos

- preservar a ordem de prioridade do conteudo
- reduzir complexidade antes de reduzir legibilidade
- manter CTA principal visivel cedo, mesmo em telas pequenas
- evitar comprimir duas colunas quando a leitura ficar apertada
- ajustar imagem, tipografia e espacamento em conjunto

## Header

### Desktop

- logo a esquerda
- menu horizontal a direita
- estado ativo sempre visivel

### Tablet

- menu ainda horizontal
- gaps menores
- largura controlada para nao quebrar cedo

### Mobile

- header compacto
- navegacao colapsada em menu drawer ou botao de menu
- anchors internas continuam sendo o padrao de navegacao
- cada alvo de toque deve ter no minimo `44px` de altura util

## Hero

### Desktop

- duas colunas
- texto a esquerda
- retrato a direita
- todos os CTAs principais dentro do primeiro viewport

### Tablet

- duas colunas ainda possiveis
- imagem menor e mais proxima do texto
- CTA pode quebrar em duas linhas

### Mobile

- layout em coluna unica
- texto primeiro
- imagem abaixo ou entre titulo e CTA, dependendo do teste visual
- titulo reduz, mas continua dominante
- descricao precisa continuar curta
- CTAs em pilha ou duas colunas equilibradas

## Projetos em destaque

### Desktop

- 3 colunas

### Tablet

- 2 colunas

### Mobile

- 1 coluna
- thumbnails continuam largas
- links de acao devem ficar faceis de tocar

## Sobre mim

### Desktop

- 2 colunas

### Tablet

- pode manter 2 colunas se a largura permitir

### Mobile

- coluna unica
- texto principal primeiro
- blocos de apoio abaixo, empilhados

## Habilidades

### Desktop

- 4 colunas

### Tablet

- 2 colunas

### Mobile

- 1 coluna
- cada grupo com espacamento suficiente para scan

## Projetos privados / estudos

### Desktop

- introducao + 3 blocos em linha

### Tablet

- painel ainda unico, mas com blocos quebrando para 2 ou 1 por linha

### Mobile

- coluna unica
- intro primeiro
- projetos abaixo, empilhados

## Contato

### Desktop

- 2 colunas com apoio visual ao lado

### Tablet

- ilustracao menor
- botoes podem quebrar em duas linhas

### Mobile

- coluna unica
- foco total nos canais de contato
- ilustracao reduzida ou removida se ocupar espaco valioso

## Tipografia responsiva

- usar `clamp()` para titulos principais
- limitar largura dos paragrafos em desktop
- nao descer corpo abaixo de `16px` em mobile
- reduzir peso visual pela escala, nao pela perda de contraste

## Espacamento responsivo

### Desktop

- secoes com `72-96px` de respiro vertical
- paineis com `24-32px` internos

### Tablet

- reduzir secoes para `64-72px`
- manter espaco suficiente entre grupos

### Mobile

- secoes com `48-64px`
- padding lateral de `16px`
- reduzir gaps internos antes de reduzir tipografia

## Imagens responsivas

- retrato do hero deve preservar rosto e olhar em todos os cortes
- thumbnails dos projetos devem manter proporcao consistente
- imagens nao devem virar miniaturas ilegiveis em mobile
- usar formatos otimizados e tamanhos adequados por viewport

## Prioridade de conteudo em telas pequenas

Manter sempre visivel cedo:

- nome
- posicionamento profissional
- CTA principal
- ao menos o inicio dos projetos

Pode perder protagonismo em mobile:

- elementos decorativos de fundo
- ilustracao secundaria de contato
- detalhes menos importantes de projetos privados

## Criterios de aceite responsivo

- nenhuma secao deve exigir zoom
- nenhum texto importante deve quebrar de forma estranha
- nenhum CTA deve ficar pequeno demais para toque
- o fluxo do visitante continua claro em mobile
- a home deve parecer desenhada para cada faixa, nao apenas encolhida
