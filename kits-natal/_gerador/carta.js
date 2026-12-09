// Kit Carta do Papai Noel: páginas em HTML.
const K = require('./common');
const { C, field } = K;

const svgPage = (inner) => `<svg class="abs" style="left:0;top:0" width="210mm" height="297mm" viewBox="0 0 210 297">${inner}</svg>`;

// ---------- 1. Como usar ----------
const comoUsar = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`<rect x="0" y="0" width="210" height="62" fill="${C.red}"/>${K.scatterSnow(210, 62, 14, 3, '#ffffff40')}
    <path d="M0,62 Q52,72 105,62 T210,62 L210,70 L0,70 Z" fill="${C.red}"/>
    ${K.santaFace(170, 36, 0.24)}`)}
  <div class="abs" style="left:16mm;top:13mm;color:#fff">
    <div class="title" style="font-size:31pt;line-height:1">Kit Carta do<br>Papai Noel</div>
    <div style="font-size:12pt;margin-top:3mm;font-weight:600;opacity:.95">Como usar o seu kit ✨</div>
  </div>
  <div class="abs" style="left:16mm;right:16mm;top:80mm;font-size:11pt;line-height:1.45">
    <div class="title" style="font-size:15pt;color:${C.green};margin-bottom:2mm">O que tem no kit</div>
    <table style="width:100%;border-collapse:collapse;font-size:10.5pt">
      ${[
        ['📝', 'Carta para o Papai Noel', 'para crianças que já escrevem'],
        ['🖍️', 'Carta para desenhar', 'para os pequenos, com espaço para a mãozinha'],
        ['🎅', 'Resposta do Papai Noel', 'com o nome da criança e uma conquista do ano'],
        ['🏅', 'Certificado de Criança Comportada', 'oficial do Polo Norte'],
        ['✉️', '2 envelopes para recortar', 'um para o Papai Noel e um com a resposta'],
        ['🎁', 'Bônus: placa de porta e plaquinha dos biscoitos', ''],
      ].map(([e, a, b]) => `<tr><td class="emoji" style="width:9mm;font-size:13pt;padding:1mm 0">${e}</td><td style="padding:1mm 0"><b>${a}</b>${b ? ` <span style="color:#7a6a5c">· ${b}</span>` : ''}</td></tr>`).join('')}
    </table>

    <div style="display:flex;gap:6mm;margin-top:7mm">
      <div style="flex:1;background:#fff;border-radius:4mm;padding:5mm;border:0.4mm solid #EBDDC4">
        <div class="title" style="font-size:13pt;color:${C.red};margin-bottom:1.5mm">⌨️ Quer digitar o nome?</div>
        <ol style="padding-left:5mm;font-size:10pt">
          <li>Baixe o app grátis <b>Adobe Acrobat Reader</b> (celular ou computador).</li>
          <li>Abra este PDF por ele.</li>
          <li>Toque nos espaços pontilhados e digite. O <b>nome da criança</b> é digitado uma vez só e aparece sozinho na resposta, no certificado, no envelope e na placa.</li>
          <li>Salve e imprima.</li>
        </ol>
        <div class="small" style="margin-top:2mm;color:#7a6a5c">Alguns visualizadores (como a prévia do WhatsApp) não deixam digitar. Use o Acrobat Reader ou o navegador do computador.</div>
      </div>
      <div style="flex:1;background:#fff;border-radius:4mm;padding:5mm;border:0.4mm solid #EBDDC4">
        <div class="title" style="font-size:13pt;color:${C.green};margin-bottom:1.5mm">✍️ Prefere escrever à mão?</div>
        <div style="font-size:10pt">É só imprimir: os espaços em branco viram linhas pontilhadas para preencher com caneta.</div>
        <div class="title" style="font-size:13pt;color:${C.green};margin:4mm 0 1.5mm">🖨️ Dicas de impressão</div>
        <ul style="padding-left:5mm;font-size:10pt">
          <li>Papel A4, de preferência mais grosso (120 g a 180 g).</li>
          <li>Imprima em <b>tamanho real (100%)</b>.</li>
          <li>Não precisa imprimir esta página.</li>
        </ul>
      </div>
    </div>

    <div style="margin-top:7mm;background:${C.green};color:#fff;border-radius:4mm;padding:5mm 6mm">
      <div class="title" style="font-size:13pt;margin-bottom:1mm">🌟 Ideia para deixar mágico</div>
      <div style="font-size:10.2pt">A criança escreve a carta e deixa perto da árvore. Na noite do dia 24, troque a carta pela <b>resposta do Papai Noel</b> e pelo <b>certificado</b> dentro do envelope. Espalhe um pouquinho de farinha perto da porta: são as pegadas das renas!</div>
    </div>
  </div>
  <div class="abs small" style="left:16mm;right:16mm;bottom:9mm;text-align:center;color:#9a8a7c">Arquivo para uso pessoal. Não é permitido revender, compartilhar ou distribuir este material.</div>
</section>`;

// ---------- 2. Carta para escrever ----------
const cartaEscrever = () => `<section class="page">
  ${K.garland()}
  ${svgPage(`${K.holly(22, 278, 0.42, 20)}${K.holly(188, 278, 0.42, -20)}${K.snowflake(10, 150, 6, '#DCE9F2')}${K.snowflake(200, 110, 7, '#DCE9F2')}${K.snowflake(201, 205, 5, '#DCE9F2')}${K.snowflake(9, 230, 5, '#DCE9F2')}`)}
  <div class="abs" style="left:18mm;right:18mm;top:40mm">
    <div class="title" style="font-size:30pt;color:${C.red};text-align:center;line-height:1">Querido Papai Noel,</div>
    <div style="font-size:13pt;margin-top:8mm;line-height:11mm">
      Meu nome é <span class="blank" style="width:92mm"></span> e eu tenho <span class="blank" style="width:16mm"></span> anos.<br>
      Este ano eu fui uma criança:
    </div>
    <div style="font-size:12pt;display:flex;gap:6mm;margin-top:1mm">
      <span>☐ muito comportada</span><span>☐ comportada</span><span>☐ quase sempre comportada 😅</span>
    </div>
    <div style="font-size:13pt;margin-top:6mm">A coisa mais legal que eu fiz este ano foi:</div>
    <div class="lines" style="height:33mm;margin-top:1mm"></div>
    <div style="font-size:13pt;margin-top:5mm">Meus pedidos de Natal são:</div>
    <div style="font-size:13pt;line-height:11mm">
      ${[1, 2, 3].map((n) => `<div style="display:flex;gap:2mm"><b style="color:${C.green}">${n}.</b><span class="blank" style="flex:1"></span></div>`).join('')}
    </div>
    <div style="display:flex;gap:6mm;margin-top:7mm;align-items:flex-start">
      <div style="flex:1.25;height:66mm;border:0.6mm dashed ${C.gold};border-radius:4mm;position:relative">
        <div class="abs small" style="left:4mm;top:3mm;color:#9a8a7c;font-size:10pt">Um desenho para você, Papai Noel:</div>
      </div>
      <div style="flex:1;font-size:13pt;padding-top:16mm;text-align:center">
        <div class="script" style="font-size:20pt;color:${C.green}">Com carinho,</div>
        <div class="blank" style="width:100%;height:12mm;margin-top:4mm"></div>
        <div class="small" style="color:#9a8a7c;margin-top:1mm">seu nome</div>
      </div>
    </div>
  </div>
</section>`;

// ---------- 3. Carta para desenhar ----------
const cartaDesenhar = () => `<section class="page" style="background:#FFF9F0">
  ${svgPage(`
    ${K.snowflake(14, 62, 5, '#DCE9F2')}${K.snowflake(196, 72, 5, '#DCE9F2')}${K.snowflake(196, 120, 6, '#DCE9F2')}${K.snowflake(12, 120, 5, '#DCE9F2')}
    ${K.star(22, 22, 9)}${K.star(188, 24, 7)}${K.star(180, 50, 4, C.red)}${K.star(32, 46, 4, C.green)}
    ${K.gift(176, 268, 0.32, C.green)}${K.gift(152, 274, 0.22)}
  `)}
  <div class="abs" style="left:16mm;right:16mm;top:16mm;text-align:center">
    <div class="title" style="font-size:28pt;color:${C.green};line-height:1.05">Papai Noel,<br><span style="color:${C.red}">eu quero ganhar…</span></div>
  </div>
  <div class="abs" style="left:18mm;right:18mm;top:52mm;height:128mm;border:1.2mm solid ${C.red};border-radius:7mm;background:#fff">
    <div class="abs" style="left:0;right:0;bottom:4mm;text-align:center;color:#b3a594;font-size:10pt">Desenhe aqui o seu pedido 🖍️</div>
  </div>
  <div class="abs" style="left:18mm;top:188mm;width:84mm;height:84mm;border:0.8mm dashed ${C.green};border-radius:6mm;background:#fff;text-align:center">
    <div class="title" style="font-size:12.5pt;color:${C.green};margin-top:3mm">A minha mãozinha ✋</div>
    <div class="small" style="color:#9a8a7c">carimbe com tinta ou contorne com lápis</div>
  </div>
  <div class="abs" style="left:110mm;right:18mm;top:192mm;font-size:13pt">
    <div>Meu nome é</div>
    <div class="blank" style="width:100%;height:11mm"></div>
    <div style="margin-top:5mm">Tenho <span class="blank" style="width:16mm;height:9mm"></span> anos.</div>
    <div style="margin-top:6mm">Este ano eu fui:</div>
    <div style="font-size:24pt;margin-top:1mm;display:flex;gap:6mm" class="emoji"><span>😇</span><span>🙂</span><span>😅</span></div>
    <div class="small" style="color:#9a8a7c">pinte a carinha</div>
  </div>
</section>`;

// ---------- 4. Resposta do Papai Noel ----------
const resposta = () => `<section class="page" style="background:#FFFCF4">
  ${K.candyFrame(8, 4)}
  ${svgPage(`
    ${K.holly(26, 26, 0.5, -30)}${K.holly(184, 26, 0.5, 30)}
    ${K.santaFace(105, 46, 0.2)}
    ${K.snowflake(20, 150, 6, '#E3EDF4')}${K.snowflake(192, 175, 6, '#E3EDF4')}${K.snowflake(40, 262, 5, '#E3EDF4')}
    ${K.seal(166, 252, 17, 'POLO NORTE • CORREIO OFICIAL • ', K.star(166, 252, 7, '#A97A1E'))}
  `)}
  <div class="abs" style="left:24mm;right:24mm;top:70mm">
    <div style="text-align:right;font-size:11pt;color:#7a6a5c;font-style:italic">Polo Norte, 24 de dezembro de 2026</div>
    <div style="margin-top:5mm;display:flex;align-items:flex-end;gap:2mm">
      <span class="script" style="font-size:24pt;color:${C.red};line-height:1">Olá,</span>
      ${field('nome', { w: '110mm', h: '11mm', size: 20, color: 'red' })}
      <span class="script" style="font-size:24pt;color:${C.red};line-height:1">!</span>
    </div>
    <div style="font-size:12.6pt;line-height:1.62;margin-top:5mm;text-align:left">
      <p>Recebi a sua cartinha e li cada palavrinha com muito carinho, sentado pertinho da lareira, com uma xícara de chocolate quente.</p>
      <p style="margin-top:3mm">Os duendes me contaram que este ano você</p>
      ${field('conquista', { w: '100%', h: '17mm', size: 13, multi: true, color: 'green', style: 'display:block;margin-top:1mm;border-bottom:none;background-image:repeating-linear-gradient(to bottom, transparent 0, transparent 8.1mm, #CDBBA0 8.1mm, #CDBBA0 8.5mm)' })}
      <p style="margin-top:2mm">Fiquei muito orgulhoso de você!</p>
      <p style="margin-top:3mm">Já guardei os seus pedidos na minha lista especial. E lembre-se: o presente mais bonito do Natal é estar pertinho de quem a gente ama.</p>
      <p style="margin-top:3mm">Continue sendo essa criança gentil, curiosa e cheia de luz. A Mamãe Noel, os duendes e todas as renas mandaram um abraço bem apertado.</p>
    </div>
    <div style="margin-top:6mm;font-size:12.6pt">Com todo o carinho do Polo Norte,</div>
    <div class="vibes" style="font-size:40pt;color:${C.red};line-height:1.1;margin-top:1mm">Papai Noel</div>
    <div style="margin-top:4mm;display:flex;align-items:flex-end;gap:2mm;font-size:11pt;width:118mm">
      <b style="color:${C.green}">P.S.:</b>${field('ps', { w: '104mm', h: '9mm', size: 11, color: 'ink' })}
    </div>
  </div>
</section>`;

// ---------- 5. Certificado ----------
const certificado = () => `<section class="page" style="background:${C.cream}">
  ${svgPage(`
    <rect x="9" y="9" width="192" height="279" rx="4" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
    <rect x="13" y="13" width="184" height="271" rx="3" fill="none" stroke="${C.gold}" stroke-width=".7"/>
    ${K.holly(20, 20, 0.45, -45)}${K.holly(190, 20, 0.45, 45)}${K.holly(20, 277, 0.45, -135)}${K.holly(190, 277, 0.45, 135)}
    ${K.snowflake(36, 150, 6, '#E3EDF4')}${K.snowflake(176, 160, 6, '#E3EDF4')}
    ${K.star(105, 40, 11)}${K.star(84, 46, 5)}${K.star(126, 46, 5)}
    <path d="M92,222 L86,248 L95,242 L100,250 L104,224 Z" fill="${C.red}"/><path d="M118,222 L124,248 L115,242 L110,250 L106,224 Z" fill="${C.redDark}"/>
    ${K.seal(105, 205, 24, 'APROVADO • POLO NORTE • 2026 • ', K.star(105, 205, 10, '#A97A1E'))}
  `)}
  <div class="abs" style="left:20mm;right:20mm;top:62mm;text-align:center">
    <div class="title" style="font-size:15pt;color:${C.green};letter-spacing:3px">CERTIFICADO OFICIAL</div>
    <div class="title" style="font-size:33pt;color:${C.red};line-height:1.05;margin-top:2mm">Criança<br>Comportada</div>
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
  <div class="abs small" style="left:0;right:0;bottom:17mm;text-align:center;color:#8a7a6c">Emitido na Oficina de Brinquedos do Polo Norte · 24 de dezembro de 2026</div>
</section>`;

// ---------- 6 e 7. Envelopes ----------
// corpo 155 x 110 mm; abas laterais 18; aba de cima 55; aba de baixo 66
const X0 = 27.5, W = 155, Y0 = 85, H = 110;
const envelopeSvg = (front, flapSeal = true) => {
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
  ${flapSeal ? `<circle cx="${cx}" cy="${Y0 - 40}" r="8" fill="${C.red}"/><circle cx="${cx}" cy="${Y0 - 40}" r="6" fill="none" stroke="${C.redDark}" stroke-width=".6"/>${K.snowflake(cx, Y0 - 40, 4.2, '#fff', .7)}` : ''}
  ${front}`;
};
const envInstr = `<div class="abs small" style="left:14mm;right:14mm;top:10mm;text-align:center;color:#7a6a5c;font-size:9.5pt">
  ✂️ Recorte na linha contínua · dobre nas linhas tracejadas <b>para trás</b> (para o lado sem impressão) · cole as abas laterais e a de baixo · coloque a carta dobrada em 4 e feche
</div>`;

const envelopePara = () => `<section class="page">
  ${envInstr}
  ${svgPage(envelopeSvg(`
    ${K.stamp(X0 + W - 34, Y0 + 7, 26, 31, K.tree(X0 + W - 21, Y0 + 12, 0.17))}
    <g transform="translate(${X0 + W - 52},${Y0 + 22})" fill="none" stroke="${C.redDark}" stroke-width=".5" opacity=".7">
      <circle r="10"/><circle r="7.6"/><path d="M12,-4 q5,-3 10,0 t10,0 t10,0 M12,0 q5,-3 10,0 t10,0 t10,0 M12,4 q5,-3 10,0 t10,0 t10,0"/>
    </g>
    <text x="${X0 + W - 52}" y="${Y0 + 22.8}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="2.6" fill="${C.redDark}" opacity=".8">25·DEZ</text>
    <rect x="${X0 + 8}" y="${Y0 + 9}" width="42" height="9" rx="1.5" fill="none" stroke="${C.red}" stroke-width=".7"/>
    <text x="${X0 + 29}" y="${Y0 + 15.3}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="4.2" fill="${C.red}">URGENTE · NATAL</text>
    <text x="${X0 + 40}" y="${Y0 + 52}" font-family="Nunito" font-weight="700" font-size="4.4" fill="${C.green}">Para:</text>
    <text x="${X0 + 40}" y="${Y0 + 63}" font-family="Dancing Script" font-weight="700" font-size="10" fill="${C.red}">Papai Noel</text>
    <text x="${X0 + 40}" y="${Y0 + 71}" font-family="Nunito" font-size="4.2" fill="${C.ink}">Oficina de Brinquedos, Rua das Renas, nº 1</text>
    <text x="${X0 + 40}" y="${Y0 + 77}" font-family="Nunito" font-size="4.2" fill="${C.ink}">Polo Norte · CEP 25-12</text>
    <text x="${X0 + 10}" y="${Y0 + 98}" font-family="Nunito" font-weight="700" font-size="4" fill="${C.green}">De:</text>
    <line x1="${X0 + 19}" y1="${Y0 + 98.5}" x2="${X0 + 95}" y2="${Y0 + 98.5}" stroke="${C.line}" stroke-width=".45" stroke-dasharray=".6 .9"/>
    ${K.holly(X0 + 140, Y0 + 96, 0.2, 10)}
  `))}
</section>`;

const envelopeDe = () => `<section class="page">
  ${envInstr}
  ${svgPage(envelopeSvg(`
    ${K.stamp(X0 + W - 34, Y0 + 7, 26, 31, K.gift(X0 + W - 21, Y0 + 24, 0.2, C.green))}
    <g transform="translate(${X0 + W - 52},${Y0 + 22})" fill="none" stroke="${C.green}" stroke-width=".5" opacity=".7">
      <circle r="10"/><circle r="7.6"/><path d="M12,-4 q5,-3 10,0 t10,0 t10,0 M12,0 q5,-3 10,0 t10,0 t10,0 M12,4 q5,-3 10,0 t10,0 t10,0"/>
    </g>
    <text x="${X0 + W - 52}" y="${Y0 + 22.8}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="2.6" fill="${C.green}" opacity=".8">24·DEZ</text>
    <text x="${X0 + 8}" y="${Y0 + 13}" font-family="Fredoka" font-weight="700" font-size="5" fill="${C.red}">Correio do Polo Norte</text>
    <text x="${X0 + 8}" y="${Y0 + 19}" font-family="Nunito" font-size="3.6" fill="${C.ink}">Entrega especial via trenó 🛷</text>
    <text x="${X0 + 30}" y="${Y0 + 52}" font-family="Nunito" font-weight="700" font-size="4.4" fill="${C.green}">Para:</text>
    <text x="${X0 + 30}" y="${Y0 + 80}" font-family="Nunito" font-size="4.2" fill="${C.ink}">A casa mais iluminada da rua ✨</text>
    <text x="${X0 + 10}" y="${Y0 + 98}" font-family="Nunito" font-weight="700" font-size="4" fill="${C.green}">De:</text>
    <text x="${X0 + 19}" y="${Y0 + 98.6}" font-family="Dancing Script" font-weight="700" font-size="6" fill="${C.red}">Papai Noel, Polo Norte</text>
    ${K.santaHat(X0 + 140, Y0 + 92, 0.12, -10)}
  `))}
  <div class="abs" style="left:${X0 + 30}mm;top:${Y0 + 55}mm">${field('nome', { w: '110mm', h: '13mm', size: 22, color: 'red' })}</div>
</section>`;

// ---------- 8. Bônus: placa de porta + plaquinha dos biscoitos ----------
const bonus = () => `<section class="page">
  ${svgPage(`
    <rect x="15" y="12" width="180" height="128" rx="9" fill="${C.green}"/>
    <rect x="20" y="17" width="170" height="118" rx="6" fill="none" stroke="${C.goldLight}" stroke-width="1" stroke-dasharray="3 2"/>
    ${K.scatterSnow(180, 120, 12, 41, '#ffffff38').replace(/<g /g, '<g transform="translate(15,12)" ')}
    ${K.santaHat(40, 40, 0.28, -18)}
    ${K.holly(172, 34, 0.42, 20)}
    ${K.reindeerFace(105, 112, 0.26)}
    <line x1="0" y1="152" x2="210" y2="152" stroke="#B9B0A4" stroke-width=".4" stroke-dasharray="2 1.5"/>
    <text x="8" y="150.5" font-size="4" fill="#B9B0A4">✂</text>
    <rect x="25" y="166" width="160" height="116" rx="5" fill="${C.cream}" stroke="#9C9288" stroke-width=".45"/>
    <line x1="25" y1="224" x2="185" y2="224" stroke="#9C9288" stroke-width=".45" stroke-dasharray="2.2 1.6"/>
    <text x="105" y="222" text-anchor="middle" font-size="3" fill="#9C9288">dobre aqui</text>
    <g transform="rotate(180 105 195)">
      ${K.gift(45, 196, 0.22)}${K.candyCane(160, 182, 0.24, 10)}
    </g>
    ${K.gift(45, 256, 0.22)}${K.candyCane(160, 242, 0.24, 10)}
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
  pages: () => [comoUsar(), cartaEscrever(), cartaDesenhar(), resposta(), certificado(), envelopePara(), envelopeDe(), bonus()],
};
