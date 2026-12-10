// Gera os PDFs dos kits: HTML -> PDF (Playwright) -> campos editáveis (pdf-lib).
// Uso: node build.js <pasta-de-saida> [carta|jogos|reveillon]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { PDFDocument, StandardFonts, rgb, TextAlignment, PDFName, PDFNumber, defaultTextFieldAppearanceProvider } = require('pdf-lib');

const KITS = {
  carta: { mod: './carta', file: 'Kit-Carta-do-Papai-Noel.pdf' },
  jogos: { mod: './jogos', file: 'Kit-Jogos-da-Ceia-de-Natal.pdf' },
  reveillon: { mod: './reveillon', file: 'Kit-Jogos-de-Reveillon.pdf' },
};
const COLORS = {
  ink: [0.23, 0.16, 0.13],
  red: [0.75, 0.15, 0.18],
  green: [0.12, 0.36, 0.23],
  white: [1, 1, 1],
};
const PX_TO_PT = 0.75; // 96 px por polegada -> 72 pt por polegada

async function render(browser, kit, outDir) {
  const k = require(kit.mod);
  const html = require('./common').doc(k.title, k.pages());
  const htmlFile = path.join(outDir, '.tmp-' + path.basename(kit.file, '.pdf') + '.html');
  fs.writeFileSync(htmlFile, html);
  const page = await browser.newPage();
  await page.goto('file://' + htmlFile);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const fields = await page.evaluate(() => {
    const pages = [...document.querySelectorAll('.page')];
    const out = [];
    document.querySelectorAll('[data-field]').forEach((el) => {
      const pg = el.closest('.page');
      const pr = pg.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      out.push({
        name: el.dataset.field, page: pages.indexOf(pg),
        x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height,
        size: Number(el.dataset.size), align: el.dataset.align, multi: el.dataset.multi === '1', color: el.dataset.color,
      });
    });
    return out;
  });

  const pdfBytes = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.close();
  fs.unlinkSync(htmlFile);
  return { pdfBytes, fields, title: k.title };
}

async function addFields({ pdfBytes, fields, title }) {
  const pdf = await PDFDocument.load(pdfBytes);
  pdf.setTitle(title);
  pdf.setAuthor('');
  pdf.setCreator('');
  pdf.setProducer('');
  const pages = pdf.getPages();
  const form = pdf.getForm();
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);

  // Mesmo nome = mesmo campo: digita uma vez e aparece em todas as páginas.
  const byName = new Map();
  for (const f of fields) {
    if (!byName.has(f.name)) byName.set(f.name, []);
    byName.get(f.name).push(f);
  }
  for (const [name, list] of byName) {
    const tf = form.createTextField(name);
    if (list[0].multi) tf.enableMultiline();
    tf.acroField.setDefaultAppearance(`/${font.name} ${list[0].size} Tf 0 g`);
    for (const f of list) {
      const page = pages[f.page];
      const H = page.getHeight();
      const c = COLORS[f.color] || COLORS.ink;
      tf.addToPage(page, {
        x: f.x * PX_TO_PT, y: H - (f.y + f.h) * PX_TO_PT, width: f.w * PX_TO_PT, height: f.h * PX_TO_PT,
        textColor: rgb(...c), backgroundColor: undefined, borderColor: undefined, borderWidth: 0, font,
      });
      const widgets = tf.acroField.getWidgets();
      const w = widgets[widgets.length - 1];
      w.setDefaultAppearance(`/${font.name} ${f.size} Tf ${c.join(' ')} rg`);
      const q = f.align === 'center' ? 1 : f.align === 'right' ? 2 : 0;
      w.dict.set(PDFName.of('Q'), pdf.context.obj(q));
    }
    tf.setAlignment(list[0].align === 'center' ? TextAlignment.Center : TextAlignment.Left);
  }
  // cada pedaço do campo respeita o próprio alinhamento (Q): esquerda na carta, centro no certificado
  for (const name of byName.keys()) {
    const tf = form.getTextField(name);
    tf.updateAppearances(font, (field, widget, f) => {
      const q = widget.dict.lookup(PDFName.of('Q'));
      const v = q instanceof PDFNumber ? q.asNumber() : 0;
      field.acroField.setQuadding(v);
      return defaultTextFieldAppearanceProvider(field, widget, f);
    });
    tf.acroField.setQuadding(0);
  }

  // Recurso de fonte no formulário, para os leitores de PDF desenharem o texto digitado.
  const acro = form.acroForm.dict;
  acro.set(PDFName.of('DR'), pdf.context.obj({ Font: { [font.name]: font.ref } }));
  acro.set(PDFName.of('DA'), pdf.context.obj(`/${font.name} 12 Tf 0 g`));
  // sem regenerar na hora de salvar, senão o pdf-lib apaga o alinhamento de cada pedaço
  return pdf.save({ updateFieldAppearances: false });
}

(async () => {
  const outDir = path.resolve(process.argv[2] || '.');
  const only = process.argv[3];
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const [key, kit] of Object.entries(KITS)) {
    if (only && only !== key) continue;
    const r = await render(browser, kit, outDir);
    const bytes = await addFields(r);
    fs.writeFileSync(path.join(outDir, kit.file), bytes);
    console.log(`${kit.file}: ${(bytes.length / 1024).toFixed(0)} KB, ${r.fields.length} campos`);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
