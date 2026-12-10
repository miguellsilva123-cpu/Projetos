// Kit Jogos de Réveillon: páginas em HTML.
const K = require('./common');
const { C, P, PASTELS, field, svgPage, cardsPage, chunk } = K;

const BINGO = [
  ['🥂', 'Brinde'], ['🍾', 'Espumante'], ['🎆', 'Fogos'], ['🎇', 'Estrelinha'], ['🕛', 'Meia-noite'],
  ['🍇', 'Uvas'], ['🌊', 'Ondas'], ['🍀', 'Sorte'], ['🌹', 'Flores'], ['👗', 'Roupa branca'],
  ['💛', 'Amarelo'], ['❤️', 'Vermelho'], ['💚', 'Verde'], ['🍲', 'Lentilha'], ['🌙', 'Lua'],
  ['⭐', 'Estrela'], ['🎉', 'Festa'], ['🎊', 'Confete'], ['🎶', 'Música'], ['💃', 'Dança'],
  ['📸', 'Foto'], ['📅', 'Calendário'], ['🎯', 'Metas'], ['🏖️', 'Praia'], ['🥳', 'Alegria'],
  ['⏳', 'Contagem'], ['🔔', 'Badalada'], ['💸', 'Dinheiro'], ['🙏', 'Gratidão'], ['🕊️', 'Paz'],
];

const RETRO = [
  'Qual foi o momento mais engraçado do seu ano?', 'Qual foi a comida mais gostosa que você comeu em 2026?',
  'Que viagem ou passeio marcou o seu ano?', 'Qual música não saiu da sua cabeça em 2026?',
  'Quem da família mais te surpreendeu este ano?', 'Qual foi o seu maior mico de 2026?',
  'O que você aprendeu de novo este ano?', 'Qual foi a melhor notícia que você recebeu?',
  'Se 2026 fosse um filme, qual seria o título?', 'Qual foi a sua série ou filme favorito do ano?',
  'Pelo que você mais agradece em 2026?', 'Qual hábito você quer deixar em 2026?',
  'Qual é a sua maior meta para 2027?', 'Que lugar você quer conhecer em 2027?',
  'Descreva o seu 2026 em uma palavra.', 'Qual conquista deste ano te encheu de orgulho?',
  'Qual foi o dia mais feliz do seu ano?', 'Quem você quer abraçar mais vezes em 2027?',
  'Qual foi a coisa mais corajosa que você fez este ano?', 'Que conselho você daria para o você de janeiro de 2026?',
];

const PLACAS = [
  ['Partiu<br>2027!', '🥂', C.purple, C.yellow],
  ['Saúde, paz<br>e muito Pix', '💸', C.green, C.yellow],
  ['Meta:<br>ficar rico', '🤑', C.orange, '#fff'],
  ['Em 2027 eu começo<br>a dieta (juro!)', '🥗', C.pink, '#fff'],
  ['Feliz<br>Ano-Novo!', '✨', C.sky, C.yellow],
  ['Meia-noite<br>e eu aqui', '🕛', C.red, C.yellow],
];

const CORES = [C.purple, C.sky, C.orange, C.pink, C.mint, C.red];

// ---------- 1. Como usar + regras ----------
const comoUsar = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`<rect x="0" y="0" width="210" height="62" fill="#2B2D6E"/>
    ${K.confettiBand(12, 60, 62, 210, 62, [C.yellow, C.pink, C.sky, C.mint, '#fff'])}
    <path d="M0,62 Q52,72 105,62 T210,62 L210,70 L0,70 Z" fill="#2B2D6E"/>
    ${K.star(176, 30, 12, C.yellow)}${K.star(158, 48, 5, C.pink)}${K.star(192, 50, 4, C.sky)}`)}
  <div class="abs" style="left:16mm;top:14mm;color:#fff">
    <div class="title" style="font-size:31pt;line-height:1">Kit Jogos de<br>Réveillon 2027</div>
    <div style="font-size:12pt;margin-top:3mm;font-weight:700;color:${C.yellow}">Para a virada mais divertida da família 🎆</div>
  </div>
  <div class="abs" style="left:16mm;right:16mm;top:76mm;font-size:10.3pt;line-height:1.42">
    <div class="title" style="font-size:15pt;color:${C.purple};margin-bottom:1.5mm">O que tem no kit</div>
    <table style="width:100%;border-collapse:collapse">
      ${[
        ['🎲', 'Bingo da Virada', '12 cartelas diferentes + 30 fichas para sortear'],
        ['🗓️', 'Retrospectiva 2026 da família', '20 cartas de perguntas para relembrar o ano'],
        ['📸', 'Plaquinhas para fotos', '6 plaquinhas engraçadas para a foto da meia-noite'],
      ].map(([e, a, b]) => `<tr><td class="emoji" style="width:9mm;font-size:12.5pt;padding:.6mm 0">${e}</td><td style="padding:.6mm 0"><b>${a}</b> <span style="color:#7a6a5c">· ${b}</span></td></tr>`).join('')}
    </table>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:5mm">
      <div class="panel" style="padding:4.5mm 5mm;box-shadow:0 0 0 .6mm ${C.purple}">
        <div class="title" style="font-size:13pt;color:${C.purple};margin-bottom:1mm">🎲 Bingo da Virada</div>
        <ol style="padding-left:4.5mm;font-size:9.8pt">
          <li>Cada pessoa recebe uma cartela e feijões para marcar.</li>
          <li>Recorte as fichas e sorteie de um pote, falando em voz alta.</li>
          <li>Fez uma <b>linha</b>? Grite <b>“Feliz 2027!”</b> e ganhe um prêmio pequeno.</li>
          <li>Cartela cheia leva o prêmio grande.</li>
        </ol>
      </div>
      <div class="panel" style="padding:4.5mm 5mm;box-shadow:0 0 0 .6mm ${C.sky}">
        <div class="title" style="font-size:13pt;color:${C.sky};margin-bottom:1mm">🗓️ Retrospectiva 2026</div>
        <ol style="padding-left:4.5mm;font-size:9.8pt">
          <li>Embaralhe as cartas e coloque no centro da mesa.</li>
          <li>Na sua vez, pegue uma carta e responda em voz alta.</li>
          <li>Todo mundo pode comentar e completar a história.</li>
          <li>Não quer responder? Passe a carta e pague uma prenda!</li>
        </ol>
      </div>
      <div class="panel" style="padding:4.5mm 5mm;box-shadow:0 0 0 .6mm ${C.orange}">
        <div class="title" style="font-size:13pt;color:${C.orange};margin-bottom:1mm">📸 Plaquinhas</div>
        <div style="font-size:9.8pt">Recorte, cole num palito de churrasco ou num canudo de papel com fita adesiva e deixe num copo perto da mesa para as fotos da virada.</div>
      </div>
      <div class="panel" style="padding:4.5mm 5mm;box-shadow:0 0 0 .6mm ${C.pink}">
        <div class="title" style="font-size:13pt;color:${C.pink};margin-bottom:1mm">⌨️ Nome da família</div>
        <div style="font-size:9.8pt">Abra o PDF no app grátis <b>Adobe Acrobat Reader</b> e digite o sobrenome em qualquer cartela: ele aparece sozinho nas 12. Prefere escrever à mão? É só imprimir.</div>
      </div>
    </div>
    <div class="panel" style="margin-top:5mm;padding:4mm 6mm;font-size:9.8pt">
      <b style="color:${C.purple}">🖨️ Impressão:</b> papel A4 em tamanho real (100%), de preferência mais grosso (120 g ou mais) para as plaquinhas ficarem firmes. Não precisa imprimir esta página.
    </div>
  </div>
  <div class="abs small" style="left:16mm;right:16mm;bottom:5mm;text-align:center;color:#9a8a7c">Arquivo para uso pessoal. Não é permitido revender, compartilhar ou distribuir este material.</div>
</section>`;

// ---------- Retrospectiva ----------
const retroCard = (q, n) => `<div style="padding:4mm 5.5mm;display:flex;flex-direction:column;background:${PASTELS[(n + 1) % PASTELS.length]}">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <span class="title" style="font-size:10.5pt;color:${CORES[n % CORES.length] === C.mint ? C.green : CORES[n % CORES.length]}">🗓️ RETROSPECTIVA 2026</span>
    <span style="font-size:7pt;color:#9a8a7c">${n + 1}/20</span>
  </div>
  <div class="title" style="flex:1;display:flex;align-items:center;justify-content:center;text-align:center;font-size:15pt;font-weight:600;line-height:1.22;color:${C.ink}">${q}</div>
  <div style="font-size:7pt;color:#8a7a6c;text-align:center">responda em voz alta · todo mundo pode comentar</div>
</div>`;

// ---------- Plaquinhas ----------
const placa = ([texto, emoji, cor, cor2], i) => `<div style="display:flex;align-items:center;justify-content:center;position:relative">
  <svg class="abs" style="left:0;top:0" width="100%" height="100%" viewBox="0 0 190 138" preserveAspectRatio="none">
    <rect x="14" y="10" width="162" height="98" rx="20" fill="${cor}"/>
    <polygon points="${i % 2 ? '130,104 150,104 156,126' : '40,104 60,104 34,126'}" fill="${cor}"/>
    <rect x="20" y="16" width="150" height="86" rx="15" fill="none" stroke="#ffffff70" stroke-width="1.2" stroke-dasharray="4 3"/>
  </svg>
  <div style="position:relative;text-align:center;color:#fff;margin-top:-10mm">
    <div class="emoji" style="font-size:42pt;line-height:1">${emoji}</div>
    <div class="title" style="font-size:${texto.length > 30 ? 34 : 46}pt;line-height:1.02;color:${cor2};margin-top:2mm">${texto}</div>
  </div>
</div>`;
const placasPage = (grp, p) => `<section class="page">
  ${svgPage(K.cutGrid(1, 2))}
  <div class="abs" style="left:10mm;top:10mm;width:190mm;height:277mm;display:grid;grid-template-rows:1fr 1fr">${grp.map((x, i) => placa(x, p * 2 + i)).join('')}</div>
  <div class="abs small" style="left:0;right:0;bottom:3mm;text-align:center;color:#9a8a7c">Recorte em volta do balão e cole num palito de churrasco.</div>
</section>`;

module.exports = {
  title: 'Kit Jogos de Réveillon',
  pages: () => {
    const picks = K.bingoPicks(BINGO.length, 12, 3112);
    return [
      comoUsar(),
      ...chunk(picks, 4).map((grp, p) => cardsPage(grp.map((pick, i) => K.bingoCard(BINGO, pick, p * 4 + i + 1, 'BINGO DA VIRADA', CORES)), 2, 2)),
      K.fichasPage(BINGO),
      ...chunk(RETRO.map((q, i) => retroCard(q, i)), 10).map((c) => cardsPage(c, 2, 5)),
      ...chunk(PLACAS, 2).map((g, p) => placasPage(g, p)),
    ];
  },
};
