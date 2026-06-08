# Design de alta fidelidade

## Objetivo

Especificar a composicao visual final da home com o look real do site, baseada no mockup de referencia e refinada para uma implementacao consistente.

## Visao geral da tela

### Composicao-base

- fundo claro com halo azul muito suave nas areas superiores e entre secoes
- container central com bastante respiro lateral
- cabecalho fino e aderente ao topo
- hero em duas colunas com texto dominante e retrato como ancora visual
- secoes seguintes em leitura linear, com contraste por ritmo e nao por excesso de caixas

### Sensacao desejada

- confianca
- clareza
- proximidade profissional
- acabamento limpo

## Tela final desktop

### 1. Header

Composicao:

- logo pessoal pequena a esquerda
- nome ao lado da marca
- menu horizontal a direita
- linha divisoria sutil abaixo

Look:

- altura aproximada de `72-80px`
- fundo translucido claro em scroll
- item ativo do menu em azul com sublinhado ou borda inferior fina

### 2. Hero

Composicao:

- coluna esquerda com eyebrow, nome, subtitulo, descricao e fila de CTAs
- coluna direita com retrato principal sobre fundo de forma organica

Look:

- `Seu Nome` e o elemento tipografico mais forte da pagina
- subtitulo em duas partes: cargo em azul e complemento em texto escuro
- descricao com largura contida para leitura rapida
- retrato em recorte limpo, com area respirando ao redor
- elementos decorativos ao redor da foto devem ser muito leves

Comportamento visual:

- nome e subtitulo entram primeiro
- CTAs aparecem logo abaixo, ainda dentro do primeiro viewport
- imagem deve parecer real e calorosa, nao corporativa demais

### 3. Projetos em destaque

Composicao:

- titulo de secao a esquerda
- link `Ver todos no GitHub` a direita
- grade de 3 projetos

Look:

- cada projeto ocupa um card com thumbnail larga
- a imagem do projeto precisa parecer capturada de um caso real
- titulos dos projetos devem ser curtos
- stack e aprendizados aparecem como texto de apoio, nao como etiquetas chamativas

Hierarquia:

- imagem
- titulo
- descricao
- tecnologias / aprendizados
- links

### 4. Sobre mim

Composicao:

- coluna principal com 2 a 3 paragrafos curtos
- coluna secundaria com 3 blocos: `Foco`, `Estudando agora`, `Objetivo`

Look:

- esta secao precisa respirar mais que a grade de projetos
- a coluna lateral nao deve competir com o texto principal
- os blocos laterais funcionam como notas de reforco

### 5. Habilidades

Composicao:

- titulo de secao
- grade de 4 colunas no desktop

Look:

- listas simples, com pouca decoracao
- cada grupo precisa parecer organizado, nao promocional
- a area pode usar iconografia minima ou apenas titulos fortes

### 6. Projetos privados / estudos

Composicao:

- painel horizontal com introducao a esquerda
- 3 mini-blocos de projeto a direita

Look:

- painel unico com fundo muito claro
- cards internos menos dominantes que os projetos publicos
- tom de continuidade e evolucao, nao de segredo ou bloqueio

### 7. Contato

Composicao:

- texto e CTAs a esquerda
- ilustracao linear ou apoio visual a direita

Look:

- deve encerrar a pagina com ar leve e convidativo
- os canais precisam estar muito claros
- ilustracao funciona como fecho visual, nao como protagonista

### 8. Footer

Composicao:

- copyright a esquerda
- links simples a direita

Look:

- faixa discreta, com pouco peso visual

## Tela final tablet

- header continua horizontal, mas com menos espacamento
- hero passa a ter texto dominante e imagem reduzida
- projetos em destaque podem quebrar para 2 colunas
- habilidades quebram para 2 colunas
- secoes laterais se aproximam de uma composicao vertical

## Tela final mobile

- header vira barra compacta com menu colapsado
- hero empilha conteudo e imagem
- botoes viram pilha ou grupos de duas colunas conforme largura real
- projetos ficam em coluna unica
- `Sobre mim` e `Contato` viram composicoes totalmente verticais
- ilustracao final pode reduzir bastante ou ser omitida se prejudicar foco

## Hierarquia visual por prioridade

### Nivel 1

- nome
- posicionamento profissional
- retrato do hero
- CTA principal

### Nivel 2

- projetos em destaque
- titulos de secao
- links para repositorio e demo

### Nivel 3

- detalhes de stack
- notas de aprendizado
- projetos privados
- links do rodape

## Regras de fidelidade

- a tela precisa continuar reconhecivel em relacao ao mockup enviado
- o refinamento deve melhorar composicao e clareza, nao mudar a estrutura base
- o hero nao deve virar dashboard, mosaico ou vitrine de cards
- se um efeito decorativo chamar mais atencao que nome, foto ou projetos, ele deve ser reduzido

## Entrega visual esperada na implementacao

Quando a home for implementada, ela deve transmitir estas caracteristicas:

- leitura clara em menos de 10 segundos
- um primeiro viewport forte e equilibrado
- prova visual real por meio dos projetos
- fechamento com CTA facil e sem friccao
