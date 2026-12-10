// Kit Carta do Papai Noel: páginas em HTML.
const K = require('./common');
const { C, P, field, svgPage } = K;

const lista = (itens) => `<table style="width:100%;border-collapse:collapse;font-size:10.3pt">
  ${itens.map(([e, a, b]) => `<tr><td class="emoji" style="width:9mm;font-size:12.5pt;padding:.6mm 0">${e}</td><td style="padding:.6mm 0"><b>${a}</b>${b ? ` <span style="color:#7a6a5c">· ${b}</span>` : ''}</td></tr>`).join('')}
</table>`;

// ---------- 1. Como usar ----------
const comoUsar = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`<rect x="0" y="0" width="210" height="62" fill="${C.red}"/>${K.scatterSnow(210, 62, 12, 3, '#ffffff40')}
    <path d="M0,62 Q52,72 105,62 T210,62 L210,70 L0,70 Z" fill="${C.red}"/>
    ${K.bunting(0, 16)}
    ${K.santaFace(170, 38, 0.23)}`)}
  <div class="abs" style="left:16mm;top:15mm;color:#fff">
    <div class="title" style="font-size:31pt;line-height:1">Kit Carta do<br>Papai Noel</div>
    <div style="font-size:12pt;margin-top:3mm;font-weight:700;color:${C.goldLight}">Como usar o seu kit ✨</div>
  </div>
  <div class="abs" style="left:16mm;right:16mm;top:76mm;line-height:1.42">
    <div class="title" style="font-size:15pt;color:${C.green};margin-bottom:1.5mm">O que tem no kit</div>
    ${lista([
      ['📝', 'Carta para o Papai Noel', 'para crianças que já escrevem'],
      ['🖍️', 'Carta para desenhar', 'para os pequenos, com espaço para a mãozinha'],
      ['💌', 'Resposta do Papai Noel: versão emocionante', 'para ler e se emocionar'],
      ['😄', 'Resposta do Papai Noel: versão divertida', 'com renas e duendes trapalhões'],
      ['🏅', 'Certificado de Criança Comportada', 'oficial do Polo Norte'],
      ['🧝', 'Duende espião: carta de chegada + 8 bilhetes', 'para espalhar pela casa até o Natal'],
      ['✉️', '2 envelopes para recortar', 'um para o Papai Noel e um com a resposta'],
      ['🎁', 'Bônus: placa de porta e plaquinha dos biscoitos', ''],
    ])}
    <div style="display:flex;gap:5mm;margin-top:5mm">
      <div class="panel" style="flex:1;padding:4.5mm 5mm">
        <div class="title" style="font-size:12.5pt;color:${C.red};margin-bottom:1mm">⌨️ Quer digitar o nome?</div>
        <ol style="padding-left:5mm;font-size:9.6pt">
          <li>Baixe o app grátis <b>Adobe Acrobat Reader</b> (celular ou computador).</li>
          <li>Abra este PDF por ele.</li>
          <li>Toque nos espaços pontilhados e digite. O <b>nome da criança</b> é digitado uma vez só e aparece sozinho em todas as páginas. O mesmo vale para o nome do duende.</li>
          <li>Salve e imprima.</li>
        </ol>
        <div class="small" style="margin-top:1.5mm;color:#7a6a5c">A prévia do WhatsApp não deixa digitar. Use o Acrobat Reader ou o navegador do computador.</div>
      </div>
      <div class="panel" style="flex:1;padding:4.5mm 5mm">
        <div class="title" style="font-size:12.5pt;color:${C.green};margin-bottom:1mm">✍️ Prefere escrever à mão?</div>
        <div style="font-size:9.6pt">É só imprimir: os espaços em branco viram linhas pontilhadas para preencher com caneta.</div>
        <div class="title" style="font-size:12.5pt;color:${C.sky};margin:3mm 0 1mm">🖨️ Dicas de impressão</div>
        <ul style="padding-left:5mm;font-size:9.6pt">
          <li>Papel A4, de preferência mais grosso (120 g a 180 g).</li>
          <li>Imprima em <b>tamanho real (100%)</b>.</li>
          <li>Escolha <b>uma</b> das duas respostas do Papai Noel.</li>
          <li>Não precisa imprimir esta página.</li>
        </ul>
      </div>
    </div>
    <div style="margin-top:5mm;background:${C.green};color:#fff;border-radius:5mm;padding:4.5mm 6mm">
      <div class="title" style="font-size:12.5pt;margin-bottom:1mm">🌟 Ideia para deixar mágico</div>
      <div style="font-size:9.8pt">A criança escreve a carta e deixa perto da árvore. Na noite do dia 24, troque a carta pela <b>resposta do Papai Noel</b> e pelo <b>certificado</b> dentro do envelope. Espalhe um pouquinho de farinha perto da porta: são as pegadas das renas!</div>
    </div>
  </div>
  <div class="abs small" style="left:16mm;right:16mm;bottom:5mm;text-align:center;color:#9a8a7c">Arquivo para uso pessoal. Não é permitido revender, compartilhar ou distribuir este material.</div>
</section>`;

// ---------- 2. Carta para escrever ----------
const cartaEscrever = () => `<section class="page dots">
  ${svgPage(`${K.bunting(2, 14)}
    ${K.holly(20, 284, 0.4, 20)}${K.holly(190, 284, 0.4, -20)}
    ${K.star(7, 60, 3, C.yellow)}${K.star(203, 70, 3, C.pink)}${K.star(203, 160, 3, C.sky)}${K.star(7, 190, 3, C.mint)}`)}
  <div class="abs panel" style="left:11mm;right:11mm;top:27mm;bottom:21mm"></div>
  <div class="abs" style="left:19mm;right:19mm;top:34mm">
    <div class="title" style="font-size:30pt;color:${C.red};text-align:center;line-height:1">Querido Papai Noel,</div>
    <div style="font-size:13pt;margin-top:7mm;line-height:11mm">
      Meu nome é <span class="blank" style="width:90mm"></span> e eu tenho <span class="blank" style="width:16mm"></span> anos.<br>
      Este ano eu fui uma criança:
    </div>
    <div style="font-size:11.5pt;display:flex;gap:5mm;margin-top:1mm">
      <span>☐ muito comportada</span><span>☐ comportada</span><span>☐ quase sempre comportada 😅</span>
    </div>
    <div style="font-size:13pt;margin-top:6mm;color:${C.green};font-weight:800">A coisa mais legal que eu fiz este ano foi:</div>
    <div class="lines" style="height:33mm;margin-top:1mm"></div>
    <div style="font-size:13pt;margin-top:5mm;color:${C.green};font-weight:800">Meus pedidos de Natal são:</div>
    <div style="font-size:13pt;line-height:11mm">
      ${[[1, C.red], [2, C.sky], [3, C.orange]].map(([n, c]) => `<div style="display:flex;gap:2mm;align-items:center;height:11mm"><span class="title" style="color:#fff;background:${c};border-radius:50%;width:7mm;height:7mm;display:inline-flex;align-items:center;justify-content:center;font-size:11pt;line-height:1">${n}</span><span class="blank" style="flex:1;height:9mm"></span></div>`).join('')}
    </div>
    <div style="display:flex;gap:6mm;margin-top:6mm;align-items:flex-start">
      <div style="flex:1.25;height:60mm;border:0.7mm dashed ${C.pink};border-radius:4mm;position:relative;background:#FFFBFD">
        <div class="abs" style="left:4mm;top:3mm;color:#c48aa2;font-size:10pt">Um desenho para você, Papai Noel 🖍️</div>
      </div>
      <div style="flex:1;font-size:13pt;padding-top:14mm;text-align:center">
        <div class="script" style="font-size:22pt;color:${C.green}">Com carinho,</div>
        <div class="blank" style="width:100%;height:12mm;margin-top:4mm"></div>
        <div class="small" style="color:#9a8a7c;margin-top:1mm">seu nome</div>
      </div>
    </div>
  </div>
</section>`;

// ---------- 3. Carta para desenhar ----------
const cartaDesenhar = () => `<section class="page dots-pink">
  ${svgPage(`${K.confettiBand(5, 70, 9)}
    ${K.star(24, 22, 9, C.yellow)}${K.star(186, 24, 8, C.sky)}${K.star(176, 47, 4, C.pink)}${K.star(34, 46, 4, C.mint)}
    ${K.gift(178, 271, 0.3, C.sky, C.yellow)}${K.gift(154, 276, 0.22, C.pink, C.mint)}`)}
  <div class="abs" style="left:16mm;right:16mm;top:15mm;text-align:center">
    <div class="title" style="font-size:28pt;color:${C.green};line-height:1.05">Papai Noel,<br><span style="color:${C.red}">eu quero ganhar…</span></div>
  </div>
  <div class="abs" style="left:18mm;right:20mm;top:52mm;height:128mm;border:1.3mm solid ${C.red};border-radius:8mm;background:#fff;box-shadow:2mm 2mm 0 ${C.yellow}">
    <div class="abs" style="left:0;right:0;bottom:4mm;text-align:center;color:#b3a594;font-size:10pt">Desenhe aqui o seu pedido 🖍️</div>
  </div>
  <div class="abs" style="left:18mm;top:190mm;width:84mm;height:84mm;border:0.9mm dashed ${C.sky};border-radius:7mm;background:#fff;text-align:center">
    <div class="title" style="font-size:12.5pt;color:${C.sky};margin-top:3mm">A minha mãozinha ✋</div>
    <div class="small" style="color:#9a8a7c">carimbe com tinta ou contorne com lápis</div>
  </div>
  <div class="abs panel" style="left:108mm;right:18mm;top:190mm;height:64mm;padding:4mm 5mm;font-size:12.5pt">
    <div>Meu nome é</div>
    <div class="blank" style="width:100%;height:10mm"></div>
    <div style="margin-top:4mm">Tenho <span class="blank" style="width:16mm;height:9mm"></span> anos.</div>
    <div style="margin-top:4mm">Este ano eu fui:</div>
    <div style="font-size:23pt;margin-top:1mm;display:flex;gap:6mm" class="emoji"><span>😇</span><span>🙂</span><span>😅</span></div>
    <div class="small" style="color:#9a8a7c">pinte a carinha</div>
  </div>
</section>`;

// ---------- 4 e 5. Respostas do Papai Noel ----------
const cabecalhoResposta = () => `
  <div style="text-align:right;font-size:10.5pt;color:#7a6a5c;font-style:italic">Polo Norte, 24 de dezembro de 2026</div>
  <div style="margin-top:3mm;display:flex;align-items:flex-end;gap:2mm">
    <span class="script" style="font-size:24pt;color:${C.red};line-height:1">Olá,</span>
    ${field('nome', { w: '110mm', h: '11mm', size: 20, color: 'red' })}
    <span class="script" style="font-size:24pt;color:${C.red};line-height:1">!</span>
  </div>`;
const conquista = () => field('conquista', { w: '100%', h: '16mm', size: 12.5, multi: true, color: 'green', style: 'display:block;margin-top:.5mm;border-bottom:none;background-image:repeating-linear-gradient(to bottom, transparent 0, transparent 7.6mm, #CDBBA0 7.6mm, #CDBBA0 8mm)' });
const assinatura = (despedida) => `
  <div style="margin-top:3.5mm;font-size:12pt">${despedida}</div>
  <div class="vibes" style="font-size:38pt;color:${C.red};line-height:1.1">Papai Noel</div>
  <div style="margin-top:2mm;display:flex;align-items:flex-end;gap:2mm;font-size:11pt;width:118mm">
    <b style="color:${C.green}">P.S.:</b>${field('ps', { w: '104mm', h: '9mm', size: 11, color: 'ink' })}
  </div>`;

const respostaEmocionante = () => `<section class="page" style="background:#FFFCF4">
  ${K.candyFrame(8, 4)}
  ${svgPage(`
    ${K.holly(26, 26, 0.5, -30)}${K.holly(184, 26, 0.5, 30)}
    ${K.santaFace(105, 44, 0.19)}
    ${K.star(72, 34, 3, C.yellow)}${K.star(138, 32, 3.5, C.yellow)}${K.star(148, 52, 2.2, C.pink)}${K.star(62, 52, 2.2, C.sky)}
    ${K.seal(172, 264, 14, 'POLO NORTE • CORREIO OFICIAL • ', K.star(172, 264, 5.5, '#A97A1E'))}
  `)}
  <div class="abs" style="left:24mm;right:24mm;top:65mm">
    ${cabecalhoResposta()}
    <div style="font-size:11.7pt;line-height:1.52;margin-top:3mm">
      <p>Recebi a sua cartinha e li cada palavrinha com muito carinho, sentado pertinho da lareira. Sabia que eu guardo as cartas das crianças numa caixa especial? A sua já está lá, bem protegida.</p>
      <p style="margin-top:2.2mm">Os duendes me contaram que este ano você</p>
      ${conquista()}
      <p>Isso encheu o meu coração de alegria!</p>
      <p style="margin-top:2.2mm">Eu vejo você crescer a cada Natal e fico feliz de ver a pessoa linda que você está se tornando. Nunca se esqueça: a sua família ama você mais do que todas as estrelas do céu. E eu também.</p>
      <p style="margin-top:2.2mm">O presente mais bonito do Natal não cabe em nenhum embrulho: é o abraço de quem a gente ama. Então, hoje, abrace bem forte quem está do seu lado.</p>
    </div>
    ${assinatura('Com todo o amor do Polo Norte,')}
  </div>
</section>`;

const respostaDivertida = () => `<section class="page dots">
  ${svgPage(`${K.bunting(2, 14)}
    <rect x="11" y="24" width="188" height="263" rx="7" fill="#fff" stroke="${C.sky}" stroke-width="1.2"/>
    ${K.reindeerFace(36, 50, 0.16)}${K.elfFace(176, 56, 0.15)}
    ${K.star(105, 31, 3.5, C.yellow)}${K.star(93, 35, 1.8, C.pink)}${K.star(117, 35, 1.8, C.mint)}
  `)}
  <div class="abs" style="left:50mm;right:50mm;top:38mm;text-align:center">
    <div class="title" style="font-size:12pt;color:${C.sky};letter-spacing:1px">NOTÍCIAS FRESQUINHAS DO</div>
    <div class="title" style="font-size:26pt;color:${C.red};line-height:1">Polo Norte</div>
  </div>
  <div class="abs" style="left:22mm;right:22mm;top:64mm">
    ${cabecalhoResposta()}
    <div style="font-size:11.5pt;line-height:1.5;margin-top:3mm">
      <p>Aqui é o Papai Noel, escrevendo direto do Polo Norte com as mãos um pouquinho geladas (desculpe a letra!).</p>
      <p style="margin-top:2mm">Sua cartinha chegou bem na hora do lanche das renas. A Cometa quase comeu o envelope, mas eu salvei a tempo! Os duendes, que são muito fofoqueiros, me contaram que este ano você</p>
      ${conquista()}
      <p>Dei tanta risada de alegria que a minha barriga balançou igual gelatina!</p>
      <p style="margin-top:2mm">Aqui na oficina está uma correria: tem duende embrulhando presente, duende testando brinquedo e um duende que dormiu dentro de uma caixa (estamos procurando ele até agora). Sua cartinha já está pendurada na parede, bem ao lado da minha xícara de chocolate quente.</p>
      <p style="margin-top:2mm">Na noite de Natal, deixe uma luz acesa para o trenó achar a sua casa, combinado?</p>
    </div>
    ${assinatura('Um abraço do tamanho do Polo Norte,')}
  </div>
</section>`;

// ---------- 6. Certificado ----------
const certificado = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`
    ${K.confettiBand(21, 70, 8.5, 210, 297)}
    <rect x="9" y="9" width="192" height="279" rx="5" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
    <rect x="13" y="13" width="184" height="271" rx="4" fill="#fff" stroke="${C.gold}" stroke-width=".7"/>
    ${K.holly(20, 20, 0.45, -45)}${K.holly(190, 20, 0.45, 45)}${K.holly(20, 277, 0.45, -135)}${K.holly(190, 277, 0.45, 135)}
    ${K.star(105, 40, 11, C.yellow)}${K.star(84, 46, 5, C.pink)}${K.star(126, 46, 5, C.sky)}${K.star(70, 52, 3, C.mint)}${K.star(140, 52, 3, C.orange)}
    <path d="M92,222 L86,248 L95,242 L100,250 L104,224 Z" fill="${C.red}"/><path d="M118,222 L124,248 L115,242 L110,250 L106,224 Z" fill="${C.sky}"/>
    ${K.seal(105, 205, 24, 'APROVADO • POLO NORTE • 2026 • ', K.star(105, 205, 10, '#A97A1E'))}
  `)}
  <div class="abs" style="left:20mm;right:20mm;top:62mm;text-align:center">
    <div class="title" style="font-size:15pt;color:${C.green};letter-spacing:3px">CERTIFICADO OFICIAL</div>
    <div class="title" style="font-size:34pt;line-height:1.05;margin-top:2mm"><span style="color:${C.red}">Criança</span><br><span style="color:${C.sky}">Comportada</span></div>
    <div style="font-size:12.5pt;margin-top:8mm">O Polo Norte certifica que</div>
    <div style="margin-top:3mm">${field('nome', { w: '150mm', h: '16mm', size: 26, align: 'center', color: 'red' })}</div>
    <div style="font-size:12.5pt;line-height:1.6;margin-top:6mm;padding:0 6mm">
      foi uma criança muito comportada em <b>2026</b>: espalhou gentileza, ajudou quem precisava e ganhou um lugar de honra na <b style="color:${C.green}">Lista dos Bonzinhos</b> do Papai Noel.
    </div>
  </div>
  <div class="abs" style="left:24mm;width:58mm;top:236mm;text-align:center">
    <div class="vibes" style="font-size:28pt;color:${C.red};line-height:1">Papai Noel</div>
    <div style="border-top:0.4mm solid ${C.ink};margin-top:1mm;padding-top:1mm;font-size:9.5pt">Papai Noel</div>
  </div>
  <div class="abs" style="right:24mm;width:58mm;top:236mm;text-align:center">
    <div class="vibes" style="font-size:28pt;color:${C.green};line-height:1">Duende Chefe</div>
    <div style="border-top:0.4mm solid ${C.ink};margin-top:1mm;padding-top:1mm;font-size:9.5pt">Chefe dos Duendes</div>
  </div>
  <div class="abs small" style="left:0;right:0;bottom:19mm;text-align:center;color:#8a7a6c">Emitido na Oficina de Brinquedos do Polo Norte · 24 de dezembro de 2026</div>
</section>`;

// ---------- 7 e 8. Duende espião ----------
const duendeChegada = () => `<section class="page dots-mint">
  ${svgPage(`${K.bunting(2, 14, [C.green, C.red, C.yellow, C.mint, C.red, C.sky])}
    ${K.elfFace(105, 66, 0.3)}
    ${K.star(58, 42, 4, C.yellow)}${K.star(152, 36, 5, C.yellow)}${K.star(162, 72, 3, C.pink)}${K.star(46, 76, 3, C.sky)}
    ${K.gift(14, 280, 0.2, C.red, C.yellow)}${K.gift(196, 280, 0.2, C.sky, C.yellow)}`)}
  <div class="abs panel" style="left:18mm;right:18mm;top:104mm;height:170mm"></div>
  <div class="abs" style="left:26mm;right:26mm;top:111mm">
    <div class="title" style="font-size:30pt;color:${C.green};text-align:center;line-height:1">Cheguei! 🎉</div>
    <div style="margin-top:5mm;display:flex;align-items:flex-end;gap:2mm;justify-content:center">
      <span class="script" style="font-size:22pt;color:${C.red};line-height:1">Oi,</span>
      ${field('nome', { w: '100mm', h: '11mm', size: 20, color: 'red', align: 'center' })}
      <span class="script" style="font-size:22pt;color:${C.red};line-height:1">!</span>
    </div>
    <div style="font-size:12pt;line-height:1.6;margin-top:5mm">
      <p>Eu sou o duende espião do Papai Noel e o meu nome é</p>
      <div style="text-align:center;margin:1mm 0 2mm">${field('duende', { w: '90mm', h: '11mm', size: 18, align: 'center', color: 'green' })}</div>
      <p>Vim voando lá do Polo Norte para passar o mês de dezembro aqui com você. Todas as noites, enquanto você dorme, eu volto ao Polo Norte e conto ao Papai Noel tudo o que vi durante o dia.</p>
      <p style="margin-top:2.5mm">Fique de olho: de vez em quando eu vou deixar bilhetinhos pela casa, com recados e missões especiais. 👀</p>
      <p style="margin-top:2.5mm"><b style="color:${C.red}">Só uma regra:</b> não pode encostar em mim, senão a minha magia some!</p>
    </div>
    <div class="script" style="font-size:20pt;color:${C.green};text-align:right;margin-top:4mm">Até amanhã! 💚</div>
  </div>
</section>`;

const BILHETES = [
  ['👀', 'Estou de olho!', 'Vim do Polo Norte só para ver como você está se comportando.'],
  ['⭐', 'Já contei!', 'Hoje eu vi você ajudando em casa. O Papai Noel ficou todo orgulhoso!'],
  ['🤗', 'Missão do dia', 'Dar um abraço bem apertado em alguém da família.'],
  ['🧸', 'Psiu!', 'Arrume seus brinquedos antes de dormir, que eu vou conferir.'],
  ['📝', 'Missão do dia', 'Falar “por favor” e “obrigado” o dia inteiro. Eu estou anotando!'],
  ['😅', 'Desculpa a bagunça!', 'Fiquei com saudade das renas e fiz uma farra. Me ajuda a arrumar?'],
  ['🎅', 'Recado do Papai Noel', 'Faltam poucos dias! Ele mandou dizer que está muito feliz com você.'],
  ['💚', 'Hora de voltar', 'Obrigado por esse Natal tão especial. Até o ano que vem!'],
];
const TIT = [C.red, C.sky, C.green, C.orange, C.pink, C.purple, C.red, C.green];
const bilhetes = () => K.cardsPage(BILHETES.map(([e, t, m], i) => `<div style="padding:4.5mm 5.5mm;display:flex;flex-direction:column;background:${K.PASTELS[i % 6]}">
    <div style="display:flex;align-items:center;gap:2.5mm">
      <span class="emoji" style="font-size:20pt">${e}</span>
      <span class="title" style="font-size:15pt;color:${TIT[i]}">${t}</span>
    </div>
    <div style="flex:1;display:flex;align-items:center;font-size:12.5pt;font-weight:700;line-height:1.35">${m}</div>
    <div style="display:flex;align-items:flex-end;justify-content:flex-end;gap:1mm;font-size:9.5pt;color:#7a6a5c">
      <span>—</span>${field('duende', { w: '36mm', h: '6mm', size: 10, align: 'center', color: 'green' })}<span>, seu duende espião</span>
    </div>
  </div>`), 2, 4, C.paper);

// ---------- 9 e 10. Envelopes ----------
// corpo 155 x 110 mm; abas laterais 18; aba de cima 55; aba de baixo 66
const X0 = 27.5, W = 155, Y0 = 85, H = 110;
const envelopeSvg = (front) => {
  const x1 = X0 + W, y1 = Y0 + H, cx = X0 + W / 2;
  const cut = `stroke="#9C9288" stroke-width=".45" fill="#FFFDF8"`;
  return `
  <path d="M${X0},${Y0} L${cx - 26},${Y0 - 48} Q${cx},${Y0 - 57} ${cx + 26},${Y0 - 48} L${x1},${Y0}" ${cut}/>
  <path d="M${X0},${y1} L${X0 + 10},${y1 + 60} Q${X0 + 12},${y1 + 66} ${X0 + 18},${y1 + 66} L${x1 - 18},${y1 + 66} Q${x1 - 12},${y1 + 66} ${x1 - 10},${y1 + 60} L${x1},${y1}" ${cut}/>
  <path d="M${X0},${Y0 + 4} L${X0 - 18},${Y0 + 22} L${X0 - 18},${y1 - 22} L${X0},${y1 - 4}" ${cut}/>
  <path d="M${x1},${Y0 + 4} L${x1 + 18},${Y0 + 22} L${x1 + 18},${y1 - 22} L${x1},${y1 - 4}" ${cut}/>
  <rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="${C.cream}" stroke="#9C9288" stroke-width=".45" stroke-dasharray="2.2 1.6"/>
  <g font-family="Nunito" font-size="3.2" fill="#9C9288">
    <text x="${cx}" y="${Y0 - 24}" text-anchor="middle">aba de fechar</text>
    <text x="${cx}" y="${y1 + 40}" text-anchor="middle">passe cola aqui</text>
    <text transform="translate(${X0 - 9},${Y0 + H / 2}) rotate(-90)" text-anchor="middle">cola</text>
    <text transform="translate(${x1 + 9},${Y0 + H / 2}) rotate(90)" text-anchor="middle">cola</text>
  </g>
  <circle cx="${cx}" cy="${Y0 - 40}" r="8" fill="${C.red}"/><circle cx="${cx}" cy="${Y0 - 40}" r="6" fill="none" stroke="${C.redDark}" stroke-width=".6"/>${K.snowflake(cx, Y0 - 40, 4.2, '#fff', 0.7)}
  ${front}`;
};
const envInstr = `<div class="abs small" style="left:14mm;right:14mm;top:10mm;text-align:center;color:#7a6a5c;font-size:9.5pt">
  ✂️ Recorte na linha contínua · dobre nas linhas tracejadas <b>para trás</b> (para o lado sem impressão) · cole as abas laterais e a de baixo · coloque a carta dobrada em 4 e feche
</div>`;
const carimbo = (cor, data) => `
    <g transform="translate(${X0 + W - 52},${Y0 + 22})" fill="none" stroke="${cor}" stroke-width=".5" opacity=".7">
      <circle r="10"/><circle r="7.6"/><path d="M12,-4 q5,-3 10,0 t10,0 t10,0 M12,0 q5,-3 10,0 t10,0 t10,0 M12,4 q5,-3 10,0 t10,0 t10,0"/>
    </g>
    <text x="${X0 + W - 52}" y="${Y0 + 22.8}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="2.6" fill="${cor}" opacity=".8">${data}</text>`;
const faixaListrada = (y) => {
  let s = '';
  for (let i = 0; i < 31; i++) s += `<rect x="${X0 + i * 5}" y="${y}" width="5" height="3" fill="${i % 2 ? C.sky : C.red}"/>`;
  return s;
};

const envelopePara = () => `<section class="page">
  ${envInstr}
  ${svgPage(envelopeSvg(`
    ${faixaListrada(Y0)}${faixaListrada(Y0 + H - 3)}
    ${K.stamp(X0 + W - 34, Y0 + 8, 26, 31, K.tree(X0 + W - 21, Y0 + 13, 0.17))}
    ${carimbo(C.redDark, '25·DEZ')}
    <rect x="${X0 + 8}" y="${Y0 + 10}" width="42" height="9" rx="1.5" fill="none" stroke="${C.red}" stroke-width=".7"/>
    <text x="${X0 + 29}" y="${Y0 + 16.3}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="4.2" fill="${C.red}">URGENTE · NATAL</text>
    <text x="${X0 + 40}" y="${Y0 + 52}" font-family="Nunito" font-weight="700" font-size="4.4" fill="${C.green}">Para:</text>
    <text x="${X0 + 40}" y="${Y0 + 63}" font-family="Dancing Script" font-weight="700" font-size="10" fill="${C.red}">Papai Noel</text>
    <text x="${X0 + 40}" y="${Y0 + 71}" font-family="Nunito" font-size="4.2" fill="${C.ink}">Oficina de Brinquedos, Rua das Renas, nº 1</text>
    <text x="${X0 + 40}" y="${Y0 + 77}" font-family="Nunito" font-size="4.2" fill="${C.ink}">Polo Norte · CEP 25-12</text>
    <text x="${X0 + 10}" y="${Y0 + 97}" font-family="Nunito" font-weight="700" font-size="4" fill="${C.green}">De:</text>
    <line x1="${X0 + 19}" y1="${Y0 + 97.5}" x2="${X0 + 95}" y2="${Y0 + 97.5}" stroke="${C.line}" stroke-width=".45" stroke-dasharray=".6 .9"/>
    ${K.holly(X0 + 140, Y0 + 93, 0.2, 10)}
  `))}
</section>`;

const envelopeDe = () => `<section class="page">
  ${envInstr}
  ${svgPage(envelopeSvg(`
    ${faixaListrada(Y0)}${faixaListrada(Y0 + H - 3)}
    ${K.stamp(X0 + W - 34, Y0 + 8, 26, 31, K.gift(X0 + W - 21, Y0 + 25, 0.2, C.green))}
    ${carimbo(C.green, '24·DEZ')}
    <text x="${X0 + 8}" y="${Y0 + 14}" font-family="Fredoka" font-weight="700" font-size="5" fill="${C.red}">Correio do Polo Norte</text>
    <text x="${X0 + 8}" y="${Y0 + 20}" font-family="Nunito" font-size="3.6" fill="${C.ink}">Entrega especial via trenó 🛷</text>
    <text x="${X0 + 30}" y="${Y0 + 52}" font-family="Nunito" font-weight="700" font-size="4.4" fill="${C.green}">Para:</text>
    <text x="${X0 + 30}" y="${Y0 + 80}" font-family="Nunito" font-size="4.2" fill="${C.ink}">A casa mais iluminada da rua ✨</text>
    <text x="${X0 + 10}" y="${Y0 + 97}" font-family="Nunito" font-weight="700" font-size="4" fill="${C.green}">De:</text>
    <text x="${X0 + 19}" y="${Y0 + 97.6}" font-family="Dancing Script" font-weight="700" font-size="6" fill="${C.red}">Papai Noel, Polo Norte</text>
    ${K.santaHat(X0 + 140, Y0 + 89, 0.12, -10)}
  `))}
  <div class="abs" style="left:${X0 + 30}mm;top:${Y0 + 55}mm">${field('nome', { w: '110mm', h: '13mm', size: 22, color: 'red' })}</div>
</section>`;

// ---------- 11. Bônus: placa de porta + plaquinha dos biscoitos ----------
const bonus = () => `<section class="page">
  ${svgPage(`
    <rect x="15" y="12" width="180" height="128" rx="9" fill="${C.green}"/>
    <g transform="translate(15,12)">${K.confettiBand(31, 46, 8, 180, 128, [C.yellow, C.pink, C.sky, '#ffffff', C.orange])}</g>
    <rect x="20" y="17" width="170" height="118" rx="6" fill="none" stroke="${C.goldLight}" stroke-width="1" stroke-dasharray="3 2"/>
    ${K.santaHat(42, 42, 0.28, -18)}
    ${K.holly(170, 36, 0.42, 20)}
    ${K.reindeerFace(105, 112, 0.26)}
    <line x1="0" y1="152" x2="210" y2="152" stroke="#B9B0A4" stroke-width=".4" stroke-dasharray="2 1.5"/>
    <text x="8" y="150.5" font-size="4" fill="#B9B0A4">✂</text>
    <rect x="25" y="166" width="160" height="116" rx="5" fill="${P.yellow}" stroke="#9C9288" stroke-width=".45"/>
    <line x1="25" y1="224" x2="185" y2="224" stroke="#9C9288" stroke-width=".45" stroke-dasharray="2.2 1.6"/>
    <text x="105" y="222" text-anchor="middle" font-size="3" fill="#9C9288">dobre aqui</text>
    <g transform="rotate(180 105 195)">
      ${K.gift(45, 196, 0.22, C.sky, C.yellow)}${K.candyCane(160, 182, 0.24, 10)}
    </g>
    ${K.gift(45, 256, 0.22, C.sky, C.yellow)}${K.candyCane(160, 242, 0.24, 10)}
  `)}
  <div class="abs" style="left:15mm;width:180mm;top:24mm;text-align:center;color:#fff">
    <div class="title" style="font-size:36pt;line-height:1.02">Papai Noel,<br><span style="color:${C.goldLight}">pare aqui!</span></div>
    <div style="font-size:11.5pt;margin-top:4mm">Aqui mora uma criança comportada:</div>
    <div style="margin-top:1mm">${field('nome', { w: '120mm', h: '11mm', size: 20, align: 'center', color: 'white', style: 'border-bottom-color:#ffffff99' })}</div>
  </div>
  <div class="abs" style="left:25mm;width:160mm;top:172mm;height:46mm;transform:rotate(180deg);text-align:center">
    <div class="title" style="font-size:19pt;color:${C.red};margin-top:6mm">Biscoitos para o Papai Noel 🍪</div>
    <div class="title" style="font-size:13pt;color:${C.green};margin-top:2mm">e cenouras para as renas 🥕</div>
  </div>
  <div class="abs" style="left:25mm;width:160mm;top:230mm;height:46mm;text-align:center">
    <div class="title" style="font-size:19pt;color:${C.red};margin-top:6mm">Biscoitos para o Papai Noel 🍪</div>
    <div class="title" style="font-size:13pt;color:${C.green};margin-top:2mm">e cenouras para as renas 🥕</div>
  </div>
  <div class="abs small" style="left:0;right:0;top:156mm;text-align:center;color:#9a8a7c">Recorte as duas peças. Pendure a placa na porta e dobre a plaquinha ao meio para deixar perto do prato de biscoitos.</div>
</section>`;

module.exports = {
  title: 'Kit Carta do Papai Noel',
  pages: () => [comoUsar(), cartaEscrever(), cartaDesenhar(), respostaEmocionante(), respostaDivertida(), certificado(), duendeChegada(), bilhetes(), envelopePara(), envelopeDe(), bonus()],
};
