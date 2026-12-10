// Gera imagens de divulgação 1080x1350 a partir de prévias das páginas.
// Uso: node capas.js <pasta-com-pngs> <pasta-de-saida>
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { css, C } = require('./common');
const dir = path.resolve(process.argv[2]);
const out = path.resolve(process.argv[3]);
const img = (f) => 'file://' + path.join(dir, f);
const capa = (titulo, sub, cor, pags, itens) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css()}
body{width:1080px;height:1350px;background:${cor};overflow:hidden;position:relative}
.pg{position:absolute;width:430px;box-shadow:0 18px 40px rgba(0,0,0,.35);border-radius:6px}
</style></head><body>
<div class="abs title" style="left:0;right:0;top:70px;text-align:center;color:#fff;font-size:86px;line-height:1">${titulo}</div>
<div class="abs" style="left:0;right:0;top:${titulo.includes('<br>') ? 255 : 175}px;text-align:center;color:${C.goldLight};font-size:34px;font-weight:800">${sub}</div>
<img class="pg" src="${img(pags[0])}" style="left:70px;top:430px;transform:rotate(-8deg)">
<img class="pg" src="${img(pags[2])}" style="left:580px;top:430px;transform:rotate(8deg)">
<img class="pg" src="${img(pags[1])}" style="left:325px;top:390px;z-index:2">
<div class="abs" style="left:60px;right:60px;bottom:60px;background:#fff;border-radius:28px;padding:26px 30px;display:flex;justify-content:space-around;font-size:28px;font-weight:800;color:${C.ink}">${itens.map((t) => `<span>${t}</span>`).join('')}</div>
</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const jobs = [
    ['capa-kit-carta-do-papai-noel.png', capa('Kit Carta do<br>Papai Noel', 'PDF para imprimir · digite o nome da criança', C.red, ['c-05.png', 'c-04.png', 'c-06.png'], ['💌 2 respostas', '🏅 Certificado', '🧝 Duende', '✉️ Envelopes'])],
    ['capa-kit-jogos-da-ceia.png', capa('Jogos da<br>Ceia de Natal', 'PDF para imprimir · jogos para a família toda', C.green, ['j-09.png', 'j-03.png', 'j-20.png'], ['🎲 Bingo', '❓ Quiz', '🎭 Mímica', '🎁 Amigo secreto'])],
    ['capa-kit-jogos-de-reveillon.png', capa('Jogos de<br>Réveillon', 'PDF para imprimir · para a virada em família', '#2B2D6E', ['r-06.png', 'r-02.png', 'r-08.png'], ['🎲 Bingo da Virada', '🗓️ Retrospectiva', '📸 Plaquinhas'])],
  ];
  for (const [f, html] of jobs) {
    const tmp = path.join(dir, 'tmp-capa.html');
    fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, f) });
    fs.unlinkSync(tmp);
  }
  await b.close();
})();
