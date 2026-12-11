# Caneta Sem Perder Músculo

Produto montado a partir do "Plano do produto: treino para homens que usam caneta emagrecedora" (10/dez/2026).
Ebook de treino de força para homens emagrecendo com caneta · R$ 47 · order bump R$ 24,90 · anúncios a partir de 15/dez/2026.

## O que está pronto

| Pasta | Arquivo | O que é |
|---|---|---|
| `01-produto/` | `Caneta-Sem-Perder-Musculo.pdf` | Ebook de 36 páginas (A5, lê bem no celular): os 6 módulos, biblioteca com os 8 exercícios em 3 níveis + alternativa, semáforo, treino de 20 min, mapa da semana, tracker para imprimir, perguntas frequentes e referências |
| `01-produto/` | `Planilha-Treino-12-Semanas.xlsx` | 34 sessões (136 linhas) com sequência A/B pronta, séries, repetições e descanso de cada fase, campo de carga e aviso automático **SUBA** pela regra de progressão |
| `02-bonus/` | `Bonus-Painel-de-Acompanhamento.xlsx` | Painel para Google Sheets: metas de proteína e água calculadas, diário de 84 dias com as 3 metas e o semáforo, resumo semanal (meta 15/21) e gráfico de peso × força |
| `02-bonus/` | `Bonus-20-Lanches-Proteicos.pdf` | 20 lanches de pouco volume com porção e proteína aproximada |
| `03-order-bump/` | `Depois-da-Caneta.pdf` | Guia de 8 páginas: treino de manutenção, faixa de alerta de peso, comida sem o remédio e plano dos primeiros 90 dias |
| `04-pagina-de-vendas/` | `index.html` + `previa-celular.png` | Página pronta para hospedar, com espaço para o pixel. O preço e o botão de compra aparecem só no final, depois de a pessoa ver o que tem dentro |
| `05-criativos/` | 6 vídeos MP4 + `roteiros-e-textos.md` | Os 3 primeiros Reels em versão orgânica e versão para anúncio, roteiros dos 10 ganchos, textos do anúncio e legendas |
| `06-anuncios/` | `Controle-Diario-Anuncios.xlsx` | Controle diário por criativo (15/dez a 31/jan) com as regras de parada calculadas sozinhas, ponto de equilíbrio e cenários |

## Antes de publicar: o que só você pode fazer

1. **Colar o link do checkout** em `_gerador/config.json` e rodar `node _gerador/build.js`.
2. **Conferir as referências.** Veja "O que eu não consegui verificar", abaixo.
3. Escolher **Hotmart ou Kiwify**, cadastrar o produto (R$ 47, garantia de 7 dias) e o order bump (R$ 24,90), e colar o link do checkout no `config.json`.
4. **Instalar o pixel** da Meta: o lugar está marcado num comentário no `<head>` da página. O evento de compra se configura na integração da plataforma com o pixel.
5. Subir a campanha (configuração em `05-criativos/roteiros-e-textos.md`).

## Checklist de execução do plano

| Item do plano | Situação |
|---|---|
| Escolher a plataforma: Hotmart ou Kiwify | ⏳ Com você. As duas planilhas de números já usam a taxa da Hotmart; dá para trocar na aba Premissas |
| Resolver a credencial (CREF) | ❌ Retirado por decisão sua: os materiais não trazem nome, CREF nem revisor |
| Escrever o ebook (6 módulos, 3 níveis, semáforo, treino de 20 min, mapa da semana) | ✅ |
| Montar a planilha de 12 semanas e o tracker com 3 metas | ✅ Planilha + tracker no ebook (imprimir) e no painel (celular) |
| Montar os bônus (painel no Google Sheets e 20 lanches) | ✅ |
| Escrever o order bump "Depois da Caneta" | ✅ |
| Montar a página de vendas | ✅ Falta o link do checkout |
| Configurar o checkout com bump e garantia | ⏳ Com você, na plataforma |
| Instalar o pixel na página e no checkout | ⏳ Com você |
| Produzir os 3 primeiros criativos | ✅ Versão orgânica + versão para anúncio |
| Configurar a campanha (18+, Reels e Stories, R$ 40/dia) | ⏳ Com você. Textos prontos |
| Planilha de controle diário com as regras de parada | ✅ |
| Publicar 3 Reels orgânicos | ⏳ Com você. Vídeos e legendas prontos |
| Subir os anúncios em 15/dez | ⏳ Com você |
| Revisar o teste em 23/dez | ⏳ A planilha de anúncios já mostra o status e a decisão de janeiro |

## Transparência: o que eu mudei, acrescentei e não consegui verificar

**Mudei em relação ao plano**
- **Ganchos 5, 6, 9 e 10 para anúncio.** A Meta proíbe anúncio que sugira uma condição de saúde de quem assiste ("Vai começar a caneta em janeiro?"). Mantive os originais para o orgânico e fiz versões em terceira pessoa para anúncio. O gancho 1 cita "Mounjaro", que o próprio plano proíbe em anúncio: deixei só para o orgânico.
- **"Mudam isso" virou "ajudam a mudar isso"** no roteiro 2, para não soar como promessa de resultado.
- **"Mas você sente"** virou **"Mas o corpo sente"** no roteiro 1, pelo mesmo motivo da política de atributos pessoais.

**Acrescentei (não estava no plano, mas o produto precisava)**
- Página de transparência no começo do ebook: o que é, o que não é, de onde vêm os dados.
- Aquecimento de 5 minutos, teste de nível inicial, regra para semana perdida e quadro das 12 semanas numa página.
- Teste simples de força (teste da cadeira de 30 s, flexões e carga de 10 repetições) para "medir além da balança".
- Perguntas frequentes no ebook.
- Na planilha de cenários, a coluna "clique → visita". A tabela do plano não mostrava essa suposição: para os custos baterem (R$ 267, 98, 31 e 14), entre 75% e 86% dos cliques precisam virar visita. Meça a sua no gerenciador.

**Conferi e está certo**
- Os números da seção "Números" do plano: R$ 37,86 / 42,60 / 48,10 de sobra e R$ 33,76 / 37,99 / 42,89 de custo máximo. A planilha recalcula e chega aos mesmos valores.
- Os 4 cenários: mesmos custos por venda e mesmos lucros (−R$ 256, −R$ 67, +R$ 8, +R$ 27).
- As regras de parada (R$ 47 sem venda, R$ 100 com venda acima de R$ 60, teto de R$ 500, decisão de janeiro) estão em fórmulas, testadas com dados de exemplo.

**O que eu não consegui verificar** (este ambiente não acessa esses sites)
- **Estudo T-REx (Nature Medicine, 2026):** está citado no plano e por isso entrou no ebook, mas não consegui abrir o artigo. Confirme título, autores e o resultado antes de publicar; se não confirmar, apague a frase do Módulo 1 e a referência 3.
- **Dados das reportagens** (Band, O Povo/BBC, Times Brasil, Bloomberg Línea, Meio & Mensagem): usei os números como estão no plano, sempre com a fonte e com "média, não individual".
- **Proteína e água:** usei faixas gerais comuns na literatura (1,2 a 1,6 g/kg; 30 a 35 ml/kg), sempre como "referência geral, confirme com o nutricionista". Os valores dos alimentos são aproximados (tabela TACO e rótulos comuns).
- As outras referências do ebook (STEP 1, SURMOUNT-1, STEP 1 extensão, Weinheimer 2010, Bickel 2011, teste da cadeira de Jones 1999) são estudos conhecidos, mas também não reabri cada um aqui.

**Visual e página de vendas (mudanças a seu pedido)**
- Os 3 PDFs e a página de vendas usam o visual novo: preto e laranja, títulos em letra condensada (Archivo), cartões arredondados. A fonte Archivo fica em `_gerador/src/fontes/` e vai embutida nos PDFs; ela tem licença livre (SIL Open Font License, arquivo `OFL-Archivo.txt` na mesma pasta).
- Na página de vendas, o botão "Quero o treino por R$ 47" saiu do topo e do meio. Há um único botão de compra, na seção de oferta, que agora vem depois das perguntas frequentes. No topo ficou um resumo (12 semanas, 3 treinos por semana, 3 níveis) e o link "Veja o que tem dentro". Isso muda a estrutura do plano, que tinha botão logo no começo: acompanhe a taxa de clique no botão nos primeiros dias.

**Sem identificação de autor**
A seu pedido, nenhum material traz nome, CREF, revisor, foto, e-mail de suporte ou o bloco "Quem criou". Suporte e reembolso ficam pela plataforma de compra. O plano previa revisão e assinatura de um profissional com CREF; isso foi retirado.

**Regras de saúde do plano que o material segue**
Nada de dose, aplicação, início ou parada do remédio; nada sobre testosterona, libido ou fertilidade além de "converse com seu médico"; nada de dieta individual; aviso visível em todos os materiais; nenhuma promessa de quilos em prazo; nenhum depoimento inventado.

## Como refazer os arquivos

```bash
node _gerador/build.js          # PDFs + página de vendas (depois de editar config.json ou os textos em _gerador/src)
python3 _gerador/planilhas.py   # as 3 planilhas
node _gerador/reels/render.js   # os 6 vídeos (leva uns 5 minutos)
```

Os textos ficam em `_gerador/src/` (HTML), os exercícios em `_gerador/src/exercicios.json` (o ebook e a planilha leem dali, então os nomes batem) e os roteiros dos vídeos em `_gerador/reels/roteiros.js`.
