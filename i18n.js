// pt-BR / EN. English is the page as written; for pt-BR the DOM is translated as it's made.
// The prose (About, Theory, Guidance) is in i18n-prose.js: keep it in step when the English changes.
// Colour names stay as they are. index.html calls window.T() where it reads translated text back.
(() => {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  const pt = (saved ?? navigator.language).toLowerCase().startsWith("pt");

  const style = "background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer";
  const toggle = Object.assign(document.createElement("button"), { type: "button", className: "lang-switch", textContent: pt ? "EN" : "PT", title: pt ? "English" : "Português (Brasil)", lang: pt ? "en" : "pt-BR" });
  toggle.setAttribute("aria-label", toggle.title);
  toggle.style.cssText = style;
  toggle.onclick = () => { try { localStorage.setItem("lang", pt ? "en" : "pt"); } catch {} location.reload(); };
  document.querySelector(".theme-switch").before(toggle);
  if (!pt) return;
  document.documentElement.lang = "pt-BR";

  const EXACT = {
    "| A Dictionary of Color Combinations": "| Um Dicionário de Combinações de Cores",
    "A Dictionary of Color Combinations": "Um Dicionário de Combinações de Cores",
    "Wada colours": "Cores de Wada", "Colour systems": "Sistemas de cor", "Colour system": "Sistema de cor", "Combinations": "Combinações", "Seasons": "Estações", "Create": "Criar", "About": "Sobre",
    "Colour theory": "Teoria das cores", "Guidance": "Orientações", "Colours": "Cores", "Combination": "Combinação",
    "Colours layout": "Disposição das cores", "Number of colours": "Número de cores", "Month": "Mês", "Dark theme": "Tema escuro", "Light theme": "Tema claro",
    "Grid": "Grade", "Rows": "Linhas", "Cards": "Cartões", "All": "Todas", "System": "Sistema",
    "Jan": "Jan", "Feb": "Fev", "Mar": "Mar", "Apr": "Abr", "May": "Mai", "Jun": "Jun", "Jul": "Jul", "Aug": "Ago", "Sep": "Set", "Oct": "Out", "Nov": "Nov", "Dec": "Dez",
    "January": "Janeiro", "February": "Fevereiro", "March": "Março", "April": "Abril", "June": "Junho", "July": "Julho", "August": "Agosto", "September": "Setembro", "October": "Outubro", "November": "Novembro", "December": "Dezembro",
    "Reds & magentas": "Vermelhos e magentas", "Yellows & oranges": "Amarelos e laranjas", "Greens & yellow-greens": "Verdes e verde-amarelados", "Blues & teals": "Azuis e azul-petróleo", "Purples & violets": "Roxos e violetas", "Neutrals": "Neutros",
    "Your combinations": "Suas combinações", "saved in this browser": "salvas neste navegador", "Undo": "Desfazer", "Open in Create": "Abrir em Criar",
    "Two-colour combinations": "Combinações de duas cores", "Three-colour combinations": "Combinações de três cores", "Four-colour combinations": "Combinações de quatro cores",
    "Pick from": "Escolher de", "New colours": "Cores novas", "Clear": "Limpar", "Save": "Salvar", "Saved": "Salva", "Copy link": "Copiar link", "Copied": "Copiado", "Copy CSS colour": "Copiar cor CSS",
    "Forget the new colours that aren't in the combination": "Esquecer as cores novas que não estão na combinação",
    "Edit in Create": "Editar em Criar", "No such combination.": "Essa combinação não existe.", "No such combination": "Essa combinação não existe",
    "Direction": "Direção", "Row": "Linha", "Column": "Coluna", "Shape": "Forma", "Main": "Principal", "None": "Nenhuma", "Auto": "Auto", "Reset": "Restaurar",
    "In a row": "Em linha", "In a column": "Em coluna", "In a line": "Em fila", "A cross (3 colours)": "Uma cruz (3 cores)", "A cross (4 colours)": "Uma cruz (4 cores)",
    "One, then two (3 colours)": "Uma, depois duas (3 cores)", "Two, then one (3 colours)": "Duas, depois uma (3 cores)",
    "On a ground: one colour the ground, the others small on it": "Sobre um fundo: uma cor é o fundo, as outras pequenas sobre ela",
    "No main colour": "Sem cor principal", "The weakest colour, by Wada's rule: weak tones on large areas, strong ones on small": "A cor mais fraca, pela regra de Wada: tons fracos em áreas grandes, fortes em pequenas",
    "Every switch back to its default": "Voltar todos os controles ao padrão",
    "Your combination is this one": "Sua combinação é esta", "Use it here, in place of your combination": "Usar aqui, no lugar da sua combinação",
    "Pick a colour to replace it, or select another to swap them.": "Escolha uma cor para substituí-la, ou selecione outra para trocar as duas.",
    "New colours aren't in the book.": "Cores novas não estão no livro.", "New colours aren't in the book, and Wada's here aren't together in it.": "Cores novas não estão no livro, e as de Wada aqui não aparecem juntas nele.",
    "Not together in the book.": "Não aparecem juntas no livro.", "Wada's colours here, together in the book:": "As cores de Wada daqui, juntas no livro:", "Together in the book:": "Juntas no livro:", "Seasons:": "Estações:",
    "With both": "Com as duas",
    "Saved in Combinations, under Your combinations (in this browser).": "Salva em Combinações, em Suas combinações (neste navegador).", "Click to remove it.": "Clique para remover.",
    "Save it in Combinations, under Your combinations (in this browser).": "Salvar em Combinações, em Suas combinações (neste navegador).", "Pick at least 2 colours to save them.": "Escolha pelo menos 2 cores para salvá-las.",
    "From Volume 2": "Do Volume 2", "Not in Wada's palette": "Fora da paleta de Wada", "Serve this folder over HTTP, e.g.": "Sirva esta pasta por HTTP, ex.:",
    "(tōshoku)": "(tōshoku)",
    // colour systems
    "Wheel": "Roda", "Flat": "Plano", "Screen": "Tela", "Print": "Impressão", "Space": "Espaço", "Background": "Fundo", "Strength": "Força", "Wada's": "De Wada", "Labels": "Rótulos", "Slice": "Corte", "Cut": "Recorte", "View": "Vista", "Range": "Gama",
    "Cell colour": "Cor da célula", "Wheel colour": "Cor da roda", "Slice colour": "Cor do corte", "Solid colour": "Cor do sólido",
    "Lightness, from white to black": "Luminosidade, do branco ao preto", "Level, from white to black": "Nível, do branco ao preto", "Value, from N9 (light) to N1 (dark)": "Valor, de N9 (claro) a N1 (escuro)", "Lightness, from 9.5 (light) to 1.5 (dark)": "Luminosidade, de 9,5 (claro) a 1,5 (escuro)",
    "Pages: the hue on the right, the opposite hue on the left": "Páginas: o matiz à direita, o oposto à esquerda", "Pages: the hue on the right, its complement on the left": "Páginas: o matiz à direita, seu complementar à esquerda",
    "A level of Ostwald's colour solid": "Um nível do sólido de cores de Ostwald",
    "Slice across the axis: one lightness, seen from above": "Corte transversal ao eixo: uma luminosidade, vista de cima", "Slice through the axis: a hue's page and the opposite hue's, back to back": "Corte pelo eixo: a página de um matiz e a do oposto, costas com costas",
    "Slice across the axis, one value, seen from above": "Corte transversal ao eixo, um valor, visto de cima", "Slice across the axis, one lightness, seen from above": "Corte transversal ao eixo, uma luminosidade, vista de cima", "Slice across the axis, one level seen from above": "Corte transversal ao eixo, um nível visto de cima",
    "Slice through the axis, a hue's page and the opposite hue's, back to back": "Corte pelo eixo, a página de um matiz e a do oposto, costas com costas", "Slice through the axis, a hue's page and its complement's back to back": "Corte pelo eixo, a página de um matiz e a do complementar, costas com costas",
    "Cut from the top: the lower part stays": "Recorte por cima: fica a parte de baixo", "Cut from the bottom: the upper part stays": "Recorte por baixo: fica a parte de cima", "Cut from the top, the lower part stays": "Recorte por cima, fica a parte de baixo", "Cut from the bottom, the upper part stays": "Recorte por baixo, fica a parte de cima",
    "Ostwald's colours all print, so there's no range to choose": "Todas as cores de Ostwald imprimem, então não há gama a escolher", "Ostwald's real space is already regular, so there's no other to choose": "O espaço real de Ostwald já é regular, então não há outro a escolher",
    "Real space. Each colour at its own distance from the greys, inside the solid's true outline": "Espaço real. Cada cor à sua distância dos cinzas, dentro do contorno verdadeiro do sólido",
    "Normalised space. Every hue stretched to the same reach, each colour at its share of the way to its hue's edge": "Espaço normalizado. Todos os matizes esticados até o mesmo alcance, cada cor na sua fração do caminho até a borda do matiz",
    "Smooth background. The system's colours continuous between its own, the pointer showing the colour exactly under it": "Fundo contínuo. As cores do sistema contínuas entre as próprias, com o ponteiro mostrando a cor exatamente sob ele",
    "Grid. Each cell filled with the system's own colour, its border drawn, the pointer showing that cell's colour": "Grade. Cada célula preenchida com a cor do sistema, com borda, e o ponteiro mostrando a cor da célula",
    "Grid and dot. Each cell outlined, with a dot of its own colour in the middle": "Grade e ponto. Cada célula contornada, com um ponto da sua cor no meio",
    "Dots. Only a dot of each cell's own colour": "Pontos. Só um ponto da cor de cada célula",
    "No background. Only Wada's colours, in the solid's outline where the space is real": "Sem fundo. Só as cores de Wada, no contorno do sólido onde o espaço é real",
    "Smooth walls. The pages as walls with gaps between, their edges smooth, their cells in the system's own colours": "Paredes lisas. As páginas como paredes com vãos entre elas, bordas suaves, células nas cores do sistema",
    "Smooth solid. The whole solid in continuous colour, peeled by strength with the upright line beside it, cut by lightness, and opened by clicking a hue's name": "Sólido contínuo. O sólido inteiro em cor contínua, descascado por força com a linha vertical ao lado, recortado por luminosidade e aberto ao clicar no nome de um matiz",
    "Background at full strength": "Fundo com força total", "Background faded, so that Wada's colours stand out": "Fundo esmaecido, para as cores de Wada se destacarem",
    "Wada's colours on the grid. Each fills its piece of its cell": "Cores de Wada na grade. Cada uma preenche seu pedaço da célula", "Wada's colours as dots, each at its own place (in 3D, balls)": "Cores de Wada como pontos, cada uma no seu lugar (em 3D, bolas)", "Wada's colours hidden": "Cores de Wada ocultas",
    "Labels shown. The pages' names and dots round the solid, each hiding or showing its page": "Rótulos visíveis. Nomes e pontos das páginas em volta do sólido, cada um ocultando ou mostrando a sua", "Labels hidden. The solid alone": "Rótulos ocultos. Só o sólido",
    "Peel, by strength": "Descascar, por força", "Peel the solid by strength: drag along the strip, or use the arrow keys": "Descasque o sólido por força: arraste pela faixa ou use as setas", "Not peeled, the whole solid": "Sem descascar, o sólido inteiro",
    "The slices of the solid shown": "As fatias do sólido exibidas", "The slices shown, from": "Fatias exibidas, de", "The slices shown, to": "Fatias exibidas, até", "None shown": "Nenhuma exibida",
    "The slices shown: drag a pointer to take slices out or put them back, drag the solid round to turn the cut, or click a slice": "Fatias exibidas: arraste um ponteiro para tirar ou repor fatias, arraste o sólido para girar o recorte ou clique numa fatia",
    "The renotation's colour (1943)": "A cor da renotação (1943)", "PCCS's colour, from the renotation": "Cor do PCCS, a partir da renotação", "Between the system's own colours": "Entre as cores do próprio sistema",
    "The tone map is a diagram, with no space to choose": "O mapa de tons é um diagrama, sem espaço a escolher",
    "Back to all the tones": "Voltar a todos os tons", "Back to all the tones (Escape)": "Voltar a todos os tons (Esc)", "All tones": "Todos os tons", "PCCS's tones, each a ring of its 24 hues, and the greys' tones": "Os tons do PCCS, cada um um anel dos seus 24 matizes, e os tons de cinza",
    "The tones, each a ring of the hues, across by saturation and up by lightness, the greys' on the left": "Os tons, cada um um anel de matizes, na horizontal por saturação e na vertical por luminosidade, com os cinzas à esquerda",
    "Ostwald's colours by hue and colour content, every level at once": "Cores de Ostwald por matiz e conteúdo de cor, todos os níveis de uma vez",
    "OKLCH's colour wheel: hue round, chroma out, lightness left out": "Roda de cores OKLCH: matiz em volta, croma para fora, sem a luminosidade",
    "Ostwald, interpolated": "Ostwald, interpolado",
  };
  // Hue and tone names of the colour systems: only on their own controls and labels (several are colour names too).
  const HUES = {
    "red": "vermelho", "orange": "laranja", "yellow": "amarelo", "green": "verde", "blue": "azul", "violet": "violeta", "purple": "roxo", "ultramarine": "ultramarino", "ice blue": "azul-gelo", "sea green": "verde-mar", "leaf green": "verde-folha", "cyan": "ciano", "magenta": "magenta",
    "purplish red": "vermelho arroxeado", "yellowish red": "vermelho amarelado", "reddish orange": "laranja avermelhado", "yellowish orange": "laranja amarelado", "reddish yellow": "amarelo avermelhado", "greenish yellow": "amarelo esverdeado", "yellow green": "verde-amarelo", "yellowish green": "verde amarelado", "bluish green": "verde azulado", "blue green": "verde-azul", "greenish blue": "azul esverdeado", "purplish blue": "azul arroxeado", "bluish purple": "roxo azulado", "reddish purple": "roxo avermelhado", "red purple": "vermelho-roxo",
    "yellow-red": "amarelo-vermelho", "green-yellow": "verde-amarelo", "blue-green": "azul-verde", "purple-blue": "roxo-azul", "red-purple": "vermelho-roxo",
  };
  const TONES = { "pale": "pálido", "light grayish": "acinzentado claro", "grayish": "acinzentado", "dark grayish": "acinzentado escuro", "light": "claro", "soft": "suave", "dull": "apagado", "dark": "escuro", "bright": "brilhante", "strong": "forte", "deep": "profundo", "vivid": "vívido", "white": "branco", "light gray": "cinza claro", "medium gray": "cinza médio", "dark gray": "cinza escuro", "black": "preto" };
  const match = (map, s) => { const t = map[s.toLowerCase()]; return t && (s[0] === s[0].toUpperCase() ? t[0].toUpperCase() + t.slice(1) : t); };
  const MONTH = (m) => EXACT[m] ?? m;

  // Hue names and ranges inside a caption: "hue 0–15° to Red and Green".
  const hueList = (l) => l.split(/(, | and | to )/).map((x) => ({ " and ": " e ", " to ": " a " })[x] ?? match(HUES, x) ?? x.replace(/^hue /i, "matiz ")).join("");
  const LEVEL = { level: "um nível", value: "um valor", lightness: "uma luminosidade" };
  const RULES = [
    [/^(.+?)'s colour solid in 3D, cut at the level chosen\.?$/, (s) => `Sólido de cores ${s} em 3D, cortado no nível escolhido.`],
    [/^The whole solid, its (\d+) pages(?: of hue)? round the greys, cut at (?:a|the) (level|value|lightness)\.?$/, (n, l) => `O sólido inteiro, com ${n} páginas em volta dos cinzas, cortado em ${LEVEL[l]}`],
    [/^(.+?)'s colour solid in 3D, its pages of hue as walls, cut at the (level|value|lightness) chosen\.?$/, (s) => `Sólido de cores ${s} em 3D, com as páginas de matiz como paredes, cortado no nível escolhido.`],
    [/^Drag, or use the arrow keys, to turn it\.?$/, () => "Arraste ou use as setas para girar."],
    [/^(.+?)'s solid, its pages of hue as walls, cut at a (lightness|value|level); drag to turn it$/, (s, l) => `Sólido ${s}, com as páginas de matiz como paredes, cortado em ${LEVEL[l]}; arraste para girar`],
    [/^(.+?)'s colour solid seen from above: every colour by hue and (chroma|saturation), its (value|lightness) left out$/, (s, c, l) => `Sólido de cores ${s} visto de cima: cada cor por matiz e ${c === "chroma" ? "croma" : "saturação"}, sem ${l === "value" ? "o valor" : "a luminosidade"}`],
    [/^A (value|lightness) of (.+?)'s colour solid: (.+)$/, (l, s, w) => `${l === "value" ? "Um valor" : "Uma luminosidade"} do sólido de cores ${s}: ${T(w)}`],
    [/^A slice of (.+?)'s solid, across its axis \(one (lightness|value)\) or through it \(two opposite hues' pages\), or its tones$/, (s, l) => `Um corte do sólido ${s}, transversal ao eixo (${LEVEL[l]}) ou através dele (as páginas de dois matizes opostos), ou seus tons`],
    [/^(lightness|value) (\S+), grey (\S+) at the centre$/i, (l, v, g) => `${l.toLowerCase() === "value" ? "valor" : "luminosidade"} ${v}, cinza ${g} no centro`],
    [/^White, lightness (\S+) to (\S+)$/i, (a, b) => `branco, luminosidade ${a} a ${b}`],
    [/^(.+)'s page$/, (h) => `Página: ${hueList(h)}`],
    [/^(2D|3D|Flat|Screen|Print)([.:]) (.+)$/, (p, sep, rest) => `${{ Flat: "Plano", Screen: "Tela", Print: "Impressão" }[p] ?? p}${sep} ${T(rest[0].toUpperCase() + rest.slice(1))}`],
    [/^(Colours|Combinations|Seasons) (\d+)$/, (w, n) => `${EXACT[w]} ${n}`],
    [/^A slice of (?:the solid|(.+?)'s solid), across its axis \(one (level|value|lightness)\) or through it \(.+\)$/, (s, l) => `Um corte do sólido${s ? ` ${s}` : ""}, transversal ao eixo (${{ level: "um nível", value: "um valor", lightness: "uma luminosidade" }[l]}) ou através dele (as páginas de dois matizes opostos)`],
    [/^The (?:widest screens' colours|system's colours the widest screens show) \((Rec\. \d+)\).*$/, (r) => `As cores que as telas mais amplas mostram (${r}); uma tela que mostra menos corta o resto`],
    [/^The (?:press's colours|system's colours the press prints) \(Japan Color 2011 Coated\), as Wada's colours were printed$/, () => "As cores que a gráfica imprime (Japan Color 2011 Coated), como as cores de Wada foram impressas"],
    [/^The whole solid, its (\d+) pages round the greys, cut at a level$/, (n) => `O sólido inteiro, com ${n} páginas em volta dos cinzas, cortado num nível`],
    [/^Drag to turn it\.?$/, () => "Arraste para girar"],
    [/^(.+?) \| Wada Sanzō$/, (a) => `${T(a)} | Wada Sanzō`],
    [/^Wada Sanzō \| (.+)$/, (a) => `Wada Sanzō | ${T(a)}`],
    [/^Seasonal combination (\d+)$/i, (n) => `Combinação sazonal ${n}`],
    [/^Your combination (\d+)$/, (n) => `Sua combinação ${n}`],
    [/^Combination (\d+)$/, (n) => `Combinação ${n}`],
    [/^Undo removing combination (\d+)$/, (n) => `Desfazer a remoção da combinação ${n}`],
    [/^Remove your combination (\d+)$/, (n) => `Remover sua combinação ${n}`],
    [/^Use (seasonal )?combination (\d+) in place of yours$/, (s, n) => `Usar a combinação ${s ? "sazonal " : ""}${n} no lugar da sua`],
    [/^In place of your combination: (.+?)\.?$/, (a) => `No lugar da sua combinação: ${T(a)}.`],
    [/^In the book: (\d+) combinations? with (this colour|these colours)\.$/, (n, w) => `No livro: ${n} ${n === "1" ? "combinação" : "combinações"} com ${w === "this colour" ? "esta cor" : "estas cores"}.`],
    [/^In (\d+) (seasonal )?combinations?$/, (n, s) => `Em ${n} ${n === "1" ? "combinação" : "combinações"}${s ? (n === "1" ? " sazonal" : " sazonais") : ""}`],
    [/^With all (\d+)$/, (n) => `Com todas as ${n}`],
    [/^With (\d+) of them$/, (n) => `Com ${n} delas`],
    [/^With (.+)$/, (a) => `Com ${a}`],
    [/^Pick 2 to (\d+) colours\.$/, (n) => `Escolha de 2 a ${n} cores.`],
    [/^Printed as (.+)$/, (a) => `Impresso como ${a}`],
    [/^No (seasonal )?combination shares a colour with this one\.$/, (s) => `Nenhuma combinação ${s ? "sazonal " : ""}compartilha cor com esta.`],
    [/^Couldn't load the colour data(.*)\.$/, (a) => `Não foi possível carregar os dados de cor${a}.`],
    [/^Couldn't load (.+)$/, (a) => `Não foi possível carregar ${a}`],
    [/^(.+) as the main colour$/, (a) => `${a} como cor principal`],
    [/^(.+), colour (\d+) of the combination: take (.*)$/, (a, n, r) => `${a}, cor ${n} da combinação: retirar ${r.replace(/^it out$/, "")}`.trim()],
    [/^Not one of Wada's colours: the (.+) system's own colour for this cell, so its CMYK is an estimate\.$/, (a) => `Não é uma cor de Wada: é a cor do próprio sistema ${a} para esta célula, então o CMYK é uma estimativa.`],
    [/^Not one of Wada's colours: (.+?)(, so its CMYK is an estimate)?\.$/, (a, c) => `Não é uma cor de Wada: ${T(a)}${c ? ", então o CMYK é uma estimativa" : ""}.`],
    [/^Colour atlas \(1935\), Plate 8: (tint|full colour|shade) of (.+?),$/, (t, h) => `Atlas de cores (1935), Prancha 8: ${{ tint: "tinta", "full colour": "cor plena", shade: "sombra" }[t]} de ${match(HUES, h) ?? h},`],
    [/^(Colour atlas .*)$/, (a) => a.replace("Colour atlas (1935), Plate 8:", "Atlas de cores (1935), Prancha 8:")],
    [/^Tone: (.+?), (\S+)$/, (t, c) => `Tom: ${match(TONES, t) ?? t}, ${c}`],
    [/^Measured: (.+)$/, (a) => `Medido: ${a}`],
    [/^Nearest: (.+)$/, (a) => `Mais próxima: ${a}`],
    [/^Interpolated between the system's own colours\.$/, () => "Interpolada entre as cores do próprio sistema."],
    [/^The nearest is (.+?)\.?$/, (a) => `A mais próxima é ${a}.`],
    [/^(Previous|Next) tone: (.+) \((.+)\)$/, (d, t, c) => `Tom ${d === "Next" ? "seguinte" : "anterior"}: ${match(TONES, t) ?? t} (${c})`],
    [/^PCCS's tone (.+) \((.+)\), (its greys|a ring of its 24 hues)$/, (t, c, w) => `Tom ${match(TONES, t) ?? t} do PCCS (${c}), ${w === "its greys" ? "seus cinzas" : "um anel dos seus 24 matizes"}`],
    [/^(.+) \(([^)]+)\): the greys of lightness (.+)$/, (t, c, v) => `${match(TONES, t) ?? t} (${c}): os cinzas de luminosidade ${v.replace(" to ", " a ")}`],
    [/^(.+) \(([^)]+)\): its 24 hues, as round the disc$/, (t, c) => `${match(TONES, t) ?? t} (${c}): seus 24 matizes, como em volta do disco`],
    [/^PCCS's tones: across by saturation, up by lightness, greys on the left$/, () => "Tons do PCCS: na horizontal por saturação, na vertical por luminosidade, cinzas à esquerda"],
    [/^click a code to zoom in$/, () => "clique num código para ampliar"],
    [/^Two pages of (.+?)'s colour solid, back to back: (?:hues )?(.+)$/, (s, p) => `Duas páginas do sólido de cores ${s}, costas com costas: ${p.replace(" and ", " e ")}`],
    [/^(?:A slice of )(.+?)'s colour solid: (.+)$/, (s, w) => `Um corte do sólido de cores ${s}: ${T(w)}`],
    [/^A value of Munsell's colour solid: value (\S+), grey (\S+) at the centre$/, (v, g) => `Um valor do sólido de cores Munsell: valor ${v}, cinza ${g} no centro`],
    [/^lightness (\S+) to (\S+)$/i, (a, b) => `luminosidade ${a} a ${b}`],
    [/^Value (\S+), grey (\S+) at the centre$/, (v, g) => `Valor ${v}, cinza ${g} no centro`],
    [/^Between greys (\S+) and (\S+), full colours at the rim$/, (a, b) => `Entre os cinzas ${a} e ${b}, cores plenas na borda`],
    [/^Between greys (\S+) and (\S+)$/, (a, b) => `Entre os cinzas ${a} e ${b}`],
    [/^Grey (\S+)$/, (a) => `Cinza ${a}`],
    [/^(\d+) colours?$/, (n) => `${n} ${n === "1" ? "cor" : "cores"}`],
    [/^(\d+) combinations?$/, (n) => `${n} ${n === "1" ? "combinação" : "combinações"}`],
    [/^real space$/, () => "espaço real"],
    [/^normalised, (a cylinder|every hue out to the rim|every row out to the same width)$/, (a) => `normalizado, ${{ "a cylinder": "um cilindro", "every hue out to the rim": "todos os matizes até a borda", "every row out to the same width": "todas as linhas com a mesma largura" }[a]}`],
    [/^too dark to print \(darkest: (.+)\)$/, (a) => `escuro demais para imprimir (mais escuro: ${a})`],
    [/^(Ostwald|Munsell|PCCS) ([≈=]) grey (.+)$/, (s, o, c) => `${s} ${o} cinza ${c}`],
    [/^Ostwald grey (.+)$/, (c) => `Ostwald cinza ${c}`],
    [/^white (\d+%)$/, (a) => `branco ${a}`], [/^black (\d+%)$/, (a) => `preto ${a}`], [/^(?:full )?colour (\d+%)$/, (a) => `cor ${a}`],
    [/^Lightness (\S+), chroma (\S+), hue (\S+), in the smooth solid\.$/, (l, c, h) => `Luminosidade ${l}, croma ${c}, matiz ${h}, no sólido contínuo.`],
    [/^On the flat wheel, at the hue's most vivid lightness, (\S+?)\.$/, (l) => `Na roda plana, na luminosidade mais vívida do matiz, ${l}.`],
    [/^On the slice across the axis at lightness (\S+?)\.$/, (l) => `No corte transversal ao eixo, na luminosidade ${l}.`],
    [/^On the page of hue (\S+) \((.+)\)\.$/, (h, n) => `Na página do matiz ${h} (${n}).`],
    [/^Greys, chroma under 0\.02, of every lightness, the cell shown at lightness (\S+?)\.$/, (l) => `Cinzas, croma abaixo de 0,02, de todas as luminosidades; a célula é mostrada na luminosidade ${l}.`],
    [/^Greys, chroma under 0\.02, (.+?)\.$/, (a) => `Cinzas, croma abaixo de 0,02, ${T(a)}.`],
    [/^Hue (.+), ring (\d+) of (\d+) out to the edge, (.+?)\.$/, (h, a, b, w) => `Matiz ${h}, anel ${a} de ${b} até a borda, ${w === "at the hue's most vivid lightness" ? "na luminosidade mais vívida do matiz" : T(w)}.`],
    [/^Hue (\S+)$/, (h) => `Matiz ${h}`],
    [/^Lightness (.+)$/, (a) => `Luminosidade ${a.replace(" to ", " a ")}`],
    [/^Flat[.:] (?:E|e)very colour by hue and (chroma|colour content|saturation), its (lightness|value|level) left out(, the isochromes as rings)?$/, (c, l, r) => `Plano. Cada cor por matiz e ${{ chroma: "croma", "colour content": "conteúdo de cor", saturation: "saturação" }[c]}, sem ${{ lightness: "a luminosidade", value: "o valor", level: "o nível" }[l]}${r ? ", com os isocromos como anéis" : ""}`],
    [/^Every colour by hue and (chroma|colour content|saturation), its (lightness|value|level) left out(?:, (.+))?$/, (c, l, r) => `Cada cor por matiz e ${{ chroma: "croma", "colour content": "conteúdo de cor", saturation: "saturação" }[c]}, sem ${{ lightness: "a luminosidade", value: "o valor", level: "o nível" }[l]}${r ? `, ${{ "the isochromes as rings": "com os isocromos como anéis", "each hue at its most vivid lightness": "cada matiz na sua luminosidade mais vívida" }[r] ?? r}` : ""}`],
    [/^3D[.:] (?:a|A) slice of (.+?)'s solid, across its axis \(one (lightness|value)\) or through it \((?:two hues'|two opposite hues') pages\)$/, (s, l) => `3D. Um corte do sólido ${s}, transversal ao eixo (${l === "value" ? "um valor" : "uma luminosidade"}) ou através dele (as páginas de dois matizes)`],
    [/^3D\. A slice of the solid, across its axis \(one level\) or through it \(a hue's page and its complement's\)$/, () => "3D. Um corte do sólido, transversal ao eixo (um nível) ou através dele (a página de um matiz e a do complementar)"],
    [/^3D\. The whole solid, its (\d+) pages round the greys, cut at a level\. Drag to turn it$/, (n) => `3D. O sólido inteiro, com ${n} páginas em volta dos cinzas, cortado num nível. Arraste para girar`],
    [/^(.+?)'s colour solid in 3D, cut at the level chosen\. Drag, or use the arrow keys, to turn it\.?$/, (s) => `Sólido de cores ${s} em 3D, cortado no nível escolhido. Arraste ou use as setas para girar.`],
    [/^Screen[.:] (?:the widest screens' colours|The system's colours the widest screens show) \((?:Rec\. 2020|Rec\. \d+)\).*$/i, () => "Tela. As cores que as telas mais amplas mostram (Rec. 2020); uma tela que mostra menos corta o resto"],
    [/^Print[.:] (?:the press's colours|The system's colours the press prints) \(Japan Color 2011 Coated\), as Wada's colours were printed$/i, () => "Impressão. As cores que a gráfica imprime (Japan Color 2011 Coated), como as cores de Wada foram impressas"],
    [/^Print: couldn't load (.+)$/, (a) => `Impressão: não foi possível carregar ${a}`],
    [/^(Previous|Next) pages: (.+) on the right$/, (d, p) => `Páginas ${d === "Next" ? "seguintes" : "anteriores"}: ${p} à direita`],
    [/^The wedge at (.+)$/, (a) => `A cunha em ${hueList(a)}`], [/^Page: (.+)$/, (a) => `Página: ${hueList(a)}`],
    [/^(Open|Close) the wedge at (.+)$/, (d, a) => `${d === "Open" ? "Abrir" : "Fechar"} a cunha em ${a}`],
    [/^(.+): (hide|show) its page$/, (a, d) => `${hueList(a)}: ${d === "hide" ? "ocultar" : "mostrar"} a página`],
    [/^Peeled to (\d+%) of the way out$/, (p) => `Descascado até ${p} do caminho`],
    [/^The whole solid, (from|to) (.+)$/, (d, a) => `O sólido inteiro, ${d === "to" ? "até" : "desde"} ${a}`],
    [/^(From|To) (.+)$/, (d, a) => `${d === "To" ? "Até" : "De"} ${a}`],
    [/^(smooth walls|the smooth solid|a grid with dots|a grid|dots|no background)(, faded)?((?:, .+)?)$/, (b, f, r) => `${{ "smooth walls": "paredes lisas", "the smooth solid": "sólido contínuo", "a grid with dots": "grade com pontos", "a grid": "grade", dots: "pontos", "no background": "sem fundo" }[b]}${f ? ", esmaecido" : ""}${r.replace(/peeled to (\d+%) strength/, "descascado até $1 da força").replace(/(a wedge|wedges) out at /, "cunha retirada em ").replace(/hue [^,]+/g, (h) => hueList(h)).replace(/the pages? at (.+) hidden/, (_, l) => `página oculta em ${hueList(l)}`)}`],
    [/^(Wada's colours hidden|Wada's colours as balls in their cells|Wada's colours as balls at their place|Wada's colours.*)$/, (a) => ({ "Wada's colours hidden": "cores de Wada ocultas", "Wada's colours as balls in their cells": "cores de Wada como bolas nas células", "Wada's colours as balls at their place": "cores de Wada como bolas no lugar" })[a] ?? a.replace("Wada's colours", "cores de Wada").replace("on the grid", "na grade").replace("in their cells", "nas células")],
    [/^(\d+) · (\w+)$/, (n, m) => `${n} · ${MONTH(m)}`],
  ];

  function T(s) {
    const t = s.replace(/\s+/g, " ").trim();
    if (!/[A-Za-z]{2}/.test(t)) return s;
    const pad = (v) => s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
    if (EXACT[t] !== undefined) return pad(EXACT[t]);
    if (t.includes(" · ")) return pad(t.split(" · ").map(T).join(" · "));
    for (const [rx, f] of RULES) {
      const m = t.match(rx);
      // shortcut: a rule's greedy match of several sentences is avoided by splitting them first
      if (m && !/[^.]\. [A-Z]/.test(t)) return pad(f(...m.slice(1)));
    }
    const sentences = t.split(/(?<=[^.]\.) (?=[A-Z])/);
    if (sentences.length > 1) return pad(sentences.map(T).join(" "));
    for (const [rx, f] of RULES) { const m = t.match(rx); if (m) return pad(f(...m.slice(1))); }
    return s;
  }
  window.T = T;

  const SKIP = 'script, style, .prose, [lang="ja"], .color-ref, .lang-switch';
  const SYSTEM = ".dial-label, .tone-code, .atlas-label, #systems-view button, #systems-view title, .tone-link";
  const one = (el, s) => {
    const t = T(s);
    return t === s && el.closest(SYSTEM) ? match(HUES, s.trim()) ?? match(TONES, s.trim()) ?? s : t;
  };
  const ATTRS = ["aria-label", "title", "placeholder", "alt"];
  const text = (n) => {
    const el = n.parentElement;
    if (!el || el.closest(SKIP)) return;
    const t = one(el, n.nodeValue);
    if (t !== n.nodeValue) n.nodeValue = t;
  };
  const attrs = (el) => {
    if (el.closest(SKIP)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const t = one(el, v);
      if (t !== v) el.setAttribute(a, t);
    }
  };
  const walk = (node) => {
    if (node.nodeType === 3) return text(node);
    if (node.nodeType !== 1) return;
    attrs(node);
    for (const c of node.childNodes) walk(c);
  };

  for (const [id, html] of Object.entries(window.PROSE_PT ?? {})) document.getElementById(id).innerHTML = html;
  for (const el of document.querySelectorAll(".prose[aria-label], .prose [aria-label]")) el.lang = "pt-BR";
  walk(document.body);
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === "childList") m.addedNodes.forEach(walk);
      else if (m.type === "characterData") text(m.target);
      else attrs(m.target);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  const title = document.querySelector("title");
  const retitle = () => { const t = T(document.title); if (t !== document.title) document.title = t; };
  new MutationObserver(retitle).observe(title, { childList: true });
  retitle();
})();
