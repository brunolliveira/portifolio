# Wireframes

## Objetivo

Definir a posicao e a hierarquia dos elementos da home antes do refinamento visual.

## Convencoes

- wireframes em preto e branco
- blocos representam estrutura, nao estilo final
- textos sao resumidos para validar composicao e fluxo

## Desktop

### 1. Cabecalho + hero

```text
+--------------------------------------------------------------------------------------------------+
| LOGO                  Inicio   Sobre mim   Projetos   Habilidades   Contato                      |
+--------------------------------------------------------------------------------------------------+
| OLA, EU SOU                              |                                                      |
| SEU NOME                                |                  FOTO / RETRATO                      |
| Desenvolvedor iniciante                 |                                                      |
| Portfolio de Projetos                   |                                                      |
|                                         |                                                      |
| Texto curto de apresentacao             |                                                      |
| com foco profissional e proposta        |                                                      |
|                                         |                                                      |
| [ GitHub ] [ LinkedIn ] [ E-mail ] [ CV ]                                                      |
+--------------------------------------------------------------------------------------------------+
```

### 2. Projetos em destaque

```text
+--------------------------------------------------------------------------------------------------+
| Projetos em destaque                                                 Ver todos no GitHub         |
+--------------------------------------------------------------------------------------------------+
| [ imagem ]              | [ imagem ]              | [ imagem ]                                  |
| Titulo do projeto       | Titulo do projeto       | Titulo do projeto                           |
| Resumo curto            | Resumo curto            | Resumo curto                                |
| Tecnologias             | Tecnologias             | Tecnologias                                 |
| Aprendizados            | Aprendizados            | Aprendizados                                |
| Ver repositorio / demo  | Ver repositorio / demo  | Ver repositorio / demo                      |
+--------------------------------------------------------------------------------------------------+
```

### 3. Sobre mim

```text
+--------------------------------------------------------------------------------------------------+
| Sobre mim                                                                                        |
+--------------------------------------------------------------------------------------------------+
| Texto principal sobre carreira, momento atual, disciplina e objetivo.       | Foco              |
|                                                                              | Estudando agora   |
|                                                                              | Objetivo          |
+--------------------------------------------------------------------------------------------------+
```

### 4. Habilidades

```text
+--------------------------------------------------------------------------------------------------+
| Habilidades                                                                                      |
+--------------------------------------------------------------------------------------------------+
| Linguagens e tecnologias | Ferramentas | Conceitos | Em aprendizado                             |
| - HTML                   | - Git       | - API     | - React                                    |
| - CSS                    | - GitHub    | - CRUD    | - Node.js                                  |
| - JavaScript             | - VS Code   | - Logica  | - Testes                                   |
+--------------------------------------------------------------------------------------------------+
```

### 5. Projetos privados / estudos

```text
+--------------------------------------------------------------------------------------------------+
| Projetos privados / estudos                                                                      |
| Texto explicando que parte do trabalho ainda nao esta publico.                                   |
|                                                                                                  |
| [ Projeto 1 ]              [ Projeto 2 ]              [ Projeto 3 ]                              |
| Stack / status             Stack / status             Stack / status                             |
+--------------------------------------------------------------------------------------------------+
```

### 6. Contato + rodape

```text
+--------------------------------------------------------------------------------------------------+
| Vamos conversar?                                  | Ilustracao / apoio visual                    |
| Texto curto de convite                            |                                              |
|                                                                                                  |
| [ email ] [ linkedin ] [ github ] [ copiar email ]                                               |
+--------------------------------------------------------------------------------------------------+
| 2026 Seu Nome                                           GitHub   LinkedIn   E-mail               |
+--------------------------------------------------------------------------------------------------+
```

## Mobile

### 1. Estrutura geral empilhada

```text
+----------------------------------+
| LOGO                             |
| Inicio                           |
| Sobre mim                        |
| Projetos                         |
| Habilidades                      |
| Contato                          |
+----------------------------------+
| OLA, EU SOU                      |
| SEU NOME                         |
| Desenvolvedor iniciante          |
| Portfolio de Projetos            |
| Texto curto                      |
| [ GitHub ]                       |
| [ LinkedIn ]                     |
| [ E-mail ]                       |
| [ CV ]                           |
| [ FOTO ]                         |
+----------------------------------+
| Projetos em destaque             |
| [ card 1 ]                       |
| [ card 2 ]                       |
| [ card 3 ]                       |
+----------------------------------+
| Sobre mim                        |
| Texto                            |
| Foco                             |
| Estudando agora                  |
| Objetivo                         |
+----------------------------------+
| Habilidades                      |
| Linguagens                       |
| Ferramentas                      |
| Conceitos                        |
| Em aprendizado                   |
+----------------------------------+
| Projetos privados / estudos      |
| [ projeto ]                      |
| [ projeto ]                      |
| [ projeto ]                      |
+----------------------------------+
| Vamos conversar?                 |
| [ email ]                        |
| [ linkedin ]                     |
| [ github ]                       |
| [ copiar email ]                 |
+----------------------------------+
| Rodape                           |
+----------------------------------+
```

## Regras de composicao

- o hero deve expor nome, posicionamento e CTA sem depender do scroll
- projetos em destaque devem aparecer antes de qualquer bloco longo de historia pessoal
- `Sobre mim` precisa ter uma coluna principal e outra de reforco no desktop
- `Habilidades` deve privilegiar listas curtas e leitura imediata
- `Contato` deve encerrar a home com botoes claros e sem ambiguidade

## Itens que nao devem entrar no wireframe

- detalhes de cor
- icones finais
- sombras e efeitos decorativos
- textos finais longos
- microinteracoes de alta fidelidade
