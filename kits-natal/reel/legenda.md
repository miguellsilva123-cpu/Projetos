# Reel de lançamento: legenda e roteiro

Vídeo: `reel-kits-natal.mp4` (1080x1920, 38 s, trilha "Jingle Bells" sintetizada, sem narração).

## Opções de primeira linha

1. **Curiosidade (recomendada):** Esse ano o Papai Noel vai responder a cartinha do seu filho, com o nome dele e tudo. *(84 caracteres)*
2. **Número concreto:** 3 kits para imprimir em casa que resolvem a cartinha, a ceia e a virada do ano. *(79)*
3. **Identificação:** Se a ceia aí na sua casa sempre termina com todo mundo no celular, isso aqui é para você. *(89)*

A 1 é a recomendada porque repete a promessa do gancho do vídeo, e quem lê a legenda tem a mesma surpresa de quem assiste.

## Legenda pronta para colar

```
Esse ano o Papai Noel vai responder a cartinha do seu filho, com o nome dele e tudo.

Montei 3 kits para imprimir em casa:

🎅 Carta do Papai Noel: a criança escreve a cartinha, o Noel responde (versão emocionante ou divertida) e ainda vem certificado de criança comportada, envelope do Polo Norte e bilhetes do duende espião.

Jogos da Ceia: bingo natalino com 20 cartelas, quiz da família, mímica, "quem é mais provável de…", amigo secreto prontinho e uma parte só para os adultos.

Réveillon: bingo da virada, retrospectiva do ano em família e placas divertidas para foto.

Você compra, recebe o PDF na hora no e-mail, digita o nome da criança uma vez e ele aparece em todas as páginas. Depois é só imprimir.

Comenta NATAL que eu te mando o link dos kits.

#cartadopapainoel #natalcomcriancas #jogosdenatal #ceiadenatal #imprimiveis
```

## Roteiro do vídeo (texto na tela e legenda animada)

| # | Tela | Fala / legenda |
|---|---|---|
| 1 | O Papai Noel *respondeu* a cartinha! | O Papai Noel respondeu a cartinha! |
| 2 | Com o *nome* da criança (carta, resposta, certificado) | Com esse kit ele responde de verdade, com o nome da criança na carta e no certificado. |
| 3 | Direto do *Polo Norte* (duende, envelope, bilhetes) | Ainda vem envelope do Polo Norte e bilhetes do duende espião para espalhar pela casa. |
| 4 | E na noite do dia 24… (bingo, quiz, mímica) | E para a noite do dia 24 tem bingo, quiz e mímica, |
| 5 | Amigo secreto *prontinho* | e até amigo secreto pronto para a família inteira. |
| 6 | Como funciona: Você compra / Recebe o PDF na hora / Digita o nome e imprime | Você compra, recebe o PDF na hora no seu e-mail, digita o nome e imprime em casa. |
| 7 | Tem até para a virada (kit Réveillon) | E tem até o kit de Réveillon para fechar o ano com a família rindo junto. |
| 8 | Comenta **NATAL** que eu te mando o link dos kits | Comenta NATAL que eu te mando o link dos kits. |

## Para refazer o vídeo

- Trilha: `python3 trilha.py trilha.wav` (Jingle Bells, domínio público, sintetizada do zero, sem direitos de terceiros).
- `cenas.json` é o roteiro do Remotion (template da skill de reel, com um tipo de cena `imagem` a mais). As imagens das cenas são páginas dos PDFs renderizadas.
