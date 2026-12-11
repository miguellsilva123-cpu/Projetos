// Renderiza os 3 Reels (1080x1920, 30 fps, com trilha) em 05-criativos/.
// Uso: node _gerador/reels/render.js [pasta-temporaria]
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const AQUI = __dirname;
const RAIZ = path.resolve(AQUI, '..', '..');
const SAIDA = path.join(RAIZ, '05-criativos');
const TMP = process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'reels-'));
const FPS = 30;
const roteiros = require('./roteiros.js');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(AQUI, 'reel.html'));
  await page.evaluate(() => document.fonts.ready);

  for (const r of roteiros) {
    const dir = path.join(TMP, r.arquivo);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    await page.evaluate((x) => window.carregar(x), r);
    const total = Math.round(r.duracao * FPS);
    for (let f = 0; f < total; f++) {
      await page.evaluate((t) => window.quadro(t), f / FPS);
      await page.screenshot({ path: path.join(dir, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    }
    const wav = path.join(TMP, r.arquivo + '.wav');
    const impactos = r.cenas.map((c) => c[0]).join(',');
    execFileSync('python3', ['-I', path.join(AQUI, 'trilha.py'), String(r.duracao), wav, impactos], { stdio: 'inherit' });
    fs.mkdirSync(path.join(SAIDA, r.pasta), { recursive: true });
    const mp4 = path.join(SAIDA, r.pasta, r.arquivo + '.mp4');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%05d.jpg'), '-i', wav,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4]);
    console.log('MP4 ', path.relative(RAIZ, mp4), `${r.duracao}s`);
  }
  await browser.close();
})();
