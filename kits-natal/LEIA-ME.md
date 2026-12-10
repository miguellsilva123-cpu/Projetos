# Kits de Natal para imprimir (produto digital)

Dois kits em PDF, prontos para vender na Kiwify, na Hotmart ou por Pix + WhatsApp.

| Arquivo | O que é | Preço sugerido |
|---|---|---|
| [`Kit-Carta-do-Papai-Noel.pdf`](Kit-Carta-do-Papai-Noel.pdf) | 11 páginas: como usar, carta para escrever, carta para desenhar, resposta do Papai Noel em 2 versões (emocionante e divertida), certificado, duende espião (carta de chegada + 8 bilhetes), 2 envelopes, placa de porta + plaquinha dos biscoitos | R$ 12 a 15 |
| [`Kit-Jogos-da-Ceia-de-Natal.pdf`](Kit-Jogos-da-Ceia-de-Natal.pdf) | 25 páginas: como usar, regras, 20 cartelas de bingo + 30 fichas, 40 cartas de quiz, 30 de mímica, 30 de "quem é mais provável de…", amigo secreto (papeizinhos, lista de desejos, cartas de revelação), edição adultos (30 cartas), placar | R$ 15 a 19 |
| [`Kit-Jogos-de-Reveillon.pdf`](Kit-Jogos-de-Reveillon.pdf) | 10 páginas: como usar e regras, 12 cartelas do Bingo da Virada + 30 fichas, 20 cartas de Retrospectiva 2026 da família, 6 plaquinhas para fotos | R$ 12 a 15 |
| Combo "Natal Completo" (carta + jogos da ceia) | | R$ 24 a 27 |
| Combo "Festas de Fim de Ano" (os três) | | R$ 29 a 37 |
| Versão personalizada da carta (você digita o nome e a conquista e envia pronta) | | R$ 25 a 35 |

Imagens para a página de venda e o Instagram (1080x1350):
- [`capa-kit-carta-do-papai-noel.png`](capa-kit-carta-do-papai-noel.png)
- [`capa-kit-jogos-da-ceia.png`](capa-kit-jogos-da-ceia.png)
- [`capa-kit-jogos-de-reveillon.png`](capa-kit-jogos-de-reveillon.png)

## Campos editáveis
- **Carta:** `nome` (digitado uma vez, aparece nas duas respostas, no certificado, na carta do duende, no envelope e na placa), `duende` (nome do duende, aparece na carta de chegada e nos 8 bilhetes), `conquista` e `ps`.
- **Jogos da ceia:** `familia` (20 cartelas e placar) e, no amigo secreto, `as_valor`, `as_data` e `as_local`.
- **Réveillon:** `familia` (12 cartelas).
- O cliente abre no **Adobe Acrobat Reader** (grátis) ou no navegador do computador, digita e imprime. Se preferir, imprime em branco e escreve à mão.
- Para fazer a versão personalizada: abra o PDF no Acrobat Reader ou no Chrome, digite, e use "Imprimir > Salvar como PDF" para enviar o arquivo já preenchido.
- A edição adultos fica em cartas lilás, para separar quando houver crianças na roda.

## Como vender na Kiwify
1. Crie a conta (CPF e conta bancária) e clique em "Criar produto" > produto digital.
2. Suba o PDF como arquivo do produto e use a capa como imagem.
3. Defina o preço e copie o link de pagamento.
4. Coloque o link na bio e mande no WhatsApp. O cliente recebe o PDF por e-mail na hora.

## Direitos
Todos os desenhos foram feitos do zero em código (sem personagens licenciados). Fontes Fredoka, Nunito, Dancing Script, Great Vibes e Playfair Display (licença OFL) e emojis Noto (licença OFL), todas de uso comercial liberado.

## Como gerar de novo
```bash
cd kits-natal/_gerador && npm install && node build.js ..
```
O texto e o design de cada página ficam em `carta.js`, `jogos.js` e `reveillon.js`; `common.js` tem os desenhos e as cores; `capas.js` gera as imagens de divulgação.
