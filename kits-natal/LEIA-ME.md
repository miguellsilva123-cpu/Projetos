# Kits de Natal para imprimir (produto digital)

Dois kits em PDF, prontos para vender na Kiwify, na Hotmart ou por Pix + WhatsApp.

| Arquivo | O que é | Preço sugerido |
|---|---|---|
| [`Kit-Carta-do-Papai-Noel.pdf`](Kit-Carta-do-Papai-Noel.pdf) | 8 páginas: como usar, carta para escrever, carta para desenhar, resposta do Papai Noel, certificado de criança comportada, 2 envelopes para recortar, placa de porta + plaquinha dos biscoitos | R$ 12 a 15 |
| [`Kit-Jogos-da-Ceia-de-Natal.pdf`](Kit-Jogos-da-Ceia-de-Natal.pdf) | 19 páginas: como usar, regras, 20 cartelas de bingo diferentes + 30 fichas, 40 cartas de quiz (3 níveis, com resposta), 30 cartas de mímica, 30 cartas de "quem é mais provável de…", placar | R$ 15 a 19 |
| Combo "Natal Completo" (os dois) | | R$ 24 a 27 |
| Versão personalizada da carta (você digita o nome e a conquista e envia pronta) | | R$ 25 a 35 |

Imagens para a página de venda e o Instagram (1080x1350):
- [`capa-kit-carta-do-papai-noel.png`](capa-kit-carta-do-papai-noel.png)
- [`capa-kit-jogos-da-ceia.png`](capa-kit-jogos-da-ceia.png)

## Campos editáveis
- **Carta:** `nome` (digitado uma vez, aparece na resposta, no certificado, no envelope e na placa), `conquista` e `ps`.
- **Jogos:** `familia` (aparece nas 20 cartelas e no placar).
- O cliente abre no **Adobe Acrobat Reader** (grátis) ou no navegador do computador, digita e imprime. Se preferir, imprime em branco e escreve à mão.
- Para fazer a versão personalizada: abra o PDF no Acrobat Reader ou no Chrome, digite, e use "Imprimir > Salvar como PDF" para enviar o arquivo já preenchido.

## Como vender na Kiwify
1. Crie a conta (CPF e conta bancária) e clique em "Criar produto" > produto digital.
2. Suba o PDF como arquivo do produto e use a capa como imagem.
3. Defina o preço e copie o link de pagamento.
4. Coloque o link na bio e mande no WhatsApp. O cliente recebe o PDF por e-mail na hora.

## Direitos
Todos os desenhos foram feitos do zero em código (sem personagens licenciados). Fontes Fredoka, Nunito, Dancing Script e Great Vibes (licença OFL) e emojis Noto (licença OFL), todas de uso comercial liberado.

## Como gerar de novo
```bash
cd kits-natal/_gerador && npm install && node build.js ..
```
O texto e o design de cada página ficam em `carta.js` e `jogos.js`; `common.js` tem os desenhos e as cores; `capas.js` gera as imagens de divulgação.
