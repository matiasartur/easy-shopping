# Easy Shopping

> ⚠️ **Projeto feito apenas para fins de estudo.** Não é um produto real: marcas, números, avaliações e textos exibidos na página são fictícios.

Landing page de um app de compras pelo celular. O projeto começou como um desafio do curso [DevClub](https://formacoes.devclub.com.br/) e foi refeito depois para praticar layout responsivo, animações com CSS e boas práticas de código.

## Prévia

<img src="docs/desktop.png" alt="Versão desktop da página" width="720" />

<img src="docs/mobile.png" alt="Versão mobile da página" width="300" />

## O que foi praticado

- Layout responsivo com CSS Grid, Flexbox e `clamp()`
- Ilustração em SVG feita do zero e animada com CSS
- Animações de entrada em cascata, parallax com o mouse e contadores animados
- Menu mobile acessível, com `aria-expanded` e fechamento pela tecla Esc
- Respeito à preferência de movimento reduzido (`prefers-reduced-motion`)

## Tecnologias

- HTML
- CSS
- JavaScript

## Como abrir

Não há dependências nem etapa de build. Basta clonar o repositório e abrir o `index.html` no navegador:

```bash
git clone https://github.com/matiasartur/easy-shopping.git
```

## Estrutura

```
.
├── index.html       página e ilustração em SVG
├── projeto.css      layout, textos, menu e animações da página
├── ilustracao.css   animações da ilustração
├── script.js        menu mobile, parallax e contadores
└── docs/            imagens usadas neste README
```
