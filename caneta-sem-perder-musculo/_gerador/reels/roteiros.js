// Os 3 primeiros Reels do plano (roteiros 1, 2 e 3). Tempos em segundos.
// Cada cena: [início, fim, linhas]. Cada linha: [atraso dentro da cena, texto, estilo].
// Estilos: "g" grande, "m" médio, "p" pequeno, "item" item de lista, "cta" botão, "fonte" nota de fonte.
// *palavra* fica em laranja.
module.exports = [
  {
    pasta: 'organico',
    arquivo: 'Reel-1-Dado-gancho-3',
    duracao: 28,
    cenas: [
      [0, 3.2, [[0, 'A cada 10 kg que um homem perde,', 'm'], [0.5, 'até *2,5 kg* podem ser músculo.', 'g'], [0.9, 'Fonte: reportagem da Band sobre perda de músculo com canetas. Média, não individual.', 'fonte']]],
      [3.2, 12, [[0, 'A balança não mostra.', 'g'], [1.6, 'Mas o corpo sente:', 'm'], [3.0, 'menos *força*', 'item'], [4.4, 'mais *cansaço*', 'item'], [5.8, 'corpo *flácido*', 'item']]],
      [12, 22, [[0, 'A caneta tira a fome.', 'g'], [2.6, 'Quem segura o músculo', 'm'], [3.6, 'é o *treino de força.*', 'g']]],
      [22, 28, [[0, 'Montei um treino de *3 dias por semana*', 'm'], [0.6, 'para homem que usa caneta.', 'm'], [1.6, 'Link na bio', 'cta']]],
    ],
  },
  {
    pasta: 'organico',
    arquivo: 'Reel-2-Identificacao-gancho-5',
    duracao: 30,
    cenas: [
      [0, 3.2, [[0, 'Emagreceu,', 'g'], [0.5, 'mas anda mais *fraco?*', 'g'], [0, '', 'escada']]],
      [3.2, 15, [[0, 'Você não está', 'm'], [0.4, 'ficando *velho.*', 'g'], [3.2, 'Está perdendo músculo', 'm'], [4.0, 'junto com a *gordura.*', 'g']]],
      [15, 25, [[0, '*Três treinos de força*', 'g'], [0.6, 'por semana ajudam a mudar isso.', 'm'], [3.2, 'Em casa', 'item'], [4.0, 'ou na academia.', 'item']]],
      [25, 30, [[0, 'Caneta Sem Perder Músculo', 'm'], [0.5, 'O treino de força para homens que estão emagrecendo com caneta.', 'p'], [1.3, 'Link na bio', 'cta']]],
    ],
  },
  {
    pasta: 'organico',
    arquivo: 'Reel-3-Comeco-de-ano-gancho-6',
    duracao: 30,
    cenas: [
      [0, 3.2, [[0, 'Vai começar', 'g'], [0.4, 'a caneta em *janeiro?*', 'g']]],
      [3.2, 15, [[0, 'O erro da maioria:', 'm'], [1.2, 'esperar emagrecer para começar a treinar.', 'g'], [5.2, 'Aí o músculo *já foi.*', 'g']]],
      [15, 25, [[0, 'Comece o treino de força', 'm'], [0.6, 'na *primeira semana.*', 'g'], [3.4, 'Eu te mostro como.', 'm']]],
      [25, 30, [[0, 'Caneta Sem Perder Músculo', 'm'], [0.5, 'O treino de força para homens que estão emagrecendo com caneta.', 'p'], [1.3, 'Link na bio', 'cta']]],
    ],
  },

  // Versões para ANÚNCIO: sem perguntar ao espectador sobre a saúde dele (política de atributos pessoais da Meta)
  // e com chamada para o botão do anúncio.
  {
    pasta: 'anuncio',
    arquivo: 'Anuncio-1-Dado',
    duracao: 28,
    cenas: [
      [0, 3.2, [[0, 'A cada 10 kg que um homem perde,', 'm'], [0.5, 'até *2,5 kg* podem ser músculo.', 'g'], [0.9, 'Fonte: reportagem da Band sobre perda de músculo com canetas. Média, não individual.', 'fonte']]],
      [3.2, 12, [[0, 'A balança não mostra.', 'g'], [1.6, 'Mas o corpo sente:', 'm'], [3.0, 'menos *força*', 'item'], [4.4, 'mais *cansaço*', 'item'], [5.8, 'corpo *flácido*', 'item']]],
      [12, 22, [[0, 'A caneta tira a fome.', 'g'], [2.6, 'Quem segura o músculo', 'm'], [3.6, 'é o *treino de força.*', 'g']]],
      [22, 28, [[0, 'Treino de força de *3 dias por semana*', 'm'], [0.6, 'para homens que emagrecem com caneta.', 'm'], [1.6, 'Toque em Saiba mais', 'cta']]],
    ],
  },
  {
    pasta: 'anuncio',
    arquivo: 'Anuncio-2-Identificacao',
    duracao: 30,
    cenas: [
      [0, 3.2, [[0, 'Muitos homens emagrecem com a caneta', 'm'], [0.5, 'e ficam mais *fracos.*', 'g'], [0, '', 'escada']]],
      [3.2, 15, [[0, 'Não é a *idade.*', 'g'], [3.0, 'É músculo indo embora', 'm'], [3.8, 'junto com a *gordura.*', 'g']]],
      [15, 25, [[0, '*Três treinos de força*', 'g'], [0.6, 'por semana ajudam a mudar isso.', 'm'], [3.2, 'Em casa', 'item'], [4.0, 'ou na academia.', 'item']]],
      [25, 30, [[0, 'Caneta Sem Perder Músculo', 'm'], [0.5, 'O treino de força para homens que estão emagrecendo com caneta.', 'p'], [1.3, 'Toque em Saiba mais', 'cta']]],
    ],
  },
  {
    pasta: 'anuncio',
    arquivo: 'Anuncio-3-Comeco-de-ano',
    duracao: 30,
    cenas: [
      [0, 3.2, [[0, 'Janeiro:', 'm'], [0.4, 'muita gente começa a *caneta.*', 'g']]],
      [3.2, 15, [[0, 'O erro mais comum:', 'm'], [1.2, 'esperar emagrecer para começar a treinar.', 'g'], [5.2, 'Aí o músculo *já foi.*', 'g']]],
      [15, 25, [[0, 'O treino de força começa', 'm'], [0.6, 'na *primeira semana.*', 'g'], [3.4, 'O guia mostra como.', 'm']]],
      [25, 30, [[0, 'Caneta Sem Perder Músculo', 'm'], [0.5, 'O treino de força para homens que estão emagrecendo com caneta.', 'p'], [1.3, 'Toque em Saiba mais', 'cta']]],
    ],
  },
];
