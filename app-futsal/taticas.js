// Treinos táticos do time. Mesmo formato de aulas.js. Números 37 a 58 (não mude a ordem: o progresso usa o número).
const Q22={f:[14.5,17],e:[5.5,17],d:[15,8],p:[5,8],r0:[10,1],r1:[13.6,13.8],r2:[6.4,13.8],r3:[14.2,5],r4:[5.8,5]};
const Q31={f:[10,18],e:[3,13],d:[17,13],p:[10,7.6],r0:[10,1],r1:[10,14.6],r2:[5,10.4],r3:[15.2,10.4],r4:[10,5]};
AULAS.push(
{t:"Sistema 2-2",s:"O quadrado: dois atrás, dois na frente",v:"atk",ini:Q22,b:"f",
 ver:[
 {x:"No 2-2 o time forma um quadrado: dois atrás e dois na frente. É o mais fácil para começar."},
 {x:"Atrás ficam o fixo e um ala. Eles começam a jogada e protegem o time.",foco:"f"},
 {x:"Na frente ficam o pivô e o outro ala. São dois alvos para o passe.",foco:"p"},
 {x:"O meio do quadrado fica vazio. É por ali que o time procura entrar.",z:[10,11.4,2.8]},
 {x:"O caminho da frente fechou? Passe de lado para mexer a marcação.",m:{r2:[8,13.6]},b:"e"},
 {x:"Abriu! Agora a bola entra no pivô.",b:"p"}],
 q:{x:"O ala de trás está com a bola. Qual é o melhor passe agora? Toque no jogador.",ini:{f:[14.5,17],e:[5.5,17],d:[15,7.6],p:[5,7.4],r0:[10,1],r1:[10.9,12],r2:[7.4,13.4],r3:[14.4,5],r4:[5.6,10]},b:"e",o:[
  {t:"O pivô, reto na frente",a:"p",w:"O marcador estava na frente do pivô, esperando esse passe.",go:[{b:"r4"}]},
  {t:"O fixo, ao lado",a:"f",ok:1,w:"O passe de lado mexeu a marcação e abriu o caminho da frente do outro lado.",go:[{b:"f"},{b:"d"}]},
  {t:"O ala da frente, cruzando a quadra",a:"d",w:"O passe atravessou o meio e foi cortado. De lado era mais seguro.",go:[{b:"r1"}]}]},
 r:{x:"Qual é o cuidado principal no 2-2?",o:[{t:"Nunca passar de lado"},{t:"Se perder a bola, só dois ficam atrás",ok:1},{t:"O goleiro precisa ficar no meio da quadra"}],w:"São poucos na cobertura. Perdeu a bola, os dois da frente voltam correndo."},
 tr:{a:"jogada",t:"Quadrado de passes",m:"4 jogadores de linha, 1 bola e 4 chinelos",p:["Marque um quadrado de 9 passos com os chinelos. Um jogador em cada canto.","Troque passes de lado até alguém pedir na frente.","A bola entrou na frente? Os dois de trás avançam para ajudar.","Faça 5 minutos sem marcação. Depois coloque 2 marcadores."]}},

{t:"Rodízio no 2-2",s:"Quem passa corre, quem está na frente desce",v:"atk",ini:Q22,b:"f",
 ver:[
 {x:"Este rodízio usa o quadrado do 2-2. Um vai para a frente e outro desce para o lugar dele."},
 {x:"O fixo passa para o ala do lado.",b:"e"},
 {x:"Passou? Ele corre pelo meio. Se ficar livre, é a hora do passe!",m:{f:[10.4,11.6],r1:[12.2,10.2]},foco:"f"},
 {x:"Não deu? Ele abre na frente, e quem estava lá desce para o lugar dele.",m:{f:[15,8],d:[14.5,17],r1:[13.8,5.4],r3:[13.2,13.8]},foco:"d"},
 {x:"A bola vai para quem desceu.",b:"d"},
 {x:"E tudo se repete do outro lado: o ala corre para a frente e o pivô desce.",m:{e:[5,8],p:[5.5,17],r2:[6,5.2],r4:[6.8,13.8]},b:"d",foco:"p"}],
 q:{x:"O fixo passou e correu pelo meio. Quem desce para o lugar dele?",ini:{f:[10.4,11.4],e:[5.5,17],d:[15,8],p:[5,8],r0:[10,1],r1:[12.2,10],r2:[7,13.6],r3:[14.2,5],r4:[5.8,5]},b:"e",o:[
  {t:"O ala da frente, do mesmo lado",a:"d",ok:1,w:"Ele estava no mesmo lado. O quadrado continuou inteiro e o time ficou protegido.",go:[{m:{d:[14.5,17],f:[15,8],r3:[13.2,13.8],r1:[13.8,5.4]}},{b:"d"}]},
  {t:"O pivô, do outro lado",a:"p",w:"Ele precisou cruzar a quadra, e o lado dele ficou vazio.",go:[{m:{p:[10.4,16.6],r4:[9.6,13.6]}},{b:"r4"}]},
  {t:"Ninguém, todos atacam",w:"Ficou só um atrás. Perdemos a bola e o contra-ataque saiu fácil.",go:[{b:"r2",m:{r2:[6.2,14.4]}},{m:{r2:[10,21]},b:"r2"}]}]},
 r:{x:"No meio do rodízio, um colega ficou livre na frente. O que você faz?",o:[{t:"Termino o rodízio primeiro"},{t:"Paro a jogada"},{t:"Passo para ele na hora",ok:1}],w:"O rodízio serve para abrir espaço. Se o espaço apareceu, aproveite."},
 tr:{a:"jogada",t:"Gira o quadrado",m:"4 jogadores de linha, 1 bola e 4 chinelos",p:["Comecem andando, com um jogador em cada canto do quadrado.","Quem passa corre pelo meio e abre na frente. Quem está na frente desce.","Façam 6 trocas de cada lado. Depois repitam correndo.","No fim, terminem cada rodízio com um chute."]}},

{t:"Dicésar",s:"Do 2-2 para o 3-1, pelas costas do marcador",v:"atk",ini:Q22,b:"e",
 ver:[
 {x:"A Dicésar é uma movimentação clássica do futsal brasileiro. Ela começa no 2-2."},
 {x:"O ala da frente sai do lado dele e passa pelas costas do marcador do colega.",m:{d:[6.9,2.8],r3:[9.2,4]},foco:"d"},
 {x:"Ninguém está olhando para ele. O pivô abre na lateral e leva o marcador.",m:{p:[2.8,11],r4:[4.2,8.4]},foco:"p"},
 {x:"Agora ele aparece de surpresa no meio!",m:{d:[10,9.4],r3:[11.2,6.2]},foco:"d"},
 {x:"Os de trás se ajeitam e o 2-2 virou 3-1: três atrás e um na frente.",m:{e:[8,18],f:[16.6,14.4],r2:[6.8,14.6],r1:[14.8,11.8]},b:"e"},
 {x:"A bola entra no meio. Dali ele pode girar, devolver ou abrir para o lado.",b:"d"}],
 q:{x:"Você é o ala da frente, na direita (com o anel). Como começa a Dicésar?",ini:Q22,b:"e",foco:"d",o:[
  {t:"Corro direto para a bola",a:[10,15],w:"O marcador veio com você e viu tudo. Não teve surpresa.",go:[{m:{d:[10,14.4],r3:[10.4,11.8]}},{b:"r3"}]},
  {t:"Passo pelas costas do marcador do meu colega",a:[8,2.8],ok:1,w:"Você sumiu da vista dos marcadores e apareceu livre no meio.",go:[{m:{d:[6.9,2.8],r3:[9.2,4]}},{m:{d:[10,9.4],r3:[11.2,6.2],p:[2.8,11],r4:[4.2,8.4],r2:[5.4,13.4]}},{b:"d"}]},
  {t:"Fico parado na frente",a:[17.8,8.6],w:"Parado, o passe até você é longo e fácil de cortar.",go:[{b:"r1",m:{r1:[11.4,13.6]}}]}]},
 r:{x:"Depois da Dicésar, o 2-2 vira qual formação?",o:[{t:"3-1",ok:1},{t:"4-0"},{t:"Continua 2-2"}],w:"Dois ficaram atrás, um abriu na lateral e um apareceu no meio: 3-1."},
 tr:{a:"jogada",t:"Sumiu, apareceu",m:"4 jogadores de linha, 1 bola e 2 chinelos",p:["Os chinelos são os marcadores dos dois da frente.","O ala da frente contorna por trás do chinelo do colega e aparece no meio.","Quem está com a bola espera ele aparecer e passa.","Façam 8 vezes de cada lado, primeiro andando."]}},

{t:"Sistema 3-1",s:"Três atrás e o pivô na frente",v:"atk",ini:Q31,b:"f",
 ver:[
 {x:"No 3-1 ficam três atrás e o pivô na frente. É a formação mais usada no futsal."},
 {x:"O fixo fica no meio e os alas abertos. Os três formam um triângulo para trocar passes.",foco:"f"},
 {x:"O pivô é o alvo lá na frente.",foco:"p"},
 {x:"A bola vai para o ala. O pivô chega para o lado da bola.",m:{p:[13,8.6],r4:[12,6],r3:[17.2,9.4]},b:"d"},
 {x:"Bola no pivô! Agora o time precisa chegar para ajudar.",b:"p"},
 {x:"O fixo chega de frente e recebe para chutar.",m:{f:[10,12.4],r1:[7.6,13],e:[5,16],r2:[5,12.4]},b:"f"}],
 q:{x:"O ala direita está com a bola e o caminho do pivô fechou. Para quem ele passa? Toque no jogador.",ini:{f:[12,17.6],e:[3,13],d:[17,12],p:[10,7.6],r0:[10,1],r1:[8.4,12],r2:[5,10],r3:[16.8,8.6],r4:[12.4,8.9]},b:"d",o:[
  {t:"O pivô, mesmo assim",a:"p",w:"O marcador estava na frente dele e cortou.",go:[{b:"r4"}]},
  {t:"O ala do outro lado",a:"e",w:"Passe longo pelo meio dá tempo para o adversário chegar.",go:[{b:"r1"}]},
  {t:"O fixo, um pouco atrás",a:"f",ok:1,w:"O fixo é a volta segura. Dali o jogo vira para o outro lado.",go:[{b:"f"},{b:"e"}]}]},
 r:{x:"Se os dois alas sobem juntos no 3-1, o que acontece?",o:[{t:"O time fica mais protegido"},{t:"O fixo fica sozinho atrás",ok:1},{t:"O pivô vira goleiro"}],w:"Suba um ala de cada vez, ou combine quem cobre."},
 tr:{a:"jogada",t:"Triângulo e pivô",m:"4 jogadores de linha e 1 bola",p:["Três trocam passes em triângulo, com no máximo 2 toques.","Depois de 4 passes, a bola precisa entrar no pivô.","O pivô devolve para quem chega de frente, e esse chuta.","Façam 10 ataques e troquem o pivô."]}},

{t:"Rodízio de três (o oito)",s:"Os três de trás trocam e o pivô fica na frente",v:"atk",ini:Q31,b:"f",
 ver:[
 {x:"No 3-1, os três de trás podem girar enquanto o pivô segura os marcadores na frente."},
 {x:"O fixo passa para o ala direita.",b:"d"},
 {x:"O fixo corre para o lugar do ala, e o ala vem pelo meio com a bola.",m:{f:[17,13],d:[10,18],r1:[15.2,10.6],r3:[10,14.6]},b:"d"},
 {x:"Agora ele passa para o outro lado.",b:"e"},
 {x:"E troca de lugar com quem recebeu. Visto de cima, o caminho forma um 8.",m:{d:[3,13],e:[10,18],r3:[5,10.4],r2:[8,14.8]},b:"e"},
 {x:"A marcação se perdeu? Bola no pivô!",m:{p:[13,8.6],r4:[11.8,6.6]},b:"p"}],
 q:{x:"Você é o fixo (com o anel) e passou para o ala direita. No oito, para onde você vai?",ini:Q31,b:"d",foco:"f",o:[
  {t:"Para o lugar do ala, enquanto ele vem pelo meio",a:[17.4,16.6],ok:1,w:"Vocês trocaram de lugar e a marcação precisou se virar.",go:[{m:{f:[17,13],d:[10,18],r1:[15.2,10.6],r3:[9.4,13.6]},b:"d"},{b:"e"}]},
  {t:"Fico no mesmo lugar",a:[7.6,19.4],w:"Ninguém trocou de lugar e a marcação ficou fácil.",go:[{m:{r1:[13,13.6],r3:[16.8,10.4]}},{b:"r3"}]},
  {t:"Para perto do pivô",a:[7.4,7.6],w:"Ficou todo mundo na frente e ninguém atrás.",go:[{m:{f:[7.4,8.4],r1:[8.8,10.6],r3:[16.8,10.4]}},{b:"r3"},{m:{r3:[12,21]},b:"r3"}]}]},
 r:{x:"Para que serve o rodízio?",o:[{t:"Para gastar o tempo"},{t:"Para todos correrem mais"},{t:"Para confundir a marcação e abrir espaço",ok:1}],w:"Se o espaço abriu, pare de girar e ataque."},
 tr:{a:"jogada",t:"Oito com três",m:"3 jogadores de linha, 1 pivô e 1 bola",p:["Façam o oito andando, sem pivô, até ninguém errar o caminho.","Regra: passou, vai para o lugar de quem recebeu.","Agora com pivô: depois de 3 trocas, a bola entra nele.","Trabalhem 2 minutos e descansem 1. Repitam 4 vezes."]}},

{t:"Sistema 4-0",s:"Sem pivô parado, um em cada corredor",v:"atk",ini:{e:[2.4,13.6],f:[7.4,17],p:[12.6,17],d:[17.6,13.6],r0:[10,1],r1:[7.6,13.4],r2:[2.6,9.8],r3:[16.4,10.4],r4:[12.4,13.4]},b:"f",
 ver:[
 {x:"No 4-0 ninguém fica parado na frente. Os quatro jogam atrás e se mexem o tempo todo."},
 {x:"Imagine a quadra dividida em 4 corredores, de um gol ao outro. Fica um jogador em cada."},
 {x:"Olha quanto espaço na frente! O time vai correr para lá, nas costas da marcação.",z:[10,6.4,3.4]},
 {x:"O fixo passa para o ala.",b:"e"},
 {x:"E corre para as costas do marcador. O colega do lado cobre o corredor dele.",m:{f:[8.5,7],r1:[9.8,10.4],p:[9,17.6],r4:[11.4,14.4]},foco:"f"},
 {x:"O passe entra no espaço.",b:"f"},
 {x:"De frente para o goleiro. Gol!",m:{r0:[10.6,1]},b:[9,-.7]}],
 q:{x:"O fixo correu e o corredor dele ficou vazio. Você é o jogador com o anel. O que faz?",ini:{e:[2.4,13.6],f:[8.5,7],p:[12.6,17],d:[17.6,13.6],r0:[10,1],r1:[9.8,10],r2:[3.4,10],r3:[16.4,10.4],r4:[12.4,13.4]},b:"e",foco:"p",o:[
  {t:"Corro para a frente também",a:[13,7],w:"Foram dois para a frente e o meio de trás ficou aberto.",go:[{m:{p:[12.8,8],r4:[13,11]}},{b:"r2"},{m:{r2:[7,21]},b:"r2"}]},
  {t:"Vou para o corredor dele",a:[8,18],ok:1,w:"O time continuou espalhado, com passe fácil e proteção.",go:[{m:{p:[8.4,17.6],r4:[11,14.4]}},{b:"p"}]},
  {t:"Chego perto do ala direita",a:[15.6,16.6],w:"Dois no mesmo canto e o ala da esquerda ficou sem ajuda.",go:[{m:{p:[15.4,16]}},{b:"r2"}]}]},
 r:{x:"No 4-0, quantos jogadores ficam em cada corredor?",o:[{t:"Um",ok:1},{t:"Dois"},{t:"Todos no mesmo"}],w:"Dois no mesmo corredor? Um deles muda para o que está vazio."},
 tr:{a:"jogada",t:"Quatro corredores",m:"4 jogadores de linha, 1 bola e chinelos ou fita",p:["Marque 4 corredores na quadra com chinelos.","Troquem passes. Quem passa pode correr para a frente.","Alguém correu? Os outros se ajeitam para não deixar corredor vazio.","Façam 4 rodadas de 2 minutos. Este sistema cansa: descansem entre elas."]}},

{t:"Rodízio redondo",s:"Os quatro giram para o mesmo lado",v:"atk",ini:Q22,b:"f",
 ver:[
 {x:"No redondo, os quatro giram ao mesmo tempo, todos para o mesmo lado, como um relógio ao contrário."},
 {x:"Tudo começa com um passe para o lado.",b:"e"},
 {x:"Todos trocam: o fixo sobe pela direita, o ala cruza na frente, o pivô desce e a bola vem pelo meio.",m:{f:[15,8],d:[5,8],p:[5.5,17],e:[14.5,17],r1:[14.2,5],r3:[5.8,5],r4:[6.4,13.8],r2:[13.6,13.8]},b:"e"},
 {x:"Outro passe para o lado, e o giro continua.",b:"p"},
 {x:"No segundo giro, um marcador atrasou. Olha quem ficou livre!",m:{f:[10,9.2],e:[17,8.4],p:[14.5,17],d:[5.5,16],r1:[13.6,6.4],r2:[16,5.6],r4:[16,13.4],r3:[6.6,12.6]},b:"p",foco:"f"},
 {x:"Para de girar e passa!",b:"f"}],
 q:{x:"Você é o ala da frente, na direita (com o anel). O redondo começou. Para onde você vai?",ini:Q22,b:"e",foco:"d",o:[
  {t:"Fico onde estou",a:[17.8,6.8],w:"O fixo chegou no mesmo lugar e vocês se atrapalharam.",go:[{m:{f:[17,10],r1:[15.6,11.4]}},{b:"r1"}]},
  {t:"Desço por onde o fixo está subindo",a:[16.4,12.4],w:"Você foi contra o giro e trombou com o colega.",go:[{m:{d:[16.4,11.4],f:[16.4,14.4]}},{b:"r1"}]},
  {t:"Cruzo na frente, para o lado esquerdo",a:[9,7],ok:1,w:"Todos giraram para o mesmo lado e ninguém ficou no caminho de ninguém.",go:[{m:{f:[15,8],d:[5,8],p:[5.5,17],e:[14.5,17],r1:[14.2,5],r3:[5.8,5],r4:[6.4,13.8],r2:[13.6,13.8]},b:"e"},{b:"p"}]}]},
 r:{x:"No redondo, para que lado os jogadores giram?",o:[{t:"Cada um para um lado"},{t:"Todos para o mesmo lado",ok:1},{t:"Só o pivô gira"}],w:"Se um vai ao contrário, tromba com o colega e o rodízio acaba."},
 tr:{a:"jogada",t:"Relógio ao contrário",m:"4 jogadores de linha, 1 bola e 4 chinelos",p:["Um jogador em cada canto do quadrado. Sem bola, girem andando ao sinal de “vai”.","Coloquem a bola: um passe para o lado, um giro.","Depois de 3 giros, ataquem o gol.","Façam 4 rodadas de 1 minuto para cada lado."]}},

{t:"Paralela e diagonal",s:"As duas corridas que toda equipe usa",v:"atk",ini:{f:[10,18],e:[3.4,14],d:[16.5,13],p:[6,7.4],r0:[10,1],r1:[10,14.6],r2:[5.4,11],r3:[14.4,9.8],r4:[7,5]},b:"f",
 ver:[
 {x:"Passou a bola? Tem duas corridas boas para receber na frente: a paralela e a diagonal."},
 {x:"O fixo passa para o ala.",b:"d"},
 {x:"Paralela: correr reto, junto da lateral. Boa quando o marcador fecha o meio.",m:{f:[18.2,6.6],r1:[13,12.6]},foco:"f"},
 {x:"O passe sai reto também, no caminho da corrida.",b:"f"},
 {x:"Agora a outra. Aqui o marcador fechou a lateral, então o meio está aberto.",m:{f:[6,17],r1:[8,13.6],r3:[18.6,10.6]},b:"d"},
 {x:"Diagonal: correr cortando a quadra, em direção ao gol. Um colega cobre atrás.",m:{f:[12,7],r1:[9.4,10],e:[8.6,17.4]},foco:"f"},
 {x:"O passe entra nas costas da marcação. Ficou de frente para o gol!",b:"f"}],
 q:{x:"O marcador do ala fechou o meio. Você é o fixo (com o anel). Qual corrida você faz?",ini:{f:[10,18],e:[3.4,14],d:[16.5,13],p:[6,7.4],r0:[10,1],r1:[11,14.4],r2:[5.4,11],r3:[13.6,9.8],r4:[7,5]},b:"d",foco:"f",o:[
  {t:"Diagonal, pelo meio",a:[11,7.4],w:"O marcador já estava no meio e cortou o passe.",go:[{m:{f:[11,7.6],r1:[10.4,11]}},{b:"r3"}]},
  {t:"Paralela, reto pela lateral",a:[18.2,6.6],ok:1,w:"A lateral estava livre. Corrida reta, passe reto.",go:[{m:{f:[18.2,6.6],r1:[12.8,13]}},{b:"f"}]},
  {t:"Fico parado",a:[8,19.8],w:"Sem corrida, o ala ficou sozinho contra o marcador.",go:[{m:{r3:[15.8,10.4]}},{b:"r3"}]}]},
 r:{x:"Como se chama a corrida reta, junto da lateral?",o:[{t:"Diagonal"},{t:"Escanteio"},{t:"Paralela",ok:1}],w:"Paralela: na mesma direção da linha lateral. Diagonal: cortando a quadra."},
 tr:{a:"jogada",t:"Escolha a corrida",m:"3 jogadores e 1 bola",p:["Um passa, um recebe na lateral e um marca.","O marcador escolhe: fecha o meio ou fecha a lateral.","Quem passou olha e corre para o lado aberto.","Façam 10 vezes cada um, trocando as funções."]}},

{t:"Lateral ofensivo",s:"Uma cobrança que pode virar gol",v:"atk",ini:{d:[19.4,7],f:[12,13],e:[5,9],p:[12.6,6],r0:[10.6,1],r1:[12,10.4],r2:[6.4,7],r3:[14.8,6.4],r4:[11.4,4.4]},b:[20,7],
 ver:[
 {x:"Lateral perto do gol deles é uma ótima chance. Olhe tudo antes: você tem 4 segundos para cobrar.",foco:"d"},
 {x:"O pivô corre para perto do gol e leva o marcador.",m:{p:[14,3.2],r4:[12.8,1.9]},foco:"p"},
 {x:"O ala do outro lado ataca a segunda trave e leva mais um.",m:{e:[7,3.4],r2:[8,4.8]},foco:"e"},
 {x:"Abriu espaço na frente da área. O fixo chega de trás.",m:{f:[13.6,10.2],r1:[9.6,9]},z:[13.6,10.2,2]},
 {x:"Passe rasteiro e firme, no pé dele.",b:"f"},
 {x:"Chute de primeira. Gol!",b:[9,-.7]}],
 q:{x:"Lateral para o seu time. Os marcadores foram para perto do gol. Para quem você passa? Toque no jogador.",ini:{d:[19.4,7],f:[13.6,10.2],e:[7,3.4],p:[13.4,2.8],r0:[10.6,1],r1:[9.6,8.6],r2:[8.2,4.4],r3:[15.4,6.4],r4:[15,3.9]},b:[20,7],o:[
  {t:"Para o pivô, perto do gol",a:"p",w:"Ele estava marcado. A corrida dele era para abrir espaço.",go:[{b:"r4"}]},
  {t:"Para o ala na segunda trave",a:"e",w:"Passe longo no meio de muita gente. Foi cortado.",go:[{b:"r3"}]},
  {t:"Para o fixo, na frente da área",a:"f",ok:1,w:"Ele estava livre e de frente para o gol.",go:[{b:"f"},{b:[9,-.7]}]}]},
 r:{x:"Ninguém ficou livre na frente. O que você faz?",o:[{t:"Passo para trás com segurança",ok:1},{t:"Chuto direto no gol"},{t:"Espero mais de 4 segundos"}],w:"Volte a bola, arrume o time e comece de novo. Manter a bola também é ganhar."},
 tr:{a:"jogada",t:"Lateral com 3 opções",m:"4 jogadores de linha, 1 goleiro e 1 bola",p:["Treinem a jogada da aula sem marcação, 5 vezes de cada lado.","Alguém conta até 4 em voz alta em toda cobrança.","Quem cobra finge que vai para um lado e passa para o outro.","Coloquem marcadores e escolham entre pivô, fixo ou voltar a bola."]}},

{t:"Lateral defensivo",s:"Fechar os espaços antes da cobrança",v:"def",ini:{g:[10.8,38.8],d:[15,31.6],f:[11,36.4],e:[6,30],p:[11,28],r1:[13,25.6],r2:[5,33],r3:[19.4,33],r4:[12.4,32.8]},b:[20,33],
 ver:[
 {x:"Lateral deles, perto do nosso gol. Arrume-se rápido: eles têm só 4 segundos para cobrar."},
 {x:"Quem marca perto da bola fica a 5 metros dela, fechando o caminho do gol.",m:{d:[15.2,34.6]},foco:"d"},
 {x:"O fixo fica entre o pivô deles e o nosso gol.",foco:"f"},
 {x:"O ala do outro lado protege a segunda trave. Muito gol sai ali!",m:{e:[7.6,35.8]},foco:"e"},
 {x:"O nosso pivô fecha o passe para trás, na frente da área.",m:{p:[13.6,29.4]},foco:"p"},
 {x:"Cobraram e ele cortou. Agora saia para o contra-ataque!",b:"p"}],
 q:{x:"A bola está na lateral direita. Você é o ala do outro lado (com o anel). Onde fica?",ini:{g:[10.8,38.8],d:[15.2,34.6],f:[11,36.4],e:[6,29],p:[13.6,29.4],r1:[13,25.6],r2:[5,34],r3:[19.4,33],r4:[12.4,32]},b:[20,33],foco:"e",o:[
  {t:"Perto da bola",a:[17,29],w:"Já tinha gente lá. A bola foi para a segunda trave, que ficou vazia.",go:[{m:{e:[17,29.6]}},{b:"r2"},{b:[9,40.7]}]},
  {t:"Perto da segunda trave",a:[7.8,36.8],ok:1,w:"Você fechou a segunda trave. Sem ninguém livre, a cobrança ficou fácil para o goleiro.",go:[{m:{e:[7.4,35.8]}},{b:"g"}]},
  {t:"No meio da quadra, esperando",a:[9,22],w:"Longe demais. O adversário recebeu sozinho.",go:[{m:{e:[9,23]}},{b:"r2"},{b:[9,40.7]}]}]},
 r:{x:"Quais são as duas formas de marcar no lateral?",o:[{t:"De longe ou sentado"},{t:"Individual ou por zona",ok:1},{t:"Só com o goleiro"}],w:"Individual: cada um pega um adversário. Zona: cada um cuida de um espaço. O time precisa combinar antes."},
 tr:{a:"jogada",t:"Quem é o meu?",m:"2 times de 4, 1 goleiro e 1 bola",p:["Um time cobra laterais, o outro defende.","Antes da cobrança, cada defensor fala alto quem ou qual espaço vai marcar.","O goleiro vê tudo de frente: ele arruma o time.","São 8 cobranças. Cada uma sem gol vale 1 ponto. Depois troquem."]}},

{t:"Escanteio ofensivo",s:"Três passes para tirar a defesa do lugar",v:"atk",ini:{d:[19.5,.6],p:[14,4.6],f:[10,12],e:[5,6.6],r0:[10.8,.9],r1:[10,9],r2:[6.6,4.6],r3:[15.4,2.4],r4:[12.6,3]},b:[20,0],
 ver:[
 {x:"No escanteio você controla a jogada. Nesta, quem cobra é quem faz o gol!",foco:"d"},
 {x:"O pivô sai da área e recebe curto. O marcador vai atrás dele.",m:{p:[16.6,7],r4:[14.4,5.6]},b:"p"},
 {x:"A bola vai para trás, no fixo. A defesa sai junto.",m:{f:[11.6,12],r4:[14.8,6.2]},b:"f"},
 {x:"Enquanto todos olham a bola, quem cobrou entra na área.",m:{d:[13.6,3.2],r3:[16,4.6]},foco:"d"},
 {x:"Passe rápido para ele.",b:"d"},
 {x:"Gol! A bola saiu da área e voltou antes de a defesa se arrumar.",m:{r0:[10,1]},b:[11,-.7]}],
 q:{x:"Escanteio para o seu time. Olhe os marcadores: quem está livre? Toque no jogador.",ini:{d:[19.5,.6],p:[15,5],f:[12.6,10.8],e:[6,3.4],r0:[10.8,.9],r1:[11.8,8.6],r2:[7.6,3],r3:[14.6,1.2],r4:[11,6]},b:[20,0],o:[
  {t:"O pivô, perto da bola",a:"p",ok:1,w:"Ninguém foi com ele. Passe curto e chute rápido.",go:[{b:"p"},{b:[11,-.7]}]},
  {t:"O fixo, na frente da área",a:"f",w:"Tinha dois marcadores fechando esse passe.",go:[{b:"r1"}]},
  {t:"O ala, na segunda trave",a:"e",w:"O marcador da primeira trave estava no caminho e cortou.",go:[{b:"r3"}]}]},
 r:{x:"No escanteio ofensivo, por que alguém fica mais atrás?",o:[{t:"Para descansar"},{t:"Porque não sabe chutar"},{t:"Para segurar o contra-ataque se a bola for perdida",ok:1}],w:"É a trava de segurança do time. Escolha sempre quem vai ficar."},
 tr:{a:"jogada",t:"Duas jogadas, um sinal",m:"4 jogadores de linha, 1 goleiro e 1 bola",p:["Treinem esta jogada e a do chute de fora da área, sem marcação.","Combinem um sinal secreto para cada uma.","Quem cobra olha a defesa, faz o sinal e joga antes de 4 segundos.","Façam 10 cobranças de cada lado, com marcadores no fim."]}},

{t:"Escanteio defensivo",s:"Cada um cuida de um lugar",v:"def",ini:{g:[10.8,39],d:[15,35],f:[12,33.4],e:[7,32],p:[12,28],r1:[12.6,25.4],r2:[5.6,35],r3:[19.5,39.4],r4:[13,35.6]},b:[20,40],
 ver:[
 {x:"Escanteio deles. O time precisa se arrumar antes da cobrança. O goleiro comanda!",foco:"g"},
 {x:"Um fica na primeira trave, do lado da bola. É o passe mais rápido.",m:{d:[14.4,38]},foco:"d"},
 {x:"O fixo protege o meio, na frente do gol.",m:{f:[10.4,36.2]},foco:"f"},
 {x:"O ala do outro lado cuida da segunda trave.",m:{e:[7.6,37.2]},foco:"e"},
 {x:"E um fica na entrada da área, para o chute de fora.",m:{p:[12.6,31]},foco:"p"},
 {x:"Cobraram forte na primeira trave e ele cortou!",b:"d"},
 {x:"Bola longe do nosso gol, no colega que saiu correndo.",m:{p:[16,25],r1:[12.6,24]},b:"p"}],
 q:{x:"Escanteio deles. Você é o pivô (com o anel). Onde ajuda mais?",ini:{g:[10.8,39],d:[14.4,38],f:[10.2,36],e:[6.8,36.8],p:[16.4,28],r1:[12,27.6],r2:[5.6,35],r3:[19.5,39.4],r4:[13.4,35]},b:[20,40],foco:"p",o:[
  {t:"Na frente, esperando o contra-ataque",a:[10,20],w:"Ficou um buraco na entrada da área, e o chute saiu dali.",go:[{m:{p:[10,20.6]}},{b:"r1"},{b:[11.3,40.7]}]},
  {t:"Dentro do gol",a:[9,40.5],w:"O goleiro já estava lá. Faltou alguém na entrada da área.",go:[{m:{p:[8.8,39.2]}},{b:"r1"},{b:[11.3,40.7]}]},
  {t:"Na entrada da área",a:[12.8,31.6],ok:1,w:"Você fechou o chute de fora e ficou com a bola.",go:[{m:{p:[12.6,31]}},{b:"p"}]}]},
 r:{x:"O que o time faz primeiro quando sai um escanteio contra?",o:[{t:"Cada um vai rápido para o seu lugar",ok:1},{t:"Todos correm na bola"},{t:"Reclama com o juiz"}],w:"Quem se arruma antes da cobrança não deixa espaço."},
 tr:{a:"jogada",t:"Quatro lugares",m:"2 times de 4, 1 goleiro e 1 bola",p:["Marque os 4 lugares com chinelos: primeira trave, meio, segunda trave e entrada da área.","Ao sinal, os defensores correm para os lugares antes de alguém contar até 4.","O outro time cobra 8 escanteios. Roubou a bola? Contra-ataque!","Troquem de lugar a cada 2 cobranças e, depois, de função."]}}
);
AULAS.push(
{t:"Cobertura",s:"Atrás do colega, pronto para ajudar",v:"def",ini:{g:[10.6,38.8],f:[9,33],e:[4.6,29],d:[16,27.4],p:[10,24.8],r1:[17.4,24.4],r2:[9.6,21.8],r3:[2.6,25],r4:[7,31.6]},b:"r1",
 ver:[
 {x:"O adversário está com a bola na lateral. O nosso ala marca de perto.",foco:"d"},
 {x:"Mas e se ele for driblado? Alguém precisa estar atrás. Isso é a cobertura."},
 {x:"O fixo se aproxima: um pouco atrás do colega e mais para o meio, na diagonal.",m:{f:[12.8,31.2]},foco:"f"},
 {x:"Os outros também chegam para o lado da bola e fecham o meio.",m:{e:[7.4,29.4],p:[12.2,24.4]}},
 {x:"O ala deles passou pelo marcador!",m:{r1:[16.4,30],d:[17.6,27.4]},b:"r1"},
 {x:"Sem problema: o fixo chega e rouba. Quem foi driblado corre para o lugar dele.",m:{f:[14.8,31.4],d:[12.4,33]},b:"f"}],
 q:{x:"O seu colega marca na lateral. Você é o fixo (com o anel). Onde fica?",ini:{g:[10.6,38.8],f:[10.4,32.6],e:[3.8,28.6],d:[16,28],p:[11.6,24.6],r1:[17.4,25],r2:[9.6,21.8],r3:[2.6,24.6],r4:[6.4,32.4]},b:"r1",foco:"f",o:[
  {t:"Ao lado do colega",a:[14,27.4],w:"Um drible só passou por vocês dois.",go:[{m:{f:[14,28]}},{m:{r1:[17.6,31.6]},b:"r1"},{b:[11.3,40.7]}]},
  {t:"Atrás dele, na diagonal",a:[13,31],ok:1,w:"Ele foi driblado, mas você já estava ali.",go:[{m:{f:[12.8,31.2]}},{m:{r1:[16.4,30],d:[17.6,27.6]},b:"r1"},{m:{f:[14.8,31.4]},b:"f"}]},
  {t:"Dentro da área, bem longe",a:[8.6,36],w:"Longe demais. O adversário teve tempo de avançar e chutar.",go:[{m:{f:[8.6,35.8]}},{m:{r1:[17,31],d:[17.8,27.6]},b:"r1"},{b:[11.3,40.7]}]}]},
 r:{x:"Você foi driblado e o colega cobriu. O que você faz?",o:[{t:"Paro e olho"},{t:"Corro para ocupar o lugar dele",ok:1},{t:"Reclamo"}],w:"Um cobre o outro. Assim nunca sobra um buraco."},
 tr:{a:"jogada",t:"Um marca, um cobre",m:"3 jogadores, 1 bola e 2 chinelos",p:["Um ataca e dois defendem um gol de chinelos.","Um defensor marca a bola. O outro fica atrás, na diagonal.","Foi driblado? O outro assume e vocês trocam de função.","Façam 8 ataques e troquem quem ataca."]}},

{t:"Atacar protegendo",s:"Voltar para trás da linha da bola",v:"full",ini:{g:[10,38],f:[10,17],e:[4,9],d:[16,9],p:[9,6],r0:[10,1],r1:[7,14],r2:[5.6,6.4],r3:[14,7],r4:[11.4,4]},b:"d",
 ver:[
 {x:"Seu time está no ataque. Três avançam e um fica um pouco atrás.",foco:"f"},
 {x:"Ele é a proteção. Se a bola for perdida, já tem alguém no caminho.",z:[10,18,3]},
 {x:"Perdemos a bola!",b:"r3"},
 {x:"O fixo não se joga na bola. Ele recua devagar para atrasar o ataque deles.",m:{f:[10,24],r3:[13.4,14],r1:[6,19]},b:"r3",foco:"f"},
 {x:"Enquanto isso, todos correm para trás da linha da bola.",m:{d:[14.4,24],e:[5.4,24.6],p:[10.4,21],f:[10,28.4],r3:[13,17.6],r1:[6,21.6]},b:"r3"},
 {x:"A linha da bola é uma linha imaginária que cruza a quadra onde a bola está. Atrás dela, um ajuda o outro."}],
 q:{x:"O seu time perdeu a bola na frente. Você é o ala esquerda (com o anel). Para onde vai?",ini:{g:[10,38],f:[10,23],e:[4,10],d:[16.6,9],p:[9,6],r0:[10,1],r1:[7,17],r2:[6,6.6],r3:[13,13],r4:[12,4]},b:"r3",foco:"e",o:[
  {t:"Fico na frente, esperando a bola voltar",a:[3,6],w:"Eles atacaram com um a mais e o seu lado ficou vazio.",go:[{b:"r1"},{m:{r1:[6.6,27]},b:"r1"},{b:[9,40.7]}]},
  {t:"Corro atrás de quem está com a bola",a:[9.6,12],w:"Você saiu do seu lado. Bastou um passe para lá.",go:[{m:{e:[10,11.4]}},{b:"r1"},{m:{r1:[6.6,27]},b:"r1"}]},
  {t:"Corro para trás da linha da bola",a:[6,23],ok:1,w:"Você voltou a tempo e ainda cortou o passe.",go:[{m:{e:[6.4,21],d:[15.4,18.4],f:[10.4,25]}},{m:{e:[8.6,17.8]},b:"e"}]}]},
 r:{x:"O fixo está sozinho contra o ataque deles. O que ele faz primeiro?",o:[{t:"Atrasa a jogada até o time voltar",ok:1},{t:"Dá um carrinho"},{t:"Corre para o ataque"}],w:"Atrasar dá tempo para os colegas chegarem."},
 tr:{a:"jogada",t:"Perdeu, voltou",m:"2 times de 3 ou 4 e 1 bola",p:["Joguem normalmente, em quadra pequena.","Perdeu a bola? Todos têm 4 segundos para ficar atrás dela.","Quem não voltar a tempo dá 1 ponto para o outro time.","Joguem 3 partidas de 3 minutos."]}},

{t:"Três alturas de marcação",s:"Alta, média ou baixa",v:"full",ini:{g:[10,37.5],p:[10,11],e:[4.4,14.4],d:[15.6,14.4],f:[10,23],r0:[10,1.4],r1:[10,8],r2:[3,12],r3:[17,12],r4:[10,20.4]},b:"r1",
 ver:[
 {x:"O time escolhe em que altura da quadra vai começar a marcar. São três jeitos."},
 {x:"Alta: perto do gol deles. Se roubar a bola, o gol está perto. Mas sobra espaço atrás.",z:[10,31,4]},
 {x:"Média: o time espera no meio da quadra. Cansa menos e protege as costas.",m:{p:[10,20.6],e:[5,23.6],d:[15,23.6],f:[10,29],r1:[10,14],r2:[3,18],r3:[17,18],r4:[10,26]},b:"r1"},
 {x:"Baixa: perto do nosso gol. Fecha os espaços, mas deixa o adversário chutar de mais perto.",m:{p:[10,28],e:[5.6,31],d:[14.4,31],f:[10,35],g:[10,39],r1:[10,24.4],r2:[3,27],r3:[17,27],r4:[10,32.2]},b:"r1"},
 {x:"O segredo é o mesmo nas três: o time sobe e desce junto."}],
 q:{x:"Três colegas subiram para apertar lá na frente. Você é o fixo (com o anel). O que faz?",ini:{g:[10,37.5],p:[8.8,11],e:[4.4,14.4],d:[15.6,14.4],f:[10,32],r0:[10,1.4],r1:[10,8],r2:[3,12],r3:[17,12],r4:[13,20]},b:"r1",foco:"f",o:[
  {t:"Fico perto do nosso gol",a:[10,35],w:"Abriu um buraco no meio e o pivô deles recebeu livre.",go:[{m:{f:[9.8,34.6]}},{b:"r4"},{m:{r4:[12.4,28]},b:"r4"},{b:[11.3,40.7]}]},
  {t:"Subo junto e marco o pivô deles",a:[12.4,23],ok:1,w:"O time ficou junto e você chegou antes no passe.",go:[{m:{f:[12.4,22.4]}},{m:{f:[12,17.6]},b:"f"}]},
  {t:"Corro até a bola também",a:[13,9.6],w:"Foram todos na bola. Um passe e o pivô deles ficou sozinho.",go:[{m:{f:[13,9.8]}},{b:"r4"},{m:{r4:[12.4,28]},b:"r4"},{b:[11.3,40.7]}]}]},
 r:{x:"O que acontece se só metade do time subir?",o:[{t:"O time cansa menos"},{t:"Nada muda"},{t:"Abre um buraco no meio",ok:1}],w:"Combinem a altura antes e andem juntos."},
 tr:{a:"jogada",t:"Alta, média, baixa",m:"2 times de 4 e 1 bola",p:["Um time troca passes. O outro marca.","O treinador ou um colega grita “alta”, “média” ou “baixa”.","O time inteiro vai para a altura certa, junto.","Façam 5 minutos e troquem as funções."]}},

{t:"2 contra 1 no ataque",s:"A chance mais clara do jogo",v:"atk",ini:{f:[7,18],d:[13.6,17],r0:[10,1],r1:[10,9]},b:"f",
 ver:[
 {x:"São dois do seu time contra um marcador. Aproveite antes de os outros voltarem!"},
 {x:"Primeiro, abram. Longe um do outro, ele não consegue marcar os dois.",m:{d:[16,13],f:[6.8,14.6]}},
 {x:"Quem está com a bola vai na direção do marcador, para ele ter que escolher.",m:{f:[8,11.6],d:[15.4,9.8],r1:[9,9.2]},b:"f",foco:"f"},
 {x:"Ele veio na bola? Passe para o colega.",b:"d"},
 {x:"Sozinho com o goleiro. Gol!",m:{f:[6.6,6]},b:[11,-.7]}],
 q:{x:"Agora o marcador ficou no caminho do passe. Você é o fixo, com a bola. O que faz?",ini:{f:[8,11],d:[15.4,9.6],r0:[10.6,1],r1:[11.4,9.4]},b:"f",foco:"f",o:[
  {t:"Passo para o ala",a:"d",w:"Era isso que o marcador esperava. Ele cortou.",go:[{b:"r1"}]},
  {t:"Avanço e chuto",a:[7.4,6.2],ok:1,w:"Ele fechou o passe, então o caminho do gol era seu.",go:[{m:{f:[7.6,5.8],r1:[10,7.6]},b:"f"},{b:[9,-.7]}]},
  {t:"Paro e espero",a:[5.4,14],w:"Demorou. O marcador chegou e a vantagem acabou.",go:[{m:{r1:[9.4,10.2]}},{b:"r1"}]}]},
 r:{x:"Por que levar a bola na direção do marcador?",o:[{t:"Para ele ter que escolher quem marcar",ok:1},{t:"Para bater nele"},{t:"Para gastar tempo"}],w:"Se ele vem em você, passe. Se fica no colega, avance."},
 tr:{a:"jogada",t:"Dois contra um",m:"3 jogadores, 1 bola e 1 gol",p:["Dois atacam, um defende. Comecem a 12 passos do gol.","Só pode dar 1 ou 2 passes. Decidam rápido.","Depois do ataque, quem chutou vira o defensor.","Façam 10 ataques e contem os gols."]}},

{t:"2 contra 1 na defesa",s:"Atrasar até a ajuda chegar",v:"def",ini:{g:[10,38],f:[10,29],r1:[6,24.4],r2:[15,25],d:[17.4,21.6],e:[2.6,21.4]},b:"r1",
 ver:[
 {x:"São dois deles contra você. Calma: a sua missão é ganhar tempo.",foco:"f"},
 {x:"Não dê o bote. Se errar, sobra só o goleiro."},
 {x:"Recue devagar, no meio dos dois, e atrapalhe o passe.",m:{f:[10.4,31.6],r1:[6.6,28],r2:[14.4,28.6]},b:"r1",foco:"f"},
 {x:"O goleiro cuida do chute de quem está com a bola.",m:{g:[9,36.8]},foco:"g"},
 {x:"Cada segundo ajuda. Os colegas estão voltando!",m:{e:[4.8,27],d:[16.2,27]}},
 {x:"A ajuda chegou e a bola é nossa.",b:"e"}],
 q:{x:"Dois atacantes vêm na sua direção. Você é o fixo (com o anel). O que faz?",ini:{g:[10,38],f:[10,29.4],r1:[6,25],r2:[14.6,26],d:[17.4,21.6],e:[2.6,21.4]},b:"r1",foco:"f",o:[
  {t:"Corro direto na bola",a:[7.4,27.6],w:"Foi só passar para o lado e ele ficou sozinho.",go:[{m:{f:[7.2,27]}},{b:"r2"},{b:[11.3,40.7]}]},
  {t:"Marco quem está sem a bola",a:[13.4,28.6],w:"O caminho do gol ficou aberto para quem tinha a bola.",go:[{m:{f:[13.4,28.2]}},{m:{r1:[7.6,32]},b:"r1"},{b:[8.8,40.7]}]},
  {t:"Recuo no meio, fechando o passe",a:[10.4,32.6],ok:1,w:"Você atrasou o ataque e o colega chegou para roubar.",go:[{m:{f:[10.4,32],r1:[6.8,28.6],r2:[14,29]},b:"r1"},{m:{e:[5,27.6]}},{b:"e"}]}]},
 r:{x:"No 2 contra 1, quem ajuda você na defesa?",o:[{t:"Ninguém"},{t:"O goleiro e os colegas que voltam",ok:1},{t:"O juiz"}],w:"Você fecha o passe, o goleiro cuida do chute e o time volta correndo."},
 tr:{a:"jogada",t:"Segura 5 segundos",m:"3 jogadores, 1 bola e 1 gol",p:["Dois atacam, um defende.","O defensor ganha 1 ponto se segurar o ataque por 5 segundos sem levar gol.","Nada de se jogar na bola: recue de lado, olhando a bola e o colega dela.","Troquem o defensor a cada 3 ataques."]}},

{t:"3 contra 2 no contra-ataque",s:"Bola no meio, colegas abertos",v:"atk",ini:{f:[10,18],e:[5,16],d:[15,16],r0:[10,1],r1:[8.4,9],r2:[12,7]},b:"f",
 ver:[
 {x:"Roubamos a bola e temos três contra dois. Quem está com ela vai pelo meio.",foco:"f"},
 {x:"Do meio dá para passar para os dois lados. Os colegas abrem.",m:{e:[3.6,11],d:[16.6,11],f:[10,14]},b:"f"},
 {x:"Espere um marcador vir em você.",m:{r1:[9.4,11.4]}},
 {x:"Agora! O passe vai para o lado que ele deixou.",b:"e"},
 {x:"O outro ala corre para a segunda trave.",m:{d:[13,3.2],r2:[7,4.4],e:[4.2,8],r0:[8.8,1]},b:"e",foco:"d"},
 {x:"Passe para ele…",b:"d"},
 {x:"A bola entrou. Foi gol do nosso time!",b:[11,-.7]}],
 q:{x:"Três contra dois, e o fixo está com a bola no meio. Para onde ela vai? Toque no jogador ou no lugar.",ini:{f:[10,13],e:[3.6,9.6],d:[16.4,9.6],r0:[10,1],r1:[6.2,10],r2:[10.4,8.4]},b:"f",o:[
  {t:"Para o ala direita",a:"d",ok:1,w:"Os dois marcadores estavam do outro lado. Ele recebeu livre.",go:[{b:"d"},{m:{d:[14.6,6]},b:"d"},{b:[11,-.7]}]},
  {t:"Para o ala esquerda",a:"e",w:"Tinha um marcador nesse caminho.",go:[{b:"r1"}]},
  {t:"Chuto daqui mesmo",a:[10,10.8],w:"O marcador estava na frente. Era melhor usar o colega livre.",go:[{b:"r2"}]}]},
 r:{x:"Três correram para o contra-ataque. E o quarto jogador?",o:[{t:"Fica mais atrás, para proteger",ok:1},{t:"Vai para o banco"},{t:"Entra no gol deles"}],w:"Se a bola for perdida, ele atrasa o adversário até o time voltar."},
 tr:{a:"jogada",t:"Três contra dois, vai e volta",m:"5 jogadores, 1 bola e 2 gols",p:["Três atacam e dois defendem.","O ataque tem 8 segundos para chutar.","Os dois defensores roubaram? Atacam o outro gol, contra quem chutou por último.","Joguem 4 rodadas de 2 minutos."]}},

{t:"Goleiro-linha no ataque",s:"Cinco contra quatro",v:"atk",ini:{g:[10,17.6],f:[3.4,14],d:[16.6,14],e:[4.4,5],p:[15.6,5],r0:[10,1],r1:[7.6,11],r2:[12.4,11],r3:[7,5.6],r4:[13,5.6]},b:"g",
 ver:[
 {x:"O goleiro subiu e virou mais um no ataque. São cinco contra quatro!",foco:"g"},
 {x:"É arriscado: o nosso gol fica vazio. Os times usam mais no fim, quando precisam de um gol."},
 {x:"Fiquem bem abertos e passem rápido, para a marcação correr.",m:{r1:[5.8,11.4],r2:[10,11.2]},b:"f"},
 {x:"Volta para o meio…",b:"g"},
 {x:"…e vira para o outro lado antes de a marcação chegar.",b:"d"},
 {x:"Bola no fundo. Olha a segunda trave!",m:{r2:[13,11.4],r4:[13.8,7.2],r3:[9,5.8],e:[6.6,3],r0:[11.6,1.2]},b:"p",foco:"e"},
 {x:"Passe para o ala…",b:"e"},
 {x:"A bola entrou. Foi gol, com todo mundo no ataque!",b:[9,-.7]}],
 q:{x:"A marcação foi toda para a esquerda. Para quem o goleiro passa? Toque no jogador.",ini:{g:[10,17.6],f:[3.4,13],d:[16.6,13],e:[4.4,5],p:[15.6,5],r0:[10,1],r1:[5.6,12.8],r2:[9.4,11],r3:[6.2,6],r4:[12,5.6]},b:"g",o:[
  {t:"O fixo, na esquerda",a:"f",w:"A marcação já esperava esse passe.",go:[{b:"r1"}]},
  {t:"O ala, lá na frente",a:"e",w:"Passe longo no meio da marcação. E o nosso gol estava vazio!",go:[{b:"r3"}]},
  {t:"O ala direita, do outro lado",a:"d",ok:1,w:"Virou o jogo e achou quem estava livre.",go:[{b:"d"},{b:"p"},{b:[11,-.7]}]}]},
 r:{x:"Qual é o maior perigo de usar goleiro-linha?",o:[{t:"Cansar o goleiro"},{t:"Perder a bola com o nosso gol vazio",ok:1},{t:"Ter gente demais no banco"}],w:"Por isso, só passe seguro. Aprenda bem os outros treinos antes deste."},
 tr:{a:"jogada",t:"Cinco contra quatro",m:"9 jogadores ou menos (4 contra 3), 1 bola",p:["O ataque troca passes em volta da defesa, sem pressa de chutar.","Regra: no máximo 2 toques por jogador.","Contem 6 passes antes de tentar a bola na segunda trave.","Joguem 3 rodadas de 3 minutos."]}},

{t:"Defender o goleiro-linha",s:"Um losango que anda junto",v:"def",ini:{g:[10,38.8],p:[10,26],e:[6,30],d:[14,30],f:[10,33.6],r0:[10,21.6],r1:[3,25],r2:[17,25],r3:[4.4,35],r4:[15.6,35]},b:"r0",
 ver:[
 {x:"O goleiro deles subiu. São cinco contra quatro: não dá para marcar um a um."},
 {x:"Fechem o meio em losango: um na frente, dois nos lados e um atrás."},
 {x:"A bola foi para o lado? O losango inteiro anda para lá.",m:{p:[7.4,26.2],e:[5.2,29],d:[11.6,31],f:[7.6,34],g:[9,38.6]},b:"r1"},
 {x:"Fique no caminho do passe, não colado no jogador.",foco:"e"},
 {x:"A bola voltou, o losango volta também. Sem pressa!",m:{p:[10,25.4],e:[6.2,30],d:[13.8,30],f:[10,33.6],g:[10,38.8]},b:"r0"},
 {x:"Uma hora o passe sai errado. A bola é nossa, e o gol deles está vazio!",b:"p"}],
 q:{x:"A bola foi para o lado. Você é o da frente do losango (com o anel). Para onde vai?",ini:{g:[9,38.6],p:[10.6,26],e:[5,29],d:[11.8,31],f:[7.4,34],r0:[10,21.6],r1:[3,25],r2:[17,25],r3:[4.4,36],r4:[15.6,35]},b:"r1",foco:"p",o:[
  {t:"Corro até a bola",a:[5.4,25.4],w:"Você saiu do meio, a bola voltou e o chute saiu livre.",go:[{m:{p:[5,26.4]}},{b:"r0"},{b:[10.8,40.7]}]},
  {t:"Ando para o lado e fecho o passe do meio",a:[7.6,27],ok:1,w:"Você andou junto com o losango e cortou o passe.",go:[{m:{p:[7.4,26.2]}},{m:{p:[7,24.4]},b:"p"}]},
  {t:"Fico com o jogador mais longe",a:[15,26.6],w:"O meio ficou aberto bem na frente do gol.",go:[{m:{p:[15,26.4]}},{b:"r0"},{b:[10.8,40.7]}]}]},
 r:{x:"Por que não marcar um a um contra o goleiro-linha?",o:[{t:"Porque é proibido"},{t:"Porque cansa o goleiro"},{t:"Porque eles têm um jogador a mais",ok:1}],w:"Sempre sobraria um livre. Marque os espaços e os passes."},
 tr:{a:"jogada",t:"Losango vivo",m:"4 defensores, 5 atacantes e 1 bola",p:["Sem roubar: a bola gira e o losango só acompanha, por 1 minuto.","Agora vale cortar passes. Cada corte vale 1 ponto.","Falem o tempo todo: “meu lado”, “volta”, “junto”.","Troquem de lugar no losango a cada rodada."]}},

{t:"Jogar com um a menos",s:"O triângulo depois da expulsão",v:"def",ini:{g:[10,38.8],p:[10,27],e:[6.6,32],d:[13.4,32],r1:[6.6,23.4],r2:[13.4,23.4],r3:[4,33.6],r4:[16,33.6]},b:"r1",
 ver:[
 {x:"Um colega foi expulso. Somos três na linha contra quatro. Dá para segurar!"},
 {x:"Depois de 2 minutos entra outro jogador. Se eles fizerem um gol antes, também pode entrar."},
 {x:"Formem um triângulo: um na frente e dois atrás.",foco:"p"},
 {x:"A bola anda, o triângulo anda junto.",m:{p:[12,26.2],e:[8.6,32.6],d:[14.4,32]},b:"r2"},
 {x:"O da frente atrapalha o chute. Os de trás cuidam de quem está perto do gol.",foco:"d"},
 {x:"Roubou? Segure a bola com calma. O tempo está do seu lado.",b:"p"}],
 q:{x:"Estamos com um a menos. Você é o da frente do triângulo (com o anel). Onde fica?",ini:{g:[10,38.8],p:[12,27.4],e:[6.2,32.4],d:[13,32],r1:[6.6,23.4],r2:[13.4,23.4],r3:[4,34],r4:[16,33.6]},b:"r1",foco:"p",o:[
  {t:"Dentro da nossa área",a:[10,35.8],w:"Ninguém atrapalhou o chute de fora.",go:[{m:{p:[11,35.6]}},{b:[9,40.7]}]},
  {t:"Do lado sem bola",a:[16,27.4],w:"O caminho do gol ficou aberto para quem tinha a bola.",go:[{m:{p:[15.6,27]}},{b:[9,40.7]}]},
  {t:"Na frente da bola, fechando o chute",a:[7.6,26.8],ok:1,w:"O chute parou em você. A bola é nossa!",go:[{m:{p:[7.4,26]}},{b:"p"}]}]},
 r:{x:"Quando pode entrar outro jogador no lugar do expulso?",o:[{t:"Nunca mais"},{t:"Na hora"},{t:"Depois de 2 minutos ou se eles fizerem um gol antes",ok:1}],w:"No jogo de criança o tempo pode ser diferente. Pergunte ao treinador."},
 tr:{a:"jogada",t:"Dois minutos de resistência",m:"3 defensores, 4 atacantes, 1 goleiro e 1 bola",p:["Marquem 2 minutos no relógio.","O trio defende em triângulo. O outro time tenta o gol.","Roubou a bola? Segure ou chute para longe da área.","Cada minuto sem levar gol vale 1 ponto. Depois troquem."]}}
);
AULAS.push(
{t:"Arca",s:"O fixo foge, o pivô abre e o ala faz o gato",v:"atk",ini:{f:[13.6,17.4],d:[8.6,17.6],e:[3,12.6],p:[10,8],r0:[10,1],r1:[13,14],r2:[3.4,10.8],r3:[9.4,14.2],r4:[10,5.2]},b:"f",
 ver:[
 {x:"A Arca é uma movimentação de ataque. Cada um corre na sua hora, para abrir espaço para o chute."},
 {x:"O fixo solta a bola para o ala ao lado.",b:"d"},
 {x:"Passo 1, a fuga: o fixo corre para a frente pelo lado direito.",m:{f:[17.4,9.4],r1:[15.4,11]},foco:"f"},
 {x:"Passo 2, o apoio: o pivô abre para receber.",m:{p:[5.4,8.4],r4:[6.6,6]},foco:"p"},
 {x:"A bola entra no pivô.",b:"p"},
 {x:"Passo 3, o gato: o ala esquerda finge que volta…",m:{e:[2.6,14.6],r2:[3.2,12.2]},foco:"e"},
 {x:"…e corre rápido para o meio. O pivô passa para ele.",m:{e:[9.4,10.4],r2:[6.2,12.4],r3:[10.8,13.4]},b:"e",foco:"e"},
 {x:"Passo 4, a decisão: a bola vai para o fixo, que ficou livre lá na frente.",m:{f:[15.6,6.6],r1:[15.6,10]},b:"f",foco:"f"},
 {x:"Ele escolhe: passar para alguém melhor ou chutar. Gol!",b:[11,-.7]}],
 q:{x:"O pivô abriu e recebeu. Você é o ala esquerda (com o anel). O que faz agora?",ini:{f:[17.4,9.4],d:[8.6,17.6],e:[2.8,13.6],p:[5.4,8.4],r0:[10,1],r1:[15.4,11],r2:[3.8,11.2],r3:[9.4,14.2],r4:[6.6,6]},b:"p",foco:"e",o:[
  {t:"Fico aberto, esperando",a:[2.6,17],w:"O pivô ficou sem ajuda e perdeu a bola.",go:[{b:"r4"}]},
  {t:"Finjo que volto e corro para o meio",a:[10,11.4],ok:1,w:"Esse é o gato! Você recebeu e achou o fixo livre.",go:[{m:{e:[2.6,14.6],r2:[3.2,12.2]}},{m:{e:[9.4,10.4],r2:[6.2,12.4],r3:[10.8,13.4]},b:"e"},{m:{f:[15.6,6.6],r1:[15.6,10]},b:"f"},{b:[11,-.7]}]},
  {t:"Corro para o canto, perto do pivô",a:[2.4,5.4],w:"Você levou o seu marcador para cima do pivô.",go:[{m:{e:[2.8,5.6],r2:[3.6,7.6]}},{b:"r2"}]}]},
 r:{x:"Por que o fixo foge primeiro na Arca?",o:[{t:"Para descansar na frente"},{t:"Para sair da jogada"},{t:"Para receber livre no fim da jogada",ok:1}],w:"Enquanto todos olham o pivô e o ala, ele aparece livre do outro lado."},
 tr:{a:"jogada",t:"Arca em quatro tempos",m:"4 jogadores de linha, 1 goleiro e 1 bola",p:["Façam andando e falando alto: “fuga”, “apoio”, “gato”, “decisão”.","O ala só corre depois que a bola chega no pivô.","Repitam 8 vezes sem marcação. Depois coloquem 2 marcadores.","No fim, o fixo escolhe: chutar ou passar para quem está na segunda trave."]}}
);
const TATICAS=[{n:"Sistemas de jogo",a:[37,40,42]},{n:"Rodízios e movimentações",a:[38,41,43,39,58,44]},{n:"Bola parada",a:[45,46,47,48]},{n:"Posicionamento correto",a:[49,50,51]},{n:"Situações de jogo",a:[52,53,54,55,56,57]}];
const TAT=TATICAS.flatMap(g=>g.a);
