// Categorias, dificuldade de cada aula e tipo de decisão (usado no relatório do responsável).
const CATEGORIAS={8:{n:'Sub-8',i:'7 e 8 anos',nv:1},9:{n:'Sub-9',i:'9 anos',nv:1},11:{n:'Sub-11',i:'10 e 11 anos',nv:2},13:{n:'Sub-13',i:'12 e 13 anos',nv:2},15:{n:'Sub-15',i:'14 e 15 anos',nv:3},17:{n:'Sub-17',i:'16 e 17 anos',nv:3}};
const FOCO={1:'Lances simples e resposta na hora.',2:'Decisões da sua posição e do time.',3:'Leitura tática: cobertura, rotação e jogo de pivô.'};
// Aulas gerais e táticas: 1 fácil, 2 média, 3 difícil. As aulas de posição seguem a ordem delas.
const NIVEL={1:1,2:1,3:1,4:1,5:1,6:1,7:2,8:2,9:2,10:2,11:1,37:2,38:3,39:3,40:2,41:3,42:3,43:3,44:2,45:2,46:2,47:2,48:3,49:2,50:2,51:3,52:1,53:2,54:2,55:3,56:3,57:3,58:3};
// Treinos táticos que mais têm a ver com cada posição, para Sub-15 e Sub-17.
const LEITURA={g:[48,55,56,57],f:[41,49,50,53,57],d:[38,43,44,54,58],e:[39,43,44,54,58],p:[40,41,47,52,58]};
const SEGUNDA={g:'f',f:'d',d:'e',e:'d',p:'d'};
const DECISOES=[
 {n:'Defender',a:[6,7,11,13,18,23,28,33,46,48,49,51,53,56,57]},
 {n:'Passar e abrir espaço',a:[3,4,5,9,15,20,25,30,35,44]},
 {n:'Aproveitar a chance de gol',a:[14,19,24,29,34,52,54,55,58]},
 {n:'Ficar no lugar certo',a:[1,2,12,16,17,21,22,26,27,31,32,36,37,40,42,50]},
 {n:'Rodízio e bola parada',a:[8,10,38,39,41,43,45,47]}];
// Planos. A cobrança é feita pela loja do celular; enquanto VENDA for false, nada é cobrado nem limitado.
const VENDA=false,GRATIS=3;
const PLANOS={mes:24.9,ano:149,dias:7};
