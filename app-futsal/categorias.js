// Categorias, dificuldade de cada aula e tipo de decisão (usado no relatório do responsável).
// Sub-N: quem faz N anos no ano do campeonato. O app mostra o ano de nascimento.
const CATEGORIAS=Object.fromEntries([8,9,10,11,12,13,14,15,16,17].map(n=>[n,{n:'Sub-'+n,nv:Math.min(5,Math.floor(n/2)-3)}]));
const nasceu=n=>{const a=new Date().getFullYear()-n;return+n===8?`Nasceu em ${a} ou depois`:`Nasceu em ${a}`};
const FOCO={1:'Lances simples e resposta na hora.',2:'Decisões da sua posição.',3:'Decisões da sua posição e do time.',4:'Leitura tática: cobertura, rotação e jogo de pivô.',5:'Leitura tática completa, com os lances mais difíceis.'};
// Aulas gerais e táticas, de 1 (mais fácil) a 5 (mais difícil).
const NIVEL={1:1,2:1,3:1,4:1,6:1,11:1,52:1,5:2,8:2,9:2,37:2,45:2,7:3,10:3,40:3,44:3,46:3,47:3,49:3,50:3,53:3,54:3,38:4,41:4,42:4,43:4,48:4,51:4,57:4,39:5,55:5,56:5,58:5};
// Treinos táticos que mais têm a ver com cada posição.
const LEITURA={g:[48,55,56,57],f:[41,49,50,53,57],d:[38,43,44,54,58],e:[39,43,44,54,58],p:[40,41,47,52,58]};
const SEGUNDA={g:'f',f:'d',d:'e',e:'d',p:'d'};
// Tempo do treino com bola, em minutos: aquecimento, blocos, minutos por bloco e pausa. Sugestão do app, para um professor revisar.
const CARGA={1:[3,2,4,1],2:[3,2,5,1],3:[4,3,5,1],4:[5,3,6,2],5:[5,4,6,2]};
const DECISOES=[
 {n:'Defender',a:[6,7,11,13,18,23,28,33,46,48,49,51,53,56,57]},
 {n:'Passar e abrir espaço',a:[3,4,5,9,15,20,25,30,35,44]},
 {n:'Aproveitar a chance de gol',a:[14,19,24,29,34,52,54,55,58]},
 {n:'Ficar no lugar certo',a:[1,2,12,16,17,21,22,26,27,31,32,36,37,40,42,50]},
 {n:'Rodízio e bola parada',a:[8,10,38,39,41,43,45,47]}];
// Planos. A cobrança é feita pela loja do celular; enquanto VENDA for false, nada é cobrado nem limitado.
const VENDA=false,GRATIS=3;
const PLANOS={mes:24.9,ano:149,dias:7};
