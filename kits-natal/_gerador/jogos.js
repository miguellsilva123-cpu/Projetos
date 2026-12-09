// Kit Jogos da Ceia de Natal: páginas em HTML.
const K = require('./common');
const { C, field } = K;

const svgPage = (inner) => `<svg class="abs" style="left:0;top:0" width="210mm" height="297mm" viewBox="0 0 210 297">${inner}</svg>`;

// ---------- conteúdo ----------
const BINGO = [
  ['🎄', 'Árvore'], ['⭐', 'Estrela'], ['🎁', 'Presente'], ['🔔', 'Sino'], ['🦌', 'Rena'],
  ['⛄', 'Boneco de neve'], ['🕯️', 'Vela'], ['🍪', 'Biscoito'], ['🧦', 'Meia'], ['🎅', 'Papai Noel'],
  ['🤶', 'Mamãe Noel'], ['🧝', 'Duende'], ['❄️', 'Floco de neve'], ['🛷', 'Trenó'], ['🍬', 'Bala'],
  ['🎶', 'Música'], ['👼', 'Anjo'], ['🧤', 'Luvas'], ['🧣', 'Cachecol'], ['🍫', 'Chocolate'],
  ['🥂', 'Brinde'], ['🦃', 'Peru'], ['🍇', 'Uvas'], ['🎀', 'Laço'], ['🕊️', 'Pomba da paz'],
  ['🌠', 'Estrela cadente'], ['🧸', 'Ursinho'], ['🔥', 'Lareira'], ['🥧', 'Torta'], ['🌙', 'Noite feliz'],
];

// nível: 1 fácil (🎁), 2 médio (🎄), 3 difícil (⭐)
const QUIZ = [
  [1, 'Em que dia se comemora o Natal?', '25 de dezembro'],
  [1, 'Qual é a cor principal da roupa do Papai Noel?', 'Vermelha'],
  [1, 'Onde o Papai Noel mora, segundo a lenda?', 'No Polo Norte'],
  [1, 'Que animais puxam o trenó do Papai Noel?', 'As renas'],
  [1, 'Por onde o Papai Noel entra nas casas, segundo a lenda?', 'Pela chaminé'],
  [1, 'Quem ajuda o Papai Noel a fazer os brinquedos?', 'Os duendes'],
  [1, 'O que costuma ficar no topo da árvore de Natal?', 'Uma estrela (ou um anjo)'],
  [1, 'Como se diz "Feliz Natal" em inglês?', 'Merry Christmas'],
  [1, 'Qual pão doce com frutas cristalizadas não pode faltar no Natal brasileiro?', 'Panetone'],
  [1, 'Em que estação do ano é o Natal no Brasil?', 'Verão'],
  [1, 'Quantos dias faltam do Natal até o Ano-Novo?', '7 dias'],
  [1, 'O que as crianças escrevem para pedir presentes ao Papai Noel?', 'Uma cartinha'],
  [1, 'Qual fruta seca do panetone e do arroz divide opiniões na ceia?', 'A uva-passa'],
  [1, 'Qual é a cor de roupa mais usada no Réveillon brasileiro?', 'Branco'],
  [2, 'Quantos eram os Reis Magos, segundo a tradição?', 'Três'],
  [2, 'Quais presentes os Reis Magos levaram ao menino Jesus?', 'Ouro, incenso e mirra'],
  [2, 'Segundo a tradição cristã, em que cidade Jesus nasceu?', 'Belém'],
  [2, 'Como se chama a missa celebrada na noite de 24 de dezembro?', 'Missa do Galo'],
  [2, 'Que santo inspirou a figura do Papai Noel?', 'São Nicolau'],
  [2, 'Em que dia é o Dia de Reis, quando muita gente desmonta a árvore?', '6 de janeiro'],
  [2, 'Como se diz "Feliz Natal" em espanhol?', 'Feliz Navidad'],
  [2, 'O que significa a palavra "Natal"?', 'Nascimento'],
  [2, 'Que estrela guiou os Reis Magos até o menino Jesus?', 'A Estrela de Belém'],
  [2, 'Qual planta de folhas vermelhas é chamada de "flor do Natal"?', 'Bico-de-papagaio (poinsétia)'],
  [2, 'A rabanada é feita principalmente com qual ingrediente?', 'Pão (de preferência amanhecido)'],
  [2, 'Qual cidade gaúcha é famosa pelo evento Natal Luz?', 'Gramado (RS)'],
  [2, 'Como se chamam as quatro semanas de preparação antes do Natal?', 'Advento'],
  [2, 'Na tradição do Réveillon, quantas ondas se pula para dar sorte?', '7 ondas'],
  [3, 'Quem montou o primeiro presépio, segundo a tradição?', 'São Francisco de Assis, em 1223'],
  [3, 'Em que país surgiu o costume da árvore de Natal decorada?', 'Alemanha'],
  [3, 'Em que país foi composta a canção "Noite Feliz"?', 'Áustria (em 1818)'],
  [3, 'Quais são os nomes dos três Reis Magos?', 'Gaspar, Melchior e Baltasar'],
  [3, 'De qual cidade italiana vem o panetone?', 'Milão'],
  [3, 'Quem escreveu "Um Conto de Natal", a história do avarento Scrooge?', 'Charles Dickens'],
  [3, 'Como se diz "Feliz Natal" em italiano?', 'Buon Natale'],
  [3, 'Como se diz "Feliz Natal" em francês?', 'Joyeux Noël'],
  [3, 'Em que país fica Rovaniemi, a "cidade oficial do Papai Noel"?', 'Finlândia'],
  [3, 'Em que data muitos cristãos ortodoxos, como na Rússia, comemoram o Natal?', '7 de janeiro'],
  [3, 'Em que país é tradição comer 12 uvas à meia-noite da virada do ano?', 'Espanha'],
  [3, 'Quantas velas tem a tradicional coroa do Advento?', '4 (uma para cada domingo)'],
];

const MIMICA = [
  [1, 'Embrulhar um presente'], [1, 'Montar a árvore de Natal'], [1, 'Abrir um presente'], [1, 'Comer panetone'],
  [1, 'Tocar o sino'], [1, 'Fazer um boneco de neve'], [1, 'Cantar uma música de Natal'], [1, 'Dormir no sofá depois da ceia'],
  [1, 'Tirar foto da ceia'], [1, 'Estourar um espumante'],
  [2, 'Papai Noel descendo pela chaminé'], [2, 'Rena voando'], [2, 'Duende fazendo brinquedos'], [2, 'Escrever a carta para o Papai Noel'],
  [2, 'Desembaraçar o pisca-pisca'], [2, 'Assar o peru'], [2, 'Guerra de bola de neve'], [2, 'Pular as 7 ondas no Réveillon'],
  [2, 'Revelar o amigo secreto'], [2, 'Patinar no gelo'],
  [3, 'Ganhar um presente que não gostou e fingir que amou'], [3, 'Achar uva-passa no arroz'], [3, 'O tio fazendo a piada do pavê'],
  [3, 'Papai Noel com dor nas costas carregando o saco'], [3, 'Criança tentando ficar acordada para ver o Papai Noel'],
  [3, 'Pisca-pisca que não acende'], [3, 'Boneco de neve derretendo no calor do Brasil'], [3, 'Enfrentar a fila do mercado no dia 24'],
  [3, 'Tirar selfie com o Papai Noel do shopping'], [3, 'Ganhar meias de presente (de novo)'],
];

const MAIS_PROVAVEL = [
  'dormir antes da meia-noite?', 'comprar o presente do amigo secreto no último minuto?', 'chorar com propaganda de Natal?',
  'comer o último pedaço de pavê?', 'repetir o prato três vezes?', 'fazer a piada do "é pavê ou é pra comer?"',
  'abrir o presente antes da hora?', 'tirar 100 fotos da ceia?', 'sumir na hora de lavar a louça?',
  'montar a árvore ainda em novembro?', 'deixar a árvore montada até fevereiro?', 'tirar a uva-passa do arroz?',
  'chegar atrasado na ceia?', 'levar marmita da ceia para casa?', 'se vestir de Papai Noel?',
  'contar a mesma história de todo Natal?', 'ficar bravo se perder no jogo?', 'prometer começar a dieta em janeiro?',
  'dar um presente reembalado?', 'cochilar no sofá depois da ceia?', 'puxar uma música de Natal do nada?',
  'dançar até o sol nascer no Réveillon?', 'esquecer quem tirou no amigo secreto?', 'descobrir o presente antes de abrir?',
  'atacar a sobremesa antes da ceia?', 'fazer discurso emocionado na hora do brinde?', 'ainda acreditar em Papai Noel?',
  'ganhar este jogo?', 'passar a ceia inteira no celular?', 'pedir a nota fiscal para trocar o presente?',
];

const LEVEL = { 1: ['🎁', 'Fácil', C.greenLight], 2: ['🎄', 'Média', C.green], 3: ['⭐', 'Difícil', C.red] };

// ---------- peças ----------
const cutGrid = (cols, rows, x0 = 10, y0 = 10, w = 190, h = 277) => {
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="#B9B0A4" stroke-width=".35" stroke-dasharray="2 1.5"/>`;
  for (let i = 1; i < cols; i++) s += `<line x1="${x0 + (i * w) / cols}" y1="${y0}" x2="${x0 + (i * w) / cols}" y2="${y0 + h}" stroke="#B9B0A4" stroke-width=".35" stroke-dasharray="2 1.5"/>`;
  for (let j = 1; j < rows; j++) s += `<line x1="${x0}" y1="${y0 + (j * h) / rows}" x2="${x0 + w}" y2="${y0 + (j * h) / rows}" stroke="#B9B0A4" stroke-width=".35" stroke-dasharray="2 1.5"/>`;
  return s + `<text x="${x0 - 1}" y="${y0 - 2}" font-size="4" fill="#B9B0A4">✂</text>`;
};

const cardsPage = (cards, cols, rows, bg = C.paper) => `<section class="page" style="background:${bg}">
  ${svgPage(cutGrid(cols, rows))}
  <div class="abs" style="left:10mm;top:10mm;width:190mm;height:277mm;display:grid;grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)">
    ${cards.join('')}
  </div>
</section>`;

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

// ---------- 1. Como usar ----------
const comoUsar = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`<rect x="0" y="0" width="210" height="62" fill="${C.green}"/>${K.scatterSnow(210, 62, 14, 9, '#ffffff35')}
    <path d="M0,62 Q52,72 105,62 T210,62 L210,70 L0,70 Z" fill="${C.green}"/>
    ${K.reindeerFace(172, 40, 0.24)}`)}
  <div class="abs" style="left:16mm;top:13mm;color:#fff">
    <div class="title" style="font-size:31pt;line-height:1">Kit Jogos da<br>Ceia de Natal</div>
    <div style="font-size:12pt;margin-top:3mm;font-weight:600;opacity:.95">4 jogos para a família inteira rir junto 🎄</div>
  </div>
  <div class="abs" style="left:16mm;right:16mm;top:80mm;font-size:10.5pt;line-height:1.45">
    <div class="title" style="font-size:15pt;color:${C.red};margin-bottom:2mm">O que tem no kit</div>
    <table style="width:100%;border-collapse:collapse">
      ${[
        ['🎲', 'Bingo de Natal', '20 cartelas diferentes + 30 fichas para sortear'],
        ['❓', 'Quiz de Natal', '40 perguntas em 3 níveis, com resposta'],
        ['🎭', 'Mímica natalina', '30 cartas com pontuação'],
        ['👉', 'Quem é mais provável de…', '30 cartas para rir da família'],
        ['🏆', 'Placar', 'para anotar os pontos e coroar o campeão'],
      ].map(([e, a, b]) => `<tr><td class="emoji" style="width:9mm;font-size:13pt;padding:1mm 0">${e}</td><td style="padding:1mm 0"><b>${a}</b> <span style="color:#7a6a5c">· ${b}</span></td></tr>`).join('')}
    </table>
    <div style="display:flex;gap:6mm;margin-top:7mm">
      <div style="flex:1;background:#fff;border-radius:4mm;padding:5mm;border:0.4mm solid #EBDDC4">
        <div class="title" style="font-size:13pt;color:${C.green};margin-bottom:1.5mm">🧺 Você vai precisar de</div>
        <ul style="padding-left:5mm;font-size:10pt">
          <li>Tesoura</li>
          <li>Feijão ou milho para marcar o bingo</li>
          <li>Um pote ou saquinho para o sorteio</li>
          <li>O cronômetro do celular</li>
          <li>Prêmios: bombons, chocolates ou o que a família quiser</li>
        </ul>
      </div>
      <div style="flex:1;background:#fff;border-radius:4mm;padding:5mm;border:0.4mm solid #EBDDC4">
        <div class="title" style="font-size:13pt;color:${C.red};margin-bottom:1.5mm">🖨️ Dicas de impressão</div>
        <ul style="padding-left:5mm;font-size:10pt">
          <li>Papel A4, em <b>tamanho real (100%)</b>.</li>
          <li>Imprima só as cartelas de bingo que for usar (são 4 por folha).</li>
          <li>Papel mais grosso (120 g ou mais) deixa as cartas mais firmes.</li>
          <li>Não precisa imprimir esta página.</li>
        </ul>
      </div>
    </div>
    <div style="margin-top:7mm;background:${C.red};color:#fff;border-radius:4mm;padding:5mm 6mm">
      <div class="title" style="font-size:13pt;margin-bottom:1mm">⌨️ Coloque o nome da família</div>
      <div style="font-size:10.2pt">Abra este PDF no app grátis <b>Adobe Acrobat Reader</b> e toque no espaço pontilhado de qualquer cartela de bingo. Digite o sobrenome uma vez só: ele aparece sozinho nas 20 cartelas e no placar. Prefere escrever à mão? É só imprimir.</div>
    </div>
  </div>
  <div class="abs small" style="left:16mm;right:16mm;bottom:9mm;text-align:center;color:#9a8a7c">Arquivo para uso pessoal. Não é permitido revender, compartilhar ou distribuir este material.</div>
</section>`;

// ---------- 2. Regras ----------
const regra = (emoji, titulo, cor, texto) => `<div style="background:#fff;border-radius:4mm;border:0.5mm solid ${cor};padding:4.5mm 5mm;break-inside:avoid">
  <div class="title" style="font-size:14pt;color:${cor};margin-bottom:1.5mm">${emoji} ${titulo}</div>
  <div style="font-size:10.6pt;line-height:1.5">${texto}</div>
</div>`;
const regras = () => `<section class="page" style="background:${C.paper}">
  ${svgPage(`${K.holly(22, 22, 0.4, -30)}${K.holly(188, 22, 0.4, 30)}`)}
  <div class="abs" style="left:14mm;right:14mm;top:14mm;text-align:center">
    <div class="title" style="font-size:26pt;color:${C.red}">Regras dos jogos</div>
    <div style="font-size:10.5pt;color:#7a6a5c">Leia em voz alta antes de começar. Valem combinados da família!</div>
  </div>
  <div class="abs" style="left:14mm;right:14mm;top:40mm;display:grid;grid-template-columns:1fr 1fr;gap:5mm">
    ${regra('🎲', 'Bingo de Natal', C.red, `<ol style="padding-left:4.5mm">
      <li>Cada pessoa recebe uma cartela e um punhado de feijões.</li>
      <li>Recorte as 30 fichas e coloque num pote.</li>
      <li>Alguém sorteia uma ficha e fala em voz alta. Quem tiver a figura na cartela, marca com um feijão.</li>
      <li>Completou uma <b>linha</b> (deitada, em pé ou na diagonal)? Grite <b>“Feliz Natal!”</b> e ganhe um prêmio pequeno.</li>
      <li>Quem completar a <b>cartela inteira</b> primeiro leva o prêmio grande.</li></ol>`)}
    ${regra('❓', 'Quiz de Natal', C.green, `<ol style="padding-left:4.5mm">
      <li>Divida a família em 2 ou mais equipes.</li>
      <li>Um leitor pega uma carta e lê a pergunta. A resposta fica <b>de cabeça para baixo</b> no pé da carta, para ninguém espiar.</li>
      <li>A equipe tem 30 segundos para responder.</li>
      <li>Pontos: 🎁 fácil = 1 · 🎄 média = 2 · ⭐ difícil = 3.</li>
      <li>Errou? A outra equipe pode tentar e roubar os pontos.</li></ol>`)}
    ${regra('🎭', 'Mímica natalina', C.green, `<ol style="padding-left:4.5mm">
      <li>Embaralhe as cartas com o texto virado para baixo.</li>
      <li>Na sua vez, pegue uma carta e imite <b>sem falar e sem fazer barulho</b>.</li>
      <li>A sua equipe tem 1 minuto para adivinhar (use o cronômetro do celular).</li>
      <li>Acertou? A equipe ganha os pontos da carta (1, 2 ou 3).</li>
      <li>Vale apontar, pular e fazer careta. Só não vale soletrar com a boca!</li></ol>`)}
    ${regra('👉', 'Quem é mais provável de…', C.red, `<ol style="padding-left:4.5mm">
      <li>Uma pessoa lê a carta em voz alta: “Quem é mais provável de…”.</li>
      <li>Todo mundo conta até 3 e <b>aponta ao mesmo tempo</b> para quem tem mais a cara daquilo.</li>
      <li>Quem receber mais dedos apontados paga uma prenda.</li>
      <li>Ideias de prenda: cantar um trecho de música de Natal, imitar alguém da família, dançar por 10 segundos ou contar um mico do ano.</li></ol>`)}
  </div>
  <div class="abs" style="left:14mm;right:14mm;bottom:16mm;background:${C.cream};border-radius:4mm;padding:4.5mm 6mm;font-size:10pt;text-align:center">
    <b style="color:${C.green}">Placar geral:</b> anote os pontos do quiz e da mímica no placar, no fim do kit. A equipe com mais pontos é a <b>campeã da ceia</b> 🏆
  </div>
</section>`;

// ---------- 3. Bingo ----------
const bingoCards = () => {
  const rnd = K.prng(2512);
  const seen = new Set();
  const cards = [];
  while (cards.length < 20) {
    const idx = [...BINGO.keys()];
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const pick = idx.slice(0, 16);
    const key = [...pick].sort((a, b) => a - b).join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push(pick);
  }
  return cards;
};

const bingoCard = (pick, n) => {
  const cor = n % 2 ? C.green : C.red;
  return `<div style="padding:4mm 4.5mm;display:flex;flex-direction:column">
    <div style="background:${cor};border-radius:3mm 3mm 0 0;color:#fff;text-align:center;padding:2mm 2mm 1.5mm;position:relative">
      <div class="title" style="font-size:17pt;line-height:1;letter-spacing:1px">BINGO DE NATAL</div>
      <div style="font-size:8.5pt;display:flex;justify-content:center;align-items:flex-end;gap:1mm;margin-top:1mm">
        <span style="opacity:.9">Família</span>${field('familia', { w: '46mm', h: '5.5mm', size: 9, color: 'white', style: 'border-bottom-color:#ffffffaa' })}
      </div>
      <div class="abs" style="right:2.5mm;top:1.5mm;font-size:7pt;opacity:.85">nº ${String(n).padStart(2, '0')}</div>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);border:0.6mm solid ${cor};border-top:none;border-radius:0 0 3mm 3mm;overflow:hidden;background:#fff">
      ${pick.map((i, k) => `<div style="border-right:${k % 4 < 3 ? `0.3mm solid ${cor}55` : 'none'};border-bottom:${k < 12 ? `0.3mm solid ${cor}55` : 'none'};display:flex;flex-direction:column;align-items:center;justify-content:center;background:${(Math.floor(k / 4) + k) % 2 ? '#fff' : C.cream}">
        <div class="emoji" style="font-size:22pt;line-height:1.05">${BINGO[i][0]}</div>
        <div style="font-size:7.5pt;font-weight:700;margin-top:1mm;text-align:center;line-height:1.05">${BINGO[i][1]}</div>
      </div>`).join('')}
    </div>
  </div>`;
};

const fichas = () => cardsPage(BINGO.map(([e, t]) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div style="width:30mm;height:30mm;border-radius:50%;background:#fff;border:0.8mm solid ${C.red};display:flex;flex-direction:column;align-items:center;justify-content:center">
    <div class="emoji" style="font-size:24pt;line-height:1">${e}</div>
    <div style="font-size:8pt;font-weight:700;margin-top:1mm;text-align:center;line-height:1.05;padding:0 2mm">${t}</div>
  </div></div>`), 5, 6, C.cream);

// ---------- 4. Quiz ----------
const quizCard = ([lv, q, a], n) => {
  const [e, nome, cor] = LEVEL[lv];
  return `<div style="padding:4.5mm 6mm;display:flex;flex-direction:column;position:relative">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="title" style="font-size:10pt;color:${C.red}">QUIZ DE NATAL</span>
      <span style="font-size:7.5pt;font-weight:800;color:#fff;background:${cor};border-radius:2mm;padding:.6mm 2mm">${e} ${nome} · ${lv} pt${lv > 1 ? 's' : ''}</span>
    </div>
    <div style="flex:1;display:flex;align-items:center;font-size:11.5pt;font-weight:700;line-height:1.3;padding:1mm 0">${q}</div>
    <div style="border-top:0.3mm dashed #D8CBB8;padding-top:1.2mm;transform:rotate(180deg);font-size:8.5pt;color:#7a6a5c;text-align:center"><b>Resposta:</b> ${a}</div>
    <div class="abs" style="left:2mm;top:1.5mm;font-size:6.5pt;color:#c4b6a4">${n}</div>
  </div>`;
};

// ---------- 5. Mímica ----------
const mimicaCard = ([pts, t], n) => `<div style="padding:4.5mm 6mm;display:flex;flex-direction:column">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="title" style="font-size:10pt;color:${C.green}">🎭 MÍMICA</span>
    <span style="font-size:8pt;font-weight:800;color:${C.red}">${'⭐'.repeat(pts)} ${pts} ponto${pts > 1 ? 's' : ''}</span>
  </div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${t.length > 34 ? 14 : 16}pt;font-weight:600;color:${C.ink};line-height:1.2">${t}</div>
  <div style="font-size:7pt;color:#9a8a7c;text-align:center">sem falar · 1 minuto</div>
</div>`;

// ---------- 6. Quem é mais provável ----------
const provavelCard = (t, n) => `<div style="padding:4.5mm 6mm;display:flex;flex-direction:column;background:${n % 2 ? C.paper : '#FFF6F2'}">
  <div class="title" style="font-size:9.5pt;color:${C.red}">👉 QUEM É MAIS PROVÁVEL DE…</div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:15pt;font-weight:600;line-height:1.2;color:${C.green}">…${t}</div>
  <div style="font-size:7pt;color:#9a8a7c;text-align:center">conte até 3 e aponte!</div>
</div>`;

// ---------- 7. Placar ----------
const placar = () => `<section class="page">
  ${svgPage(`${K.star(105, 22, 10)}${K.star(86, 27, 4.5)}${K.star(124, 27, 4.5)}${K.holly(22, 280, 0.4, 20)}${K.holly(188, 280, 0.4, -20)}`)}
  <div class="abs" style="left:14mm;right:14mm;top:36mm;text-align:center">
    <div class="title" style="font-size:30pt;color:${C.red};line-height:1">Placar da Ceia</div>
    <div style="display:flex;justify-content:center;align-items:flex-end;gap:2mm;font-size:13pt;margin-top:3mm">
      <span>Família</span>${field('familia', { w: '90mm', h: '9mm', size: 15, align: 'center', color: 'green' })}
    </div>
  </div>
  <table class="abs" style="left:14mm;right:14mm;top:68mm;width:182mm;border-collapse:collapse;font-size:10.5pt">
    <tr>${['Jogador ou equipe', 'Bingo', 'Quiz', 'Mímica', 'Prendas', 'Total'].map((h, i) => `<th class="title" style="background:${i === 5 ? C.red : C.green};color:#fff;padding:2.5mm 1mm;font-weight:600;font-size:11pt;width:${i === 0 ? '58mm' : 'auto'};border:0.4mm solid #fff">${h}</th>`).join('')}</tr>
    ${Array.from({ length: 10 }, (_, r) => `<tr>${Array.from({ length: 6 }, (_, c) => `<td style="height:14.5mm;border:0.4mm solid #E3D6C1;background:${r % 2 ? '#fff' : C.cream}"></td>`).join('')}</tr>`).join('')}
  </table>
  <div class="abs" style="left:14mm;right:14mm;top:247mm;display:flex;align-items:flex-end;justify-content:center;gap:3mm;font-size:13pt">
    <span class="emoji" style="font-size:18pt">🏆</span><b class="title" style="color:${C.red};font-size:15pt">Campeão da ceia:</b><span class="blank" style="width:90mm;height:9mm"></span>
  </div>
</section>`;

module.exports = {
  title: 'Kit Jogos da Ceia de Natal',
  pages: () => {
    const cards = bingoCards();
    return [
      comoUsar(),
      regras(),
      ...chunk(cards, 4).map((grp, p) => cardsPage(grp.map((pick, i) => bingoCard(pick, p * 4 + i + 1)), 2, 2)),
      fichas(),
      ...chunk(QUIZ.map((q, i) => quizCard(q, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      ...chunk(MIMICA.map((m, i) => mimicaCard(m, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      ...chunk(MAIS_PROVAVEL.map((t, i) => provavelCard(t, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      placar(),
    ];
  },
};
