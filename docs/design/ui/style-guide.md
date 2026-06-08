# Guia de estilo

## Objetivo

Definir o sistema visual principal do portfolio com base no mockup de referencia e no posicionamento desejado: limpo, profissional, leve e tecnico sem parecer generico.

## Tese visual

Portfolio pessoal com atmosfera clara, superficie suave, destaque em azul tecnico e tipografia forte o suficiente para passar confianca sem perder proximidade.

## Plano de conteudo visual

- hero: identidade, promessa profissional e CTA imediato
- prova: projetos com imagem, titulo, stack e links
- detalhe: contexto de carreira, habilidades e estudos
- CTA final: contato rapido com baixo atrito

## Tese de interacao

- entrada suave do hero e das secoes por scroll
- destaque claro de navegacao ativa
- hover curto e preciso em botoes, links e cards

## Personalidade da interface

- clara
- confiante
- organizada
- moderna
- objetiva

## Paleta de cores

### Cores principais

| Papel | Valor | Uso |
|---|---|---|
| Background | `#F8FAFD` | fundo geral da pagina |
| Surface | `#FFFFFF` | blocos principais e paineis |
| Surface Alt | `#EEF4FF` | apoios visuais, areas de destaque e fundos leves |
| Text | `#10203F` | titulos e texto de alta prioridade |
| Text Muted | `#53627F` | corpo secundario e detalhes |
| Accent | `#2F6BFF` | CTA principal, links ativos e destaques |
| Accent Strong | `#1F56DB` | hover e estado pressionado |
| Border Soft | `#DCE6FA` | bordas discretas e divisores |

### Cores de apoio

| Papel | Valor | Uso |
|---|---|---|
| Shadow Cool | `rgba(31, 55, 112, 0.08)` | profundidade leve |
| Shadow Strong | `rgba(31, 55, 112, 0.14)` | botoes principais e paineis importantes |
| Success Accent | `#2E9E6F` | status positivo eventual |
| Warning Accent | `#E2A53B` | status de estudo ou em andamento |

## Regras de uso da cor

- usar `Accent` como unica cor forte dominante
- manter o fundo principal sempre claro
- reservar `Accent Strong` para interacao, nao para texto longo
- limitar blocos de alto contraste para CTAs e pontos de decisao
- evitar multiplas cores de destaque competindo com o azul principal

## Tipografia

### Fontes

| Papel | Fonte | Uso |
|---|---|---|
| Titulos | `Sora` | hero, titulos de secao, destaques curtos |
| Corpo | `Manrope` | paragrafos, listas, labels e botoes |

### Pesos

| Elemento | Peso |
|---|---|
| Hero title | `700` |
| Titulo de secao | `600` ou `700` |
| Corpo principal | `400` |
| Labels e botoes | `600` ou `700` |

### Escala tipografica recomendada

| Elemento | Desktop | Tablet | Mobile |
|---|---|---|---|
| Hero title | `64-80px` | `52-64px` | `40-48px` |
| Hero subtitle | `30-36px` | `26-30px` | `22-26px` |
| Titulo de secao | `36-44px` | `30-36px` | `26-30px` |
| Titulo de card | `22-24px` | `20-22px` | `18-20px` |
| Corpo | `18px` | `17px` | `16px` |
| Meta / labels | `14-15px` | `14px` | `13-14px` |

## Layout e espacamento

### Container

- largura maxima do conteudo: `1160px`
- respiro horizontal desktop: `32px`
- respiro horizontal mobile: `16px`

### Ritmo vertical

| Elemento | Valor |
|---|---|
| espaco entre secoes principais | `72-96px` |
| espaco interno de paineis | `24-32px` |
| gap entre cards | `24px` |
| gap entre texto e CTA no hero | `24-32px` |

### Raios

| Elemento | Valor |
|---|---|
| botoes pequenos | `999px` |
| cards e paineis | `20px` |
| blocos maiores | `28-32px` |
| contorno da foto do hero | organico, nao totalmente circular rigido |

## Superficies e profundidade

- usar paineis claros com borda suave e sombra muito contida
- preferir contraste por espacamento e hierarquia antes de aumentar sombra
- evitar empilhar muitos containers dentro de containers
- o hero deve parecer arejado, nao encaixotado

## Botoes

### Botao primario

Uso:
CTA principal como `GitHub` ou acao de maior prioridade.

Especificacao:

- fundo `#2F6BFF`
- texto branco
- altura minima `48px`
- padding horizontal `18-22px`
- peso `700`
- hover com `#1F56DB`
- sombra discreta azulada

### Botao secundario

Uso:
links de apoio como `LinkedIn`, `E-mail` e `Baixar CV`.

Especificacao:

- fundo branco ou branco translucido
- borda `#DCE6FA`
- texto `#10203F`
- mesma altura do botao primario
- hover com leve elevacao e fundo `#F4F7FF`

### Link de texto

Uso:
`Ver todos no GitHub`, `Ver repositorio`, `Ver demo`.

Especificacao:

- cor `#2F6BFF`
- peso `700`
- sem sublinhado fixo
- reforco no hover por deslocamento pequeno ou sublinhado animado

## Estilo de cards e blocos

- projetos: imagem no topo, texto abaixo, borda suave, sombra leve
- destaques laterais de `Sobre mim`: bloco simples com titulo e uma frase
- habilidades: blocos mais neutros, menos chamativos que projetos
- contato: painel largo com CTA e ilustracao de apoio

## Movimento

- reveal vertical curto com baixa distancia
- hover de botoes com deslocamento maximo de `1-2px`
- navegacao com estado ativo persistente e transicao suave

## Acessibilidade visual

- manter contraste alto entre `Text` e `Background`
- garantir estados de foco visiveis em todos os links e botoes
- evitar texto azul claro sobre fundo branco
- nao depender so de cor para indicar navegacao ativa

## Anti-padroes a evitar

- gradientes pesados
- excesso de sombras
- mais de uma cor de destaque dominante
- icones decorativos sem funcao de leitura
- blocos escuros grandes que fujam do mockup base
