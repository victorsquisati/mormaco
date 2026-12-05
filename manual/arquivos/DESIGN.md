---
name: Mormaço Arquitetura
description: Casas que respiram no litoral norte de Santa Catarina. Projeto conceito da Squisati Design.
colors:
  cal: "#EFE6D6"
  areia: "#DDCDB4"
  carvao: "#1D1B17"
  noite: "#12130F"
  mata: "#33402D"
  mata-clara: "#4E5E44"
  sol: "#E07A3A"
  sol-claro: "#EB8B4E"
  tinta-apoio: "#3D3830"
  tinta-suave: "#5A5247"
  cal-suave: "#B9B0A2"
typography:
  frase:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(64px, 12.5vw, 220px)"
    fontWeight: 300
    lineHeight: 0.84
    letterSpacing: "-0.045em"
  titulo:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(46px, 6.6vw, 112px)"
    fontWeight: 300
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  hora:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(72px, 10vw, 168px)"
    fontWeight: 300
    lineHeight: 0.82
    letterSpacing: "-0.05em"
  verbete:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(84px, 17vw, 300px)"
    fontWeight: 300
    lineHeight: 0.8
    letterSpacing: "-0.055em"
  manifesto:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(32px, 4vw, 66px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  subtitulo:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(28px, 2.8vw, 44px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  legenda:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 38px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  botao:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: 1.2
  texto:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  apoio:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  medida:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
  medida-miuda:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
  nota:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  rotulo:
    fontFamily: "Instrument Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.4
  logotipo:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    letterSpacing: "0.24em"
  logotipo-celular:
    fontFamily: "Funnel Display, Arial Narrow, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    letterSpacing: "0.24em"
rounded:
  nenhum: "0px"
  pilula: "999px"
spacing:
  margem: "max(5vw, 20px)"
  bloco: "clamp(96px, 9vw, 150px)"
  secao: "clamp(110px, 16vh, 200px)"
  coluna: "clamp(28px, 5vw, 80px)"
  campo: "34px"
components:
  botao-principal:
    backgroundColor: "{colors.sol}"
    textColor: "{colors.noite}"
    typography: "{typography.botao}"
    rounded: "{rounded.pilula}"
    padding: "16px 26px"
  botao-principal-hover:
    backgroundColor: "{colors.sol-claro}"
  chamada-topo:
    backgroundColor: "transparent"
    textColor: "{colors.cal}"
    rounded: "{rounded.pilula}"
    padding: "8px 16px"
  opcao:
    backgroundColor: "transparent"
    textColor: "{colors.cal}"
    rounded: "{rounded.pilula}"
    padding: "11px 18px"
  opcao-marcada:
    backgroundColor: "{colors.cal}"
    textColor: "{colors.noite}"
  campo:
    backgroundColor: "transparent"
    textColor: "{colors.cal}"
    rounded: "{rounded.nenhum}"
    padding: "10px 0"
---

# Design System: Mormaço Arquitetura

Regras do site (`site-3d/`) e do manual da marca (`manual/`). Tiradas do código que está no ar e das referências das pastas `referencias/`, `referencias-awwwards/` e `referencias-pedacos/`. A Mormaço é um projeto conceito: todo material leva o aviso.

## Overview

A ideia única é o **relógio de sol**. A marca é um bloco de cobogó: o quadrado é o bloco, o quarto de círculo vazado é o sol e a abertura do vento, a linha é a sombra que marca a hora. Tudo o que o escritório mostra acontece numa hora do dia, das 6h às 21h, e a página anda com o sol.

- **Clima:** calmo, preciso, solar e de poucas palavras. Casa de praia de alto padrão sem palavra de luxo.
- **Leitor:** casal de 50 a 60 anos do interior do PR e de SC, que constrói longe da obra e decide a dois, com calma. Lê no celular e no notebook.
- **O que a página faz:** mostra um dia na Casa Mirante, apresenta três casas, os dois sócios e o processo, e leva a uma conversa pelo WhatsApp com quatro respostas.
- **Uma regra acima das outras:** a foto é a prova. Texto, degradê e selo nunca cobrem a casa nem um rosto.

## Colors

Seis cores tiradas da casa. Não existe preto nem branco puro.

### Primary
- **Sol** `#E07A3A`: o sol das 18h. Só para o que importa: o botão principal, a hora ativa, um traço, o foco do teclado. No máximo 5% de qualquer tela. Nunca em texto pequeno sobre cal (2,4:1).

### Neutral
- **Cal** `#EFE6D6`: fundo claro e texto sobre escuro (15,1:1 sobre noite).
- **Areia** `#DDCDB4`: fundo de apoio, para separar seções claras sem mudar de clima.
- **Carvão** `#1D1B17`: texto sobre claro, logo e fundos escuros. Substitui o preto.
- **Noite** `#12130F`: fundo do site depois do filme, rodapé, foto noturna.
- **Mata** `#33402D`: placa de obra, uniforme e papelaria do paisagismo. No site, só na planta do formulário, onde clareia para `#4E5E44` por estar sobre noite.

### Named Rules
- **Proporção do dia:** cal 40, areia 20, carvão 18, noite 9, mata 8, sol 5.
- **Texto secundário** sobre noite é a cal com transparência (78 a 82%). Sobre claro são duas tintas: apoio `#3D3830` (parágrafos de apoio, em cal e em areia) e suave `#5A5247` (legendas e rótulos, só em cal). O mínimo aceito é 4,5:1; hoje o menor é 6,2:1.
- **Tom por seção:** `data-tom` troca a tinta do topo. Claro sobre foto escura, carvão sobre foto clara.

## Typography

Duas famílias e mais nenhuma: **Funnel Display** (a voz da casa) e **Instrument Sans** (a voz da conversa). Sem serifa, sem mono, sem itálico.

### Hierarchy
- **Frase** (Funnel 300, 64 a 220 px, entrelinha 0,84, −4,5%): uma por tela. Capa e página 404. Na capa do site ela divide a tela com o sol e vai de 64 a 168 px.
- **Hora** (Funnel 300, 72 a 168 px, 0,82, −5%): as horas do filme e os nomes das casas.
- **Verbete** (Funnel 300, 84 a 300 px, 0,8): a palavra mormaço, uma vez só.
- **Título** (Funnel 300, 46 a 112 px, 0,92, −3,5%): abre cada seção, no máximo 13 caracteres por linha.
- **Manifesto** (Funnel 400, 32 a 66 px, 1,06): a frase longa da ideia, 21 caracteres por linha.
- **Subtítulo** (Funnel 400, 28 a 44 px, 1,04): passos, gestos, nomes dos sócios.
- **Legenda** (Funnel 400, 24 a 38 px, 1,12): a frase logo abaixo da hora ou do nome da casa.
- **Botão** (Funnel 500, 20 px): o botão principal, no site e na página 404.
- **Texto** (Instrument 400, 17 px, 1,5): corpo, até 46 caracteres por linha. Apoio de seção em 19 px.
- **Medida** (Instrument 500, 13 a 16 px, algarismos tabulares): horas, áreas, cidades, legendas, rótulos de formulário.
- **Nota** (Instrument 400, 14 px): avisos, legendas longas e rodapé.
- **Logotipo** (Funnel 500, maiúsculas, +24%): só a palavra MORMAÇO. 21 px no topo, 18 px no celular.

### Named Rules
- **Ênfase vem do tamanho e do vazio**, não de negrito nem de itálico. Semibold (600) só dentro do texto corrido.
- **Nada abaixo de 13 px.** Texto de leitura nunca abaixo de 15 px. Vale dentro de desenho: cota, medida e nota aparecem com 13 px na tela em qualquer largura (o desenho escala, a letra não). Texto de peça em miniatura (papelaria, prancha, tela) é imagem, não leitura.
- **Número é medida:** `font-variant-numeric: tabular-nums` em horas, áreas e contadores.

## Layout

- **Margem lateral:** `max(5vw, 20px)`, igual dos dois lados, com a área segura do celular.
- **Unidade:** o bloco de cobogó, `clamp(96px, 9vw, 150px)`. A trama de fundo, o símbolo do topo e a planta usam múltiplos dele.
- **Ritmo vertical:** seções com `clamp(110px, 16vh, 200px)` em cima e embaixo; entre colunas, `clamp(28px, 5vw, 80px)`.
- **Composição:** título grande à esquerda, apoio pequeno à direita, alinhados pela base. Foto de casa sempre em tela cheia; texto no canto inferior esquerdo, onde a foto está vazia.
- **Celular (até 760 px):** uma coluna, mesma ordem. O topo guarda a marca e o botão de conversa. Altura das telas cheias em `100lvh` para a barra do Safari não cortar o degradê.
- **Largura do texto:** 21 a 46 caracteres. Nenhuma linha de leitura ocupa a largura inteira da tela.

## Elevation & Depth

Não há sombra de caixa nem cartão. A profundidade vem de três coisas:

- **A foto abre do canto:** `clip-path: circle()` a partir do canto inferior esquerdo, o mesmo quarto de círculo do símbolo.
- **Véu sob o texto:** degradê do fundo para transparente, só até 38% da altura no celular e sempre fora de rostos e da casa.
- **Trama de cobogó:** blocos a 4,5% de opacidade e uma mancha de sol a 15% que atravessa a seção com a rolagem. Só em seções escuras sem foto.

## Shapes

- **Canto vivo em tudo:** fotos, blocos, campos e faixas têm raio zero. O bloco de cobogó nunca tem canto redondo.
- **Pílula (999 px)** só no que se aperta: botão, chamada do topo, opções do formulário.
- **Quarto de círculo:** a única curva da marca. Aparece no símbolo, na abertura das fotos, nas opções marcadas e no arco do sol.
- **Linha:** 1 px, na cor do texto a 16% (divisores) ou cheia (abertura de bloco). Desenho técnico em 1,2 px.

## Components

- **Capa:** o bloco da marca, em carvão, cobre a tela; o sol vazado no canto de baixo mostra o filme (no site) ou a foto (no manual). O título fica sobre o bloco, em cal, do lado oposto ao sol. A rolagem abre o sol até a imagem tomar a tela inteira. A dica "Role e o sol abre" fica no canto, em cal suave.
- **Topo:** fixo, transparente sobre o filme e com faixa sólida nas seções de texto. Marca à esquerda, três destinos no centro, hora à direita. A marca fica parada; só a hora muda. No celular: marca, hora e o botão de conversa.
- **Botão principal:** pílula sol com texto noite, Funnel 500 de 20 px. Um por tela. Verbo que diz o que acontece: "Montar a mensagem", "Abrir no WhatsApp".
- **Chamada do topo:** pílula vazada na cor da tinta, 15 px.
- **Opção (rádio):** pílula vazada; marcada, enche de cal a partir do canto em 0,7 s. Área de toque mínima de 44 px.
- **Campo:** só a linha de baixo; no foco a linha vira sol. Rótulo sempre visível acima, exemplo no campo.
- **Planta do lote:** desenho que se completa com as respostas. Parte de um lote tracejado, nunca de um vazio.
- **Hora:** número grande em Funnel 300 com a frase logo abaixo. É o "rótulo" da marca: substitui etiqueta, selo e numeração de seção.
- **Rodapé:** a palavra MORMAÇO do tamanho da tela, endereço, contato, destinos e o aviso de projeto conceito. Fecha com a hora local.
- **Página 404:** uma frase na voz da casa e o caminho de volta. "Aqui não bate sol."

## Motion

- **A rolagem é o relógio:** o filme, a hora do topo, o arco do sol e as fotos leem a mesma posição. Nada toca sozinho além do filme parado.
- **Curva:** `cubic-bezier(.16, 1, .3, 1)` para entradas; `ease` de 0,3 a 0,6 s para cor e opacidade. Sem quique.
- **O que anda:** o sol da capa, o ponteiro da hora, a abertura das fotos, as palavras do manifesto, a mancha de sol.
- **O que nunca anda:** o bloco do símbolo, o logotipo, o texto de leitura.
- **Movimento reduzido:** os ciclos automáticos param; a rolagem continua comandando as cenas, e o manual tem um botão para ver tudo parado.

## Do's and Don'ts

- Use a hora como organizador: cada tela diz que horas são.
- Deixe a foto inteira; ponha o texto onde ela está vazia.
- Dê um dado técnico a cada frase sensorial: 2,4 m, duas faces, 16h.
- Não use cartão com borda, vidro fosco, sombra de caixa nem degradê decorativo.
- Não use etiqueta em maiúsculas espaçadas, numeração 01/02/03 nem selo.
- Não use terceira fonte, itálico ou negrito para destacar.
- Não escreva "exclusivo", "sofisticado", "premium", "sonho", "aconchegante" ou "projeto personalizado".
- Não ponha nada sobre rosto; pessoas só em retrato preto e branco ou de costas.
- Não gire nem redesenhe o bloco do símbolo; só o ponteiro anda, e só em tela.
