# Lê o Lance

App de ensino de futsal para crianças e iniciantes. Abra `index.html` no navegador.

- `aulas.js`: 11 aulas gerais (textos, posições dos jogadores, perguntas e treinos)
- `posicoes.js`: 5 aulas para cada posição (goleiro, fixo, ala direita, ala esquerda e pivô), pontos de referência e craques. A ala esquerda é gerada como espelho da direita
- `app.js`: quadra animada, perguntas, estrelas e progresso
- `categorias.js`: categorias de Sub-8 a Sub-17, ano de nascimento, 5 níveis de dificuldade, tempo de treino (sugestão nossa, para um professor revisar), tipos de decisão e planos. `VENDA=false` deixa tudo liberado; a cobrança pela loja ainda não existe
- `leo.js`: as 38 frases do Léo
- `curtos.js`: textos curtos para Sub-8 e Sub-9
- `vozes.js` e `voz/`: marcação e áudios da voz gravada, feita com inteligência artificial
- `index.html`: telas e visual
- `sw.js` e `manifest.webmanifest`: instalar na tela inicial e abrir sem internet (só quando hospedado em https)
- `videos/`: vídeos de divulgação prontos
- `img/`: mascote, rosto e ícone do app
- `divulgacao.md`: roteiros de vídeo para os pais

## Fontes dos treinos táticos (`taticas.js`)

- [FIFA, Manual de Treinamento do Futsal](https://fifatrainingcentre.com/media/native/community-area-document/resources/futsal/FIFA_GFD_Futsal_Coaching_Manual_PT.pdf), capítulo 12: laterais e escanteios, ataque e defesa
- [Conmebol, Manual de Futsal](https://cdn.conmebol.com/wp-content/uploads/2024/02/Manual-Futsal-Port-Web.pdf): jogadas de lateral e escanteio
- [Futline, 2-2](https://futline.com.br/movimentacao-do-sistema-tatico-2x2-no-futsal/) e [3-1](https://futline.com.br/movimentacao-do-sistema-tatico-3x1-no-futsal/): rodízio quadrado, redondo e formação 3-1
- [Futsal University, 4-0](https://futsal.tech/en/positional-attack/4-0) e [formações](https://futsal.tech/en/positional-attack/formation): quatro corredores, redondo e oito
- Dicésar: [descrição do treinador André Caro](https://www.tiktok.com/@andrecarofutsal/video/7675298917654727956) (sair pelas costas do marcador do colega para o meio, do 2-2 para o 3-1). Os detalhes da animação são uma versão simples e precisam de revisão de um professor
- Aulas 49 a 57 (posicionamento e situações de jogo): manual da FIFA, capítulo 11 (contra-ataque, goleiro-linha, blocos de marcação) e manual da Conmebol (cobertura, linha da bola, temporização, losango, triângulo com um a menos)
- Vídeos do YouTube: só título e descrição foram vistos; nenhum conteúdo veio deles
- Arca (aula 58): feita a partir da descrição em quatro passos do dono do projeto (fuga do fixo, apoio do pivô, gato do ala, passe e decisão). O [vídeo de referência](https://www.instagram.com/reel/C4RCCPPuzdK/) não foi assistido. Quem faz o primeiro passe não estava na descrição: usamos o outro ala

## Fontes sobre os craques

- Willian: [CBF, melhor goleiro de 2023](https://www.cbf.com.br/selecao-brasileira/noticias/detalhes/futsal/willian-e-eleito-melhor-goleiro-do-mundo-em-2023) e [Copa de 2024](https://abcdoabc.com.br/titulo-mostrou-que-o-futsal-do-brasil-esta-vivo-diz-heroi-da-copa-do-mundo/)
- Rodrigo Capita: [FIFA](https://inside.fifa.com/en/news/rodrigo-hardy-i-would-give-my-life-to-win-this-world-cup) e [Wikipedia](https://en.wikipedia.org/wiki/Rodrigo_(futsal_player))
- Guitta: [CBF](https://www.cbf.com.br/selecao-brasileira/noticias/detalhes/futsal/guita)
- Ferrão: [FC Barcelona, melhor do mundo pela terceira vez](https://www.fcbarcelona.es/es/futbol-sala/primer-equipo/noticias/2453319/ferrao-mejor-jugador-del-mundo-por-tercer-ano-seguido)
- Aposentadoria de Rodrigo Capita em 2026: [ABC do ABC](https://abcdoabc.com.br/rodrigo-capita-anuncia-aposentadoria-futsal/)
- Falcão: [Wikipedia](https://en.wikipedia.org/wiki/Falc%C3%A3o_(futsal_player))
- Ricardinho: [Observador](https://observador.pt/2018/12/31/ricardinho-eleito-pela-sexta-vez-quinta-consecutiva-o-melhor-jogador-do-mundo/) e [Record](https://www.record.pt/futebol/futsal/detalhe/ricardinho-anuncia-adeus-a-selecao)
- Amandinha: [Wikipedia](https://en.wikipedia.org/wiki/Amandinha) e [Agência Brasil, Copa de 2025](https://agenciabrasil.ebc.com.br/esportes/noticia/2025-12/brasil-e-campeao-mundial-de-futsal-feminino)
- Pito: [O Povo](https://mais.opovo.com.br/jornal/esportes/2024/09/14/pito-e-eleito-o-melhor-do-mundo-na-vespera-da-estreia-do-brasil-na-copa-do-mundo-de-futsal.html)

Os nomes de jogadores vêm desligados. Só aparecem se o responsável ligar, com o PIN.

O PIN de 6 números é uma trava local, para a criança não entrar sem querer. Não é uma senha forte: quem sabe mexer no navegador consegue passar.

O progresso fica só no aparelho (localStorage). Não há cadastro nem coleta de dados.
