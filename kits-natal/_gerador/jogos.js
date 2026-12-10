// Kit Jogos da Ceia de Natal: páginas em HTML.
const K = require('./common');
const { C, P, PASTELS, BRIGHTS, field, svgPage, cardsPage, chunk } = K;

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

// edição adultos: para festa de amigos e da firma (sem nada explícito)
const ADULTOS_PROVAVEL = [
  'ficar alegrinho já no primeiro brinde?', 'mandar mensagem para o ex na virada?', 'cochilar na festa da firma?',
  'chorar no karaokê?', 'gastar o 13º antes de ele cair na conta?', 'acordar de ressaca no dia 25?',
  'chamar o chefe pelo nome errado?', 'postar story na festa e apagar no dia seguinte?', 'dançar em cima da mesa?',
  'levar marmita escondida da festa da firma?', 'sumir da festa sem se despedir?', 'dar um presente comprado no posto de gasolina?',
  'ter um crush secreto no trabalho?', 'pagar a academia em janeiro e não ir nem uma vez?', 'contar uma fofoca que não podia?',
  'ficar sem bateria antes da meia-noite?', 'pegar a playlist e só tocar sofrência?', 'voltar com o ex em janeiro?',
  'fazer o discurso mais longo do brinde?', 'sair da festa por último?',
];
const ADULTOS_MIMICA = [
  [2, 'Acordar de ressaca no dia 25'], [2, 'Fugir da tia que pergunta do namoro'], [3, 'O discurso do chefe que não acaba nunca'],
  [2, 'Abrir a fatura do cartão em janeiro'], [3, 'Fingir que lembra o nome de alguém'], [2, 'Tirar 30 selfies até sair uma boa'],
  [1, 'Primeiro dia da dieta'], [2, 'Procurar o celular que está na sua mão'], [3, 'Chegar atrasado e tentar entrar sem ninguém ver'],
  [3, 'Correr atrás do garçom da bandeja de salgadinhos'],
];

const LEVEL = { 1: ['🎁', 'Fácil', C.mint], 2: ['🎄', 'Média', C.sky], 3: ['⭐', 'Difícil', C.pink] };

// ---------- cartas ----------
const quizCard = ([lv, q, a], n) => {
  const [e, nome, cor] = LEVEL[lv];
  return `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;position:relative;background:${n % 2 ? '#fff' : P.sky}">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span class="title" style="font-size:10.5pt;color:${C.red}">❓ QUIZ DE NATAL</span>
      <span style="font-size:7.5pt;font-weight:800;color:#fff;background:${cor};border-radius:2mm;padding:.6mm 2mm">${e} ${nome} · ${lv} pt${lv > 1 ? 's' : ''}</span>
    </div>
    <div style="flex:1;display:flex;align-items:center;font-size:12pt;font-weight:800;line-height:1.3;padding:1mm 0">${q}</div>
    <div style="border-top:0.3mm dashed #C9BBA8;padding-top:1.2mm;transform:rotate(180deg);font-size:8.5pt;color:#7a6a5c;text-align:center"><b>Resposta:</b> ${a}</div>
    <div class="abs" style="right:2mm;bottom:1.5mm;font-size:6.5pt;color:#b9ab98">${n}</div>
  </div>`;
};

const PTS_BG = { 1: P.mint, 2: P.yellow, 3: P.pink };
const mimicaCard = ([pts, t], n, rotulo = '🎭 MÍMICA', cor = C.green) => `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;background:${PASTELS[(n + 3) % PASTELS.length]}">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="title" style="font-size:10.5pt;color:${cor}">${rotulo}</span>
    <span style="font-size:8pt;font-weight:800;color:${C.red}">${'⭐'.repeat(pts)} ${pts} ponto${pts > 1 ? 's' : ''}</span>
  </div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${t.length > 34 ? 14 : 16}pt;font-weight:600;color:${C.ink};line-height:1.2">${t}</div>
  <div style="font-size:7pt;color:#8a7a6c;text-align:center">sem falar · 1 minuto</div>
</div>`;

const provavelCard = (t, n, rotulo = '👉 QUEM É MAIS PROVÁVEL DE…', cor = C.red, bg = PASTELS) => `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;background:${bg[n % bg.length]}">
  <div class="title" style="font-size:9.5pt;color:${cor}">${rotulo}</div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:15pt;font-weight:600;line-height:1.2;color:${C.green}">…${t}</div>
  <div style="font-size:7pt;color:#8a7a6c;text-align:center">conte até 3 e aponte!</div>
</div>`;

const ADULT_BG = ['#EEE7FB', '#F7E9F1'];
const adultoCard = (t, n) => `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;background:${ADULT_BG[n % 2]};color:#2B2340;box-shadow:inset 0 0 0 .8mm #CDBDF0">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="title" style="font-size:9.5pt;color:${C.purple}">👉 QUEM É MAIS PROVÁVEL DE…</span>
    <span style="font-size:7pt;font-weight:800;color:#fff;background:${C.purple};border-radius:2mm;padding:.4mm 1.8mm">ADULTOS</span>
  </div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:15pt;font-weight:600;line-height:1.2">…${t}</div>
  <div style="font-size:7pt;color:#7d6f99;text-align:center">conte até 3 e aponte!</div>
</div>`;
const adultoMimica = ([pts, t], n) => `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;background:${ADULT_BG[(n + 1) % 2]};color:#2B2340;box-shadow:inset 0 0 0 .8mm #CDBDF0">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="title" style="font-size:10.5pt;color:${C.purple}">🎭 MÍMICA · ADULTOS</span>
    <span style="font-size:8pt;font-weight:800;color:${C.red}">${'⭐'.repeat(pts)} ${pts} ponto${pts > 1 ? 's' : ''}</span>
  </div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${t.length > 34 ? 14 : 16}pt;font-weight:600;line-height:1.2">${t}</div>
  <div style="font-size:7pt;color:#7d6f99;text-align:center">sem falar · 1 minuto</div>
</div>`;

// ---------- 1. Como usar ----------
const lista = (itens) => `<table style="width:100%;border-collapse:collapse">
  ${itens.map(([e, a, b]) => `<tr><td class="emoji" style="width:9mm;font-size:12.5pt;padding:.6mm 0">${e}</td><td style="padding:.6mm 0"><b>${a}</b> <span style="color:#7a6a5c">· ${b}</span></td></tr>`).join('')}
</table>`;
const comoUsar = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`<rect x="0" y="0" width="210" height="62" fill="${C.green}"/>${K.scatterSnow(210, 62, 12, 9, '#ffffff35')}
    <path d="M0,62 Q52,72 105,62 T210,62 L210,70 L0,70 Z" fill="${C.green}"/>
    ${K.bunting(0, 16)}
    ${K.reindeerFace(172, 42, 0.24)}`)}
  <div class="abs" style="left:16mm;top:15mm;color:#fff">
    <div class="title" style="font-size:31pt;line-height:1">Kit Jogos da<br>Ceia de Natal</div>
    <div style="font-size:12pt;margin-top:3mm;font-weight:700;color:${C.goldLight}">Jogos para a família inteira rir junto 🎄</div>
  </div>
  <div class="abs" style="left:16mm;right:16mm;top:76mm;font-size:10.3pt;line-height:1.42">
    <div class="title" style="font-size:15pt;color:${C.red};margin-bottom:1.5mm">O que tem no kit</div>
    ${lista([
      ['🎲', 'Bingo de Natal', '20 cartelas diferentes + 30 fichas para sortear'],
      ['❓', 'Quiz de Natal', '40 perguntas em 3 níveis, com resposta'],
      ['🎭', 'Mímica natalina', '30 cartas com pontuação'],
      ['👉', 'Quem é mais provável de…', '30 cartas para rir da família'],
      ['🎁', 'Amigo secreto', 'papeizinhos do sorteio, lista de desejos e cartas de revelação'],
      ['🥂', 'Edição adultos', '20 cartas de "quem é mais provável" e 10 de mímica para festa de amigos e da firma'],
      ['🏆', 'Placar', 'para anotar os pontos e coroar o campeão'],
    ])}
    <div style="display:flex;gap:5mm;margin-top:5mm">
      <div class="panel" style="flex:1;padding:4.5mm 5mm">
        <div class="title" style="font-size:12.5pt;color:${C.green};margin-bottom:1mm">🧺 Você vai precisar de</div>
        <ul style="padding-left:5mm;font-size:9.6pt">
          <li>Tesoura</li>
          <li>Feijão ou milho para marcar o bingo</li>
          <li>Um pote ou saquinho para o sorteio</li>
          <li>O cronômetro do celular</li>
          <li>Prêmios: bombons, chocolates ou o que a família quiser</li>
        </ul>
      </div>
      <div class="panel" style="flex:1;padding:4.5mm 5mm">
        <div class="title" style="font-size:12.5pt;color:${C.red};margin-bottom:1mm">🖨️ Dicas de impressão</div>
        <ul style="padding-left:5mm;font-size:9.6pt">
          <li>Papel A4, em <b>tamanho real (100%)</b>.</li>
          <li>Imprima só o que for usar: as cartelas de bingo são 4 por folha.</li>
          <li>Papel mais grosso (120 g ou mais) deixa as cartas mais firmes.</li>
          <li>Não precisa imprimir esta página.</li>
        </ul>
      </div>
    </div>
    <div style="margin-top:5mm;background:${C.red};color:#fff;border-radius:5mm;padding:4.5mm 6mm">
      <div class="title" style="font-size:12.5pt;margin-bottom:1mm">⌨️ Coloque o nome da família</div>
      <div style="font-size:9.8pt">Abra este PDF no app grátis <b>Adobe Acrobat Reader</b> e toque no espaço pontilhado de qualquer cartela de bingo. Digite o sobrenome uma vez só: ele aparece sozinho nas 20 cartelas e no placar. No amigo secreto dá para digitar o valor, a data e o local. Prefere escrever à mão? É só imprimir.</div>
    </div>
  </div>
  <div class="abs small" style="left:16mm;right:16mm;bottom:5mm;text-align:center;color:#9a8a7c">Arquivo para uso pessoal. Não é permitido revender, compartilhar ou distribuir este material.</div>
</section>`;

// ---------- 2. Regras ----------
const regra = (emoji, titulo, cor, texto) => `<div class="panel" style="box-shadow:0 0 0 .6mm ${cor};padding:4.5mm 5mm">
  <div class="title" style="font-size:14pt;color:${cor};margin-bottom:1.5mm">${emoji} ${titulo}</div>
  <div style="font-size:10.6pt;line-height:1.5">${texto}</div>
</div>`;
const regras = () => `<section class="page dots">
  ${svgPage(`${K.bunting(2, 14)}`)}
  <div class="abs" style="left:14mm;right:14mm;top:26mm;text-align:center">
    <div class="title" style="font-size:26pt;color:${C.red}">Regras dos jogos</div>
    <div style="font-size:10.5pt;color:#7a6a5c">Leia em voz alta antes de começar. Valem combinados da família!</div>
  </div>
  <div class="abs" style="left:14mm;right:14mm;top:52mm;display:grid;grid-template-columns:1fr 1fr;gap:5mm">
    ${regra('🎲', 'Bingo de Natal', C.red, `<ol style="padding-left:4.5mm">
      <li>Cada pessoa recebe uma cartela e um punhado de feijões.</li>
      <li>Recorte as 30 fichas e coloque num pote.</li>
      <li>Alguém sorteia uma ficha e fala em voz alta. Quem tiver a figura na cartela, marca com um feijão.</li>
      <li>Completou uma <b>linha</b> (deitada, em pé ou na diagonal)? Grite <b>“Feliz Natal!”</b> e ganhe um prêmio pequeno.</li>
      <li>Quem completar a <b>cartela inteira</b> primeiro leva o prêmio grande.</li></ol>`)}
    ${regra('❓', 'Quiz de Natal', C.sky, `<ol style="padding-left:4.5mm">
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
    ${regra('👉', 'Quem é mais provável de…', C.pink, `<ol style="padding-left:4.5mm">
      <li>Uma pessoa lê a carta em voz alta: “Quem é mais provável de…”.</li>
      <li>Todo mundo conta até 3 e <b>aponta ao mesmo tempo</b> para quem tem mais a cara daquilo.</li>
      <li>Quem receber mais dedos apontados paga uma prenda.</li>
      <li>Ideias de prenda: cantar um trecho de música de Natal, imitar alguém da família, dançar por 10 segundos ou contar um mico do ano.</li></ol>`)}
  </div>
  <div class="abs panel" style="left:14mm;right:14mm;bottom:14mm;padding:4.5mm 6mm;font-size:10pt;text-align:center">
    <b style="color:${C.green}">Edição adultos:</b> as cartas lilás seguem as mesmas regras da mímica e do “quem é mais provável”. Separe-as quando houver crianças na roda. <br>
    <b style="color:${C.red}">Placar geral:</b> anote os pontos no placar, no fim do kit. A equipe com mais pontos é a <b>campeã da ceia</b> 🏆
  </div>
</section>`;

// ---------- Amigo secreto ----------
const amigoSorteio = () => `<section class="page">
  ${svgPage(`${K.confettiBand(44, 50, 8)}
    <rect x="10" y="10" width="190" height="62" rx="6" fill="${C.red}"/>
    <g transform="translate(10,10)">${K.scatterSnow(190, 62, 8, 17, '#ffffff30')}</g>
    ${K.star(22, 20, 4, C.yellow)}${K.star(188, 20, 4, C.yellow)}${K.star(30, 62, 2.5, '#fff')}${K.star(180, 62, 2.5, '#fff')}
    ${K.cutGrid(3, 7, 10, 80, 190, 207)}`)}
  <div class="abs" style="left:10mm;width:190mm;top:15mm;text-align:center;color:#fff">
    <div class="title" style="font-size:28pt;line-height:1">Amigo Secreto 🎁</div>
    <div style="font-size:10pt;margin-top:1mm;opacity:.95">Escreva um nome em cada papel, dobre e sorteie. Quem tirar o próprio nome, devolve e tira outro!</div>
    <div style="display:flex;justify-content:center;gap:5mm;margin-top:4mm;font-size:10.5pt;font-weight:700;align-items:flex-end">
      <span>Valor: R$</span>${field('as_valor', { w: '22mm', h: '7mm', size: 12, color: 'white', align: 'center', style: 'border-bottom-color:#ffffffaa' })}
      <span>Data:</span>${field('as_data', { w: '30mm', h: '7mm', size: 12, color: 'white', align: 'center', style: 'border-bottom-color:#ffffffaa' })}
      <span>Local:</span>${field('as_local', { w: '50mm', h: '7mm', size: 12, color: 'white', align: 'center', style: 'border-bottom-color:#ffffffaa' })}
    </div>
  </div>
  <div class="abs" style="left:10mm;top:80mm;width:190mm;height:207mm;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(7,1fr)">
    ${Array.from({ length: 21 }, (_, i) => `<div style="display:flex;flex-direction:column;justify-content:center;padding:0 5mm;background:${PASTELS[i % 6]}">
      <div style="font-size:9pt;font-weight:800;color:${[C.red, C.green, C.sky][i % 3]}">🎁 Você tirou:</div>
      <div class="blank" style="width:100%;height:9mm"></div>
    </div>`).join('')}
  </div>
</section>`;

const listaDesejos = () => cardsPage(Array.from({ length: 4 }, (_, i) => `<div style="padding:5mm 6mm;display:flex;flex-direction:column;gap:3.6mm;font-size:11pt;background:${[P.pink, P.mint, P.sky, P.yellow][i]}">
    <div class="title" style="font-size:16pt;color:${[C.red, C.green, C.sky, C.orange][i]};text-align:center">Minha lista de desejos</div>
    <div style="display:flex;align-items:flex-end;gap:1.5mm"><b>Nome:</b><span class="blank" style="flex:1;height:7mm"></span></div>
    <div style="display:flex;align-items:flex-end;gap:1.5mm"><b>Eu adoro:</b><span class="blank" style="flex:1;height:7mm"></span></div>
    <div style="display:flex;align-items:flex-end;gap:1.5mm"><b>Camiseta:</b><span class="blank" style="width:14mm;height:7mm"></span><b>Calçado:</b><span class="blank" style="width:14mm;height:7mm"></span></div>
    <div><b>3 ideias de presente:</b></div>
    ${[1, 2, 3].map((n) => `<div style="display:flex;align-items:flex-end;gap:1.5mm"><b style="color:${C.red}">${n}.</b><span class="blank" style="flex:1;height:7mm"></span></div>`).join('')}
    <div style="display:flex;align-items:flex-end;gap:1.5mm;margin-top:1mm"><b style="color:${C.red}">Por favor, NÃO me dê:</b><span class="blank" style="flex:1;height:7mm"></span></div>
    <div class="blank" style="width:100%;height:7mm"></div>
  </div>`), 2, 2, C.paper);

const cartaRevelacao = () => cardsPage(Array.from({ length: 6 }, (_, i) => `<div style="padding:4.5mm 6mm;display:flex;flex-direction:column;justify-content:space-between;font-size:10.5pt;background:${PASTELS[(i + 2) % 6]}">
    <div class="title" style="font-size:15pt;color:${[C.red, C.green, C.purple][i % 3]};text-align:center">🤫 Meu amigo secreto…</div>
    ${['é uma pessoa', 'adora', 'nunca sai de casa sem', 'tem a mania de'].map((t) => `<div style="display:flex;align-items:flex-end;gap:1.5mm"><span>…${t}</span><span class="blank" style="flex:1;height:7mm"></span></div>`).join('')}
    <div class="title" style="text-align:center;font-size:13pt;color:${C.red}">Quem é? 🎁</div>
  </div>`), 2, 3, C.paper);

// ---------- Placar ----------
const placar = () => `<section class="page dots">
  ${svgPage(`${K.bunting(2, 14)}${K.star(105, 34, 10, C.yellow)}${K.star(86, 39, 4.5, C.pink)}${K.star(124, 39, 4.5, C.sky)}${K.holly(22, 282, 0.4, 20)}${K.holly(188, 282, 0.4, -20)}`)}
  <div class="abs" style="left:14mm;right:14mm;top:46mm;text-align:center">
    <div class="title" style="font-size:30pt;color:${C.red};line-height:1">Placar da Ceia</div>
    <div style="display:flex;justify-content:center;align-items:flex-end;gap:2mm;font-size:13pt;margin-top:3mm">
      <span>Família</span>${field('familia', { w: '90mm', h: '9mm', size: 15, align: 'center', color: 'green' })}
    </div>
  </div>
  <table class="abs" style="left:14mm;right:14mm;top:76mm;width:182mm;border-collapse:collapse;font-size:10.5pt;background:#fff">
    <tr>${['Jogador ou equipe', 'Bingo', 'Quiz', 'Mímica', 'Prendas', 'Total'].map((h, i) => `<th class="title" style="background:${[C.green, C.red, C.sky, C.mint, C.pink, C.orange][i]};color:#fff;padding:2.5mm 1mm;font-weight:600;font-size:11pt;width:${i === 0 ? '58mm' : 'auto'};border:0.4mm solid #fff">${h}</th>`).join('')}</tr>
    ${Array.from({ length: 10 }, (_, r) => `<tr>${Array.from({ length: 6 }, () => `<td style="height:14mm;border:0.4mm solid #E3D6C1;background:${r % 2 ? '#fff' : C.cream}"></td>`).join('')}</tr>`).join('')}
  </table>
  <div class="abs" style="left:14mm;right:14mm;top:250mm;display:flex;align-items:flex-end;justify-content:center;gap:3mm;font-size:13pt">
    <span class="emoji" style="font-size:18pt">🏆</span><b class="title" style="color:${C.red};font-size:15pt">Campeão da ceia:</b><span class="blank" style="width:90mm;height:9mm"></span>
  </div>
</section>`;

const BINGO_CORES = [C.red, C.green, C.sky, C.orange, C.pink, C.purple];

module.exports = {
  title: 'Kit Jogos da Ceia de Natal',
  BINGO_CORES,
  pages: () => {
    const picks = K.bingoPicks(BINGO.length, 20, 2512);
    return [
      comoUsar(),
      regras(),
      ...chunk(picks, 4).map((grp, p) => cardsPage(grp.map((pick, i) => K.bingoCard(BINGO, pick, p * 4 + i + 1, 'BINGO DE NATAL', BINGO_CORES)), 2, 2)),
      K.fichasPage(BINGO),
      ...chunk(QUIZ.map((q, i) => quizCard(q, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      ...chunk(MIMICA.map((m, i) => mimicaCard(m, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      ...chunk(MAIS_PROVAVEL.map((t, i) => provavelCard(t, i + 1)), 10).map((c) => cardsPage(c, 2, 5)),
      amigoSorteio(),
      listaDesejos(),
      cartaRevelacao(),
      ...chunk([...ADULTOS_PROVAVEL.map((t, i) => adultoCard(t, i)), ...ADULTOS_MIMICA.map((m, i) => adultoMimica(m, i))], 10).map((c) => cardsPage(c, 2, 5)),
      placar(),
    ];
  },
};
