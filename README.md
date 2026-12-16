# Smooth Accordion

**O acordeon** é um componente de interface que se expande e recolhe verticalmente para mostrar ou esconder detalhes, muito usado para listas de tópicos ou especificações, perguntas frequentes (FAQ) ou menu vertical (agrupamento de links).

Essa **segunda versão** possui uma **transição suave** entre os estados de expandir e recolher. O efeito foi implementado por meio da manipulação do `min-height` do container de resposta em conjunto com o `overflow: hidden`, que oculta o conteúdo interno excedente quando o container reduz sua altura.

Com o objetivo de evitar poluição visual, este componente limita a abertura a um item por vez — ao expandir um novo, o anterior é recolhido automaticamente.


## 📍 Live Demo
Veja o projeto no seu navegador:

<a href="https://dcastrodev.github.io/smooth-accordion/"><strong>🔗 Click to View</strong></a>

## Tecnologias Utilizadas
- **HTML5**
- **CSS3**
- **JS**

## Funcionalidades 
- **Transição suave**
    - Conta com uma transição suave ao expandir e recolher o conteúdo, tornando a interação mais dinâmica e agradável para o usuário.
- **Flexibilidade**
    - O container de resposta suporta diferentes tipos de conteúdo além de texto simples, permitindo incluir listas, imagens e outros elementos HTML sem comprometer a animação ou o funcionamento do componente.
- **Interação**
    - Ao clicar em uma pergunta, o item se expande para exibir o conteúdo oculto e a seta gira para indicar a abertura.
    - Abrir um item recolhe automaticamente todos os outros.


## Layout Preview

### PC

<div align="center">
<img src="./src/image/smoothA.gif"  width="730"/>
</div>
<br>
<hr>
