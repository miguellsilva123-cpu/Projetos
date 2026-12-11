// Gera os PDFs e a página de vendas a partir de _gerador/src e _gerador/config.json.
// Uso: node _gerador/build.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const G = __dirname;
const RAIZ = path.resolve(G, '..');
const SRC = path.join(G, 'src');
const TMP = path.join(G, '.tmp');
fs.mkdirSync(TMP, { recursive: true });

const config = JSON.parse(fs.readFileSync(path.join(G, 'config.json'), 'utf8'));
const exercicios = JSON.parse(fs.readFileSync(path.join(SRC, 'exercicios.json'), 'utf8'));
const lanches = JSON.parse(fs.readFileSync(path.join(SRC, 'lanches.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Campos ainda entre colchetes ficam marcados em amarelo para não passarem despercebidos.
function preencher(html) {
  // Primeiro dentro de atributos (sem marcação), depois no texto.
  html = html.replace(/="([^"]*)\{\{(\w+)\}\}([^"]*)"/g, (m, a, k, b) => `="${a}${esc(config[k] ?? '')}${b}"`);
  return html.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    const v = config[k];
    if (v === undefined) throw new Error(`Campo ${k} não existe no config.json`);
    return String(v).startsWith('[') ? `<span class="ph">${esc(v)}</span>` : esc(v);
  });
}

function biblioteca() {
  const niveis = [['n1', 'N1', 'Em casa, sem peso', 1], ['n2', 'N2', 'Halter ou elástico', 2], ['n3', 'N3', 'Academia', 3], ['alt', 'Alt.', 'Na academia', 0]];
  const barras = (q) => q ? `<div class="barras">${[1, 2, 3].map((i) => `<i${i <= q ? ' class="on"' : ''}></i>`).join('')}</div>` : '';
  return exercicios.map((e, i) => `
<section class="pagina">
  ${i === 0 ? '<h2 style="margin-bottom:5mm">Biblioteca de <span>exercícios</span></h2>' : ''}
  <div class="ex-cabeca"><span class="padrao">Treino ${e.treino} · ${esc(e.padrao)}</span><span class="num-ex">${i + 1} de ${exercicios.length}</span></div>
  <h2 class="ex-titulo">${esc(e.nome)}</h2>
  <p>${esc(e.para_que)}</p>
  ${niveis.map(([k, tag, onde, q]) => `
  <div class="nivel ${k}">
    <div class="tag">${tag}${barras(q)}</div>
    <div><h4>${esc(e[k].nome)} <span class="nota">· ${onde}</span></h4><p>${esc(e[k].como)}</p></div>
  </div>`).join('')}
  <div class="erros">
    <div class="caixa erro"><span class="rotulo">Erro comum</span>${esc(e.erro)}</div>
    <div class="caixa adapta"><span class="rotulo">Como adaptar</span>${esc(e.ajuste)}</div>
  </div>
</section>`).join('\n');
}

function cartoesLanches() {
  return lanches.map((l, i) => `
  <div class="lanche">
    <h4><span class="num">${i + 1}</span>${esc(l.nome)}</h4>
    <div class="prot"><b>${esc(l.prot)}</b><span>proteína</span></div>
    <p class="porcao">${esc(l.porcao)}</p>
    <p class="dica">${esc(l.dica)}</p>
  </div>`).join('');
}

function tabelaLanches() {
  return `<table class="compacta"><tr><th>#</th><th>Lanche</th><th>Proteína</th><th>Tipo</th><th>Min.</th></tr>${lanches
    .map((l, i) => `<tr><td>${i + 1}</td><td>${esc(l.nome)}</td><td>${esc(l.prot)}</td><td>${esc(l.tipo)}</td><td>${l.min}</td></tr>`)
    .join('')}</table>`;
}

const docs = [
  { src: 'ebook.html', out: '01-produto/Caneta-Sem-Perder-Musculo.pdf', extra: (h) => h.replace('<!--BIBLIOTECA-->', biblioteca()) },
  { src: 'lanches.html', out: '02-bonus/Bonus-20-Lanches-Proteicos.pdf', extra: (h) => h.replace('<!--LANCHES-->', cartoesLanches()).replace('<!--TABELA_LANCHES-->', tabelaLanches()) },
  { src: 'depois-da-caneta.html', out: '03-order-bump/Depois-da-Caneta.pdf', extra: (h) => h },
];

(async () => {
  fs.copyFileSync(path.join(SRC, 'livro.css'), path.join(TMP, 'livro.css'));
  fs.cpSync(path.join(SRC, 'fontes'), path.join(TMP, 'fontes'), { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const d of docs) {
    const html = preencher(d.extra(fs.readFileSync(path.join(SRC, d.src), 'utf8')));
    const tmp = path.join(TMP, d.src);
    fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const out = path.join(RAIZ, d.out);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.pdf({
      path: out,
      preferCSSPageSize: true,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;padding:0 13mm;font-family:Inter,sans-serif;font-size:7px;font-weight:700;color:#0b0c0e;text-align:right;"><span class="pageNumber"></span></div>',
    });
    console.log('PDF  ', d.out);
  }

  // Página de vendas
  const venda = preencher(fs.readFileSync(path.join(SRC, 'pagina-de-vendas.html'), 'utf8'));
  const vendaOut = path.join(RAIZ, '04-pagina-de-vendas/index.html');
  fs.mkdirSync(path.dirname(vendaOut), { recursive: true });
  fs.writeFileSync(vendaOut, venda);
  console.log('HTML ', '04-pagina-de-vendas/index.html');

  // Prévia da página de vendas (celular)
  const p2 = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p2.goto('file://' + vendaOut, { waitUntil: 'load' });
  await p2.waitForTimeout(400);
  await p2.screenshot({ path: path.join(RAIZ, '04-pagina-de-vendas/previa-celular.png'), fullPage: true });
  console.log('PNG  ', '04-pagina-de-vendas/previa-celular.png');

  await browser.close();
})();
