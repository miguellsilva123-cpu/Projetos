// Aulas por posição. Mesmo formato de aulas.js; eu = jogador que aparece como "Você" na quadra.
// Números das aulas (usados no endereço e no progresso, não mude a ordem):
// 12-16 goleiro, 17-21 fixo, 22-26 ala direita, 27-31 ala esquerda (espelho da direita), 32-36 pivô.
[[3,'f'],[4,'f'],[6,'d'],[11,'g']].forEach(([n,i])=>AULAS[n-1].eu=i);

const GOLEIRO=[
{t:"O que faz o goleiro",s:"O seu trabalho na quadra",v:"def",eu:"g",ini:{g:[10,38.8],f:[10,31],e:[4,27],d:[17.5,30],r1:[10,24],r2:[7.5,22]},b:"r1",
 ver:[
 {x:"Você é o goleiro: o último que defende e o primeiro que ataca.",foco:"g"},
 {x:"Seu ponto de partida é o meio do gol, um passo à frente da linha. Daqui você alcança os dois lados.",z:[10,38.8,1.8]},
 {x:"A bola andou? Você anda também. Imagine uma linha da bola até o meio do gol e fique em cima dela.",m:{r1:[14.5,26],g:[10.9,38]},b:"r1",foco:"g"},
 {x:"Ele chutou e você estava no caminho. Defesa!",m:{g:[11,37.6]},b:"g"},
 {x:"Agora você é o primeiro atacante. Olhe e solte a bola para o colega livre.",b:"e"}],
 q:{x:"A bola foi para o lado direito da quadra. Onde você fica?",ini:{g:[10,38.8],f:[10.5,31],d:[18.8,26],r1:[16.5,28],r2:[6,25]},b:"r1",foco:"g",o:[
  {t:"No meio do gol, sem sair do lugar",a:[9.2,39.4],w:"O canto do lado da bola ficou aberto. Quando a bola anda, você anda.",go:[{b:[11.2,40.7]}]},
  {t:"Na linha entre a bola e o gol",a:[11.6,37.6],ok:1,w:"Você fechou o canto mais perto e ainda alcança o outro.",go:[{m:{g:[11.4,37.6]}},{b:"g"}]},
  {t:"Corro até a bola",a:[15.6,33],w:"Você saiu demais. Ele passou para o colega e o gol ficou vazio.",go:[{m:{g:[15.2,32]}},{b:"r2"},{b:[9.4,40.7]}]}]},
 r:{x:"Qual é o ponto de partida do goleiro?",o:[{t:"Encostado em uma trave"},{t:"O meio do gol, um passo à frente da linha",ok:1},{t:"O meio da quadra"}],w:"Do meio você chega rápido nos dois cantos. É para lá que você volta depois de cada lance."},
 tr:{a:{cone:[[4.6,11.8],[9.4,11.8]],ini:{g:[7,10],d:[7,4]},b:"d",k:[{m:{d:[10.5,4.5],g:[7.9,9.7]},b:"d"},{b:"g"},{b:"d"},{m:{d:[3.5,4.5],g:[6.1,9.7]},b:"d"},{b:"g"},{b:"d"}]},t:"Linha da bola",m:"Uma bola macia, dois chinelos e um parceiro",p:["Faça um gol com os chinelos, com 4 passos entre eles.","O parceiro anda para os lados com a bola na mão.","Acompanhe, sempre entre a bola e o meio do gol.","Ele joga a bola e você segura. Faça 3 séries de 8."]}},

{t:"Sua responsabilidade",s:"Proteger o gol e falar com a defesa",v:"def",eu:"g",ini:{g:[10,38.8],f:[10.6,31.4],e:[4,29],d:[13,27],p:[10,24.5],r1:[16.5,24],r2:[4,24],r3:[10,21],r4:[7.2,33.6]},b:"r1",
 ver:[
 {x:"Você enxerga a quadra toda de frente. Seus colegas, não. Por isso a sua voz vale muito.",foco:"g"},
 {x:"Olhe este adversário: ele entrou nas costas do fixo, e o fixo não viu.",foco:"r4"},
 {x:"Fale curto, com o nome e o lado: “Fixo, esquerda!”. Ele ouve e cobre.",m:{f:[8.2,32]},foco:"f"},
 {x:"Lançaram a bola nas costas da defesa? Se você chega primeiro, ela é sua. Saia rápido.",b:[11.4,34.8],m:{g:[11,36.8]}},
 {x:"Peguei! Dentro da sua área você pode usar as mãos. Fora dela, só os pés.",m:{g:[11,35.8]},b:"g"}],
 q:{x:"Lançaram a bola nas costas da defesa e ela está mais perto de você. O que você faz?",ini:{g:[10,38.4],f:[7,29],d:[16,28],r1:[12,20],r2:[13.4,28.5]},b:[10.4,35],o:[
  {t:"Saio rápido e fico com a bola",a:[10.4,36.4],ok:1,w:"Você chegou antes. Goleiro decidido evita o chute.",go:[{m:{g:[10,36]},b:"g"}]},
  {t:"Espero no gol",a:[9.2,39.6],w:"O atacante chegou primeiro e ficou sozinho com você.",go:[{m:{r2:[10.6,34]},b:"r2"},{b:[8.9,40.7]}]},
  {t:"Deixo para o fixo",a:"f",w:"O fixo estava mais longe. Na bola perto de você, quem decide é você.",go:[{m:{f:[8.6,32],r2:[10.6,34]},b:"r2"},{b:[8.9,40.7]}]}]},
 r:{x:"Qual aviso ajuda mais o colega?",o:[{t:"“Cuidado aí!”"},{t:"Ficar quieto para não atrapalhar"},{t:"“Fixo, esquerda!”",ok:1}],w:"Nome e lado. Com duas palavras o colega já sabe o que fazer."},
 tr:{a:{sem:1,cone:[[3.4,6],[10.6,6]],ini:{g:[7,11],d:[7,6]},b:[7,.5],k:[{m:{d:[10,6]}},{m:{d:[7,6]}},{m:{d:[4,6]}},{m:{d:[7,6]}}]},t:"Voz de comando",m:"Um parceiro e dois chinelos, sem bola",p:["O parceiro fica de costas para você, entre os chinelos.","Fale alto o nome dele e o lado: “Léo, direita!”.","Ele desliza até o chinelo e volta.","Faça 10 avisos e depois troquem."]}},

{t:"Suas chances claras",s:"A defesa que vira ataque",v:"full",eu:"g",ini:{g:[10,38],f:[10,30],e:[3,28],d:[17,27],p:[12,25],r0:[10,2],r1:[8,27],r2:[5,25],r3:[6,33],r4:[10,22]},b:"g",
 ver:[
 {x:"Sua chance clara vem logo depois da defesa: o adversário ainda está todo no ataque.",foco:"g"},
 {x:"Levante a cabeça. O ala direita já correu e está livre.",m:{d:[17.5,22.5]},foco:"d"},
 {x:"Solte a bola rápido, no caminho dele. Você tem 4 segundos.",b:"d"},
 {x:"Ele leva para a frente e o pivô acompanha do outro lado. São dois contra um!",m:{d:[16.5,9],p:[7,8],r4:[12.6,11]},b:"d"},
 {x:"Passe para o pivô, que chega livre.",b:"p"},
 {x:"Gol! E tudo começou com você.",b:[9.2,-.7]}],
 q:{x:"Você defendeu. Para quem sai o passe rápido? Toque no jogador.",ini:{g:[10,38],f:[10,31],e:[3,26],d:[17,29],p:[10,23],r0:[10,2],r1:[10,28.4],r2:[13,25],r3:[15.6,31.5],r4:[10,20.4]},b:"g",o:[
  {t:"O ala direita",a:"d",w:"Tinha um marcador no caminho do passe. Olhe os dois lados antes.",go:[{b:"r3"},{b:[11,40.7]}]},
  {t:"O fixo",a:"f",w:"Ele está de costas e marcado de perto. Perder a bola ali é muito perigoso.",go:[{b:"f"},{b:"r1",m:{r1:[10,29.4]}},{m:{r1:[7.8,33]},b:"r1"},{b:[9,40.7]}]},
  {t:"O ala esquerda",a:"e",ok:1,w:"Ele estava livre e com a quadra aberta na frente. Contra-ataque perfeito!",go:[{b:"e"},{m:{e:[4,8],r4:[8.5,12]},b:"e"},{b:[9,-.7]}]}]},
 r:{x:"Qual é a melhor hora para o contra-ataque?",o:[{t:"Logo depois da defesa",ok:1},{t:"Quando o adversário já voltou"},{t:"Só no fim do jogo"}],w:"Nos primeiros segundos o adversário ainda está virado para o seu gol."},
 tr:{a:{cone:[[3,3],[11,3]],ini:{g:[7,10.5],d:[7,4]},b:"d",k:[{b:"g"},{b:[3,3.6]},{b:"d"},{b:"g"},{b:[11,3.6]},{b:"d"}]},t:"Defendeu, soltou",m:"Uma bola macia, dois chinelos e um parceiro",p:["Coloque um chinelo de cada lado, atrás do parceiro.","Ele joga a bola e aponta para um chinelo.","Segure firme e role a bola nesse chinelo, antes de contar até 4.","Faça 12 vezes, 6 para cada lado."]}},

{t:"Visão de jogo",s:"Olhar antes de a bola chegar",v:"def",eu:"g",ini:{g:[10,38.5],f:[10,31],e:[3,30],d:[17,30],p:[10,22],r1:[10,26],r2:[6,27],r3:[13.5,28],r4:[10,19]},b:"f",
 ver:[
 {x:"Antes de a bola chegar, olhe três coisas: a bola, o adversário mais perto e o colega livre.",foco:"g"},
 {x:"O fixo está apertado e volta a bola para você.",m:{r1:[10,28.4]},b:"g"},
 {x:"Olhou antes? Então você já sabe: a direita está marcada e a esquerda está livre.",m:{r3:[15.4,30.4],r2:[8,28]},foco:"e"},
 {x:"Passe com a parte de dentro do pé, para o lado livre.",b:"e"},
 {x:"Atenção à regra: depois do seu passe, você só pode tocar na bola de novo, no nosso lado da quadra, se um adversário tocar nela antes.",foco:"g"}],
 q:{x:"O fixo vai voltar a bola para você. O que você faz antes de ela chegar?",ini:{g:[10,38.5],f:[10,31],e:[3,30],d:[17,30],p:[10,22],r1:[10,28.4],r2:[8,28],r3:[15.4,30.4],r4:[10,19]},b:"f",foco:"g",o:[
  {t:"Olho só para a bola",w:"Você precisou pensar com a bola no pé e o adversário chegou.",go:[{b:"g"},{m:{r1:[11.6,35.6]},b:"r1"},{b:[11,40.7]}]},
  {t:"Olho os dois lados da quadra",ok:1,w:"Quando a bola chegou, você já sabia quem estava livre.",go:[{b:"g"},{b:"e"}]},
  {t:"Preparo um chutão para a frente",w:"O chutão devolve a bola para o adversário. Tinha colega livre perto.",go:[{b:"g"},{b:"r4"}]}]},
 r:{x:"Você passou e o colega devolveu a bola para você, no nosso lado. Nenhum adversário tocou nela. Pode tocar?",o:[{t:"Sim, quantas vezes eu quiser"},{t:"Sim, mas só com a mão"},{t:"Não. Um adversário precisa tocar antes",ok:1}],w:"Se tocar, é falta para o outro time. Por isso, escolha bem o primeiro passe."},
 tr:{a:{ini:{g:[7,10.5],d:[7,4]},b:"d",k:[{b:"g"},{m:{g:[9,10.3]},b:"g"},{b:"d"},{m:{g:[7,10.5]}},{b:"g"},{m:{g:[5,10.3]},b:"g"},{b:"d"},{m:{g:[7,10.5]}}]},t:"Dedos e bola",m:"Uma bola e um parceiro",p:["O parceiro levanta alguns dedos e logo depois passa a bola com o pé.","Fale o número antes de a bola chegar.","Domine com a sola, puxe para um lado e devolva.","Faça 12 vezes."]}},

{t:"O que o time ganha com você",s:"Goleiro que joga com os pés",v:"def",eu:"g",ini:{g:[10,36],f:[10,29],e:[2.5,28],d:[17.5,28],p:[10,21],r1:[7.6,26],r2:[5.5,25],r3:[14.5,25],r4:[10,18.8]},b:"f",
 ver:[
 {x:"Quando você joga com os pés, o time ganha mais um para passar a bola.",foco:"g"},
 {x:"O fixo está marcado e volta para você. Agora são cinco para tocar e quatro para marcar.",m:{r1:[10,26.8]},b:"g"},
 {x:"Se um deles sai em você, alguém do seu time fica livre.",m:{r3:[12,31.2],d:[17.8,31]},foco:"d"},
 {x:"Passe para quem ficou livre. O time saiu jogando sem sofrer.",b:"d"},
 {x:"Esse é o seu benefício para o time: com um goleiro calmo, todo mundo joga com confiança.",m:{d:[18,23]},b:"d"}],
 q:{x:"Um adversário saiu em você. Quem ficou livre? Toque no jogador.",ini:{g:[10,36],f:[10,29],e:[2.5,33],d:[17.5,30],p:[10,21],r1:[10,26.8],r2:[7.8,31],r3:[15.4,29.6],r4:[10,18.8]},b:"g",o:[
  {t:"O ala esquerda",a:"e",ok:1,w:"Quem marcava o ala saiu em você. Você viu e passou para o lugar que ele deixou.",go:[{b:"e"},{m:{e:[2.5,24.5]},b:"e"}]},
  {t:"O fixo",a:"f",w:"Ele está marcado de perto, bem na frente do nosso gol.",go:[{b:"f"},{b:"r1",m:{r1:[10,27.4]}},{m:{r1:[12.4,31.6]},b:"r1"},{b:[11.2,40.7]}]},
  {t:"O ala direita",a:"d",w:"O marcador dele continuava por perto e cortou o passe.",go:[{b:"r3",m:{r3:[15.4,30.8]}},{b:[11,40.7]}]}]},
 r:{x:"Um marcador saiu em você. O que isso quer dizer?",o:[{t:"Que o jogo parou"},{t:"Que algum colega ficou livre",ok:1},{t:"Que preciso dar um chutão"}],w:"Eles têm quatro na linha. Se um vai no goleiro, falta um para marcar o resto do time."},
 tr:{a:{parede:[2,1.4,10,.7],ini:{g:[6,9.5]},b:"g",k:[{b:[6.4,2.6]},{b:"g"},{m:{g:[8.4,9.5]},b:"g"},{b:[8.8,2.6]},{b:"g"},{m:{g:[6,9.5]},b:"g"}]},t:"Pé de goleiro",m:"Uma bola e uma parede",p:["Passe na parede com a parte de dentro do pé.","Domine com a sola e puxe para o lado.","Passe com o outro pé.","Faça 3 séries de 12, sem deixar a bola escapar."]}}
];

const FIXO=[
{t:"O que faz o fixo",s:"O seu trabalho na quadra",v:"full",eu:"f",ini:{g:[10,38.5],f:[10,29],e:[3.5,23],d:[16.5,23],p:[10,12],r0:[10,1.5],r1:[10,24.5],r2:[6,19],r3:[14,19],r4:[10,9.5]},b:"f",
 ver:[
 {x:"Você é o fixo: joga mais atrás e arruma o time.",foco:"f"},
 {x:"Com a bola, você começa a jogada. Com calma, escolha um lado.",b:"d"},
 {x:"Passou? Ande para o lado da bola, sempre um pouco atrás dela. Assim você é a volta segura.",m:{f:[12.5,27],r1:[11,23.4],r3:[16,19.4]},foco:"f"},
 {x:"O ala não tem saída e devolve para você.",b:"f"},
 {x:"O jogo vira para o outro lado, onde tem mais espaço.",b:"e"},
 {x:"Perdemos a bola? Você já está no lugar certo: entre o adversário e o nosso gol.",m:{f:[8,29.5],r2:[5,20.4]},b:"r2",foco:"f"}],
 q:{x:"O ala direita está com a bola. Onde fica o fixo?",ini:{g:[10,38.5],f:[10,28],e:[3.5,22],d:[16.5,20],p:[10,10],r0:[10,1.5],r1:[10,23],r2:[6,18],r3:[15,17],r4:[10,7.5]},b:"d",foco:"f",o:[
  {t:"Na frente, perto do pivô",a:[10,13.6],w:"Ninguém ficou atrás. Perdemos a bola e eles saíram sozinhos.",go:[{m:{f:[10.5,14]}},{b:"r3"},{m:{r3:[12,31]},b:"r3"},{b:[11,40.7]}]},
  {t:"Um pouco atrás dele, livre para receber",a:[13.4,26],ok:1,w:"O ala tem para quem devolver, e o nosso gol continua protegido.",go:[{m:{f:[13.4,26]}},{b:"f"}]},
  {t:"Colado no ala",a:[14.4,22],w:"Perto demais. Você levou outro marcador para cima da bola.",go:[{m:{f:[14.4,22.4],r1:[13.2,20.4]}},{b:"r1"}]}]},
 r:{x:"Sem a bola, qual é o primeiro trabalho do fixo?",o:[{t:"Proteger a frente do nosso gol",ok:1},{t:"Esperar a bola no ataque"},{t:"Ficar na lateral"}],w:"Primeiro proteger, depois atacar. O time conta com você ali."},
 tr:{a:{ini:{f:[7,11],d:[11.5,5],e:[2.5,5]},b:"f",k:[{b:"d"},{m:{f:[9,10]}},{b:"f"},{b:"e"},{m:{f:[5,10]}},{b:"f"}]},t:"A volta segura",m:"Uma bola e dois ajudantes",p:["Fique atrás, com um ajudante na frente de cada lado.","Passe para um e ande para o lado dele.","Receba de volta e vire o jogo para o outro.","Jogue 3 rodadas de 2 minutos."]}},

{t:"Sua responsabilidade",s:"Marcar o pivô deles",v:"def",eu:"f",ini:{g:[10,38.8],f:[10,32.4],e:[5,28],d:[14.5,27.5],p:[10,24],r1:[15.5,23],r2:[4.5,23],r3:[10,20],r4:[10,30]},b:"r1",
 ver:[
 {x:"O pivô deles joga perto do nosso gol. Ele é a sua responsabilidade.",foco:"r4"},
 {x:"Fique entre ele e o nosso gol, a um braço de distância. Perto para atrapalhar, sem se encostar.",z:[10,32.4,1.8]},
 {x:"A bola foi para a lateral? Vá um pouco para o lado dela e fique pronto para chegar antes.",m:{r1:[17.5,26],d:[17,29.2],r4:[12,31],f:[11.6,33]},b:"r1",foco:"f"},
 {x:"Passe para o pivô: você chega antes e corta!",m:{f:[13.4,31]},b:"f"},
 {x:"Cortou? Jogue fácil para quem está livre. Nada de drible na frente do nosso gol.",m:{e:[5,27]},b:"e"}],
 q:{x:"O pivô deles recebeu de costas para o nosso gol. O que você faz?",ini:{g:[10,38.8],f:[10,33.4],e:[5,29],d:[15.6,28],r1:[10,21.5],r2:[4.5,24],r4:[10,30.4]},b:"r4",foco:"f",o:[
  {t:"Dou o bote de uma vez",w:"Ele girou em cima de você e ficou de frente para o gol.",go:[{m:{f:[8,30.8]}},{m:{r4:[12.2,34]},b:"r4"},{b:[11,40.7]}]},
  {t:"Fico longe, perto do goleiro",w:"Com tanto espaço, ele virou e chutou tranquilo.",go:[{m:{f:[8.6,36]}},{m:{r4:[11.4,32]},b:"r4"},{b:[11.1,40.7]}]},
  {t:"Fico de pé, perto dele, sem deixar girar",ok:1,w:"Ele não conseguiu virar. A ajuda chegou e roubou a bola.",go:[{m:{f:[10.4,32.8],e:[7.4,30]}},{m:{e:[8.4,31.4]},b:"e"}]}]},
 r:{x:"Onde você fica para marcar o pivô deles?",o:[{t:"Longe, para descansar"},{t:"Entre ele e o nosso gol",ok:1},{t:"Na lateral"}],w:"No caminho do gol, ele precisa passar por você."},
 tr:{a:{ini:{f:[7,9.4],d:[7,6.8]},b:"d",k:[{m:{d:[9.6,6.8],f:[9.4,9.4]},b:"d"},{m:{d:[7,6.8],f:[7,9.4]},b:"d"},{m:{d:[4.4,6.8],f:[4.6,9.4]},b:"d"},{m:{d:[7,6.8],f:[7,9.4]},b:"d"}]},t:"Não deixe girar",m:"Uma bola e um parceiro",p:["O parceiro fica de costas para você, com a bola.","Ele tenta virar de frente, andando para os lados.","Acompanhe de pé, com passos curtos e sem empurrar.","Faça 8 rodadas de 15 segundos e troquem."]}},

{t:"Suas chances claras",s:"O fixo que chega de trás",v:"atk",eu:"f",ini:{f:[10,18],e:[3,12],d:[17,12],p:[10,7],r0:[10,1],r1:[10,14.5],r2:[5,10],r3:[15,9],r4:[10,4.6]},b:"d",
 ver:[
 {x:"O fixo também faz gol! Sua chance clara vem de trás, quando ninguém está olhando.",foco:"f"},
 {x:"O pivô sai para o lado e leva o marcador. O meio abriu.",m:{p:[5.5,5.5],r4:[6.8,4],r1:[13.4,12.6],d:[17.5,8],r3:[15.8,5]},b:"d",z:[10,9,2.4]},
 {x:"O ala esquerda volta para cobrir o seu lugar. Agora sim, chegue correndo.",m:{f:[9.5,9.5],e:[8,17],r2:[6,13]},foco:"f"},
 {x:"O ala rola a bola para trás, no seu pé.",b:"f"},
 {x:"Chute rasteiro, de primeira. Gol de fixo! Depois, volte logo para o seu lugar.",m:{r0:[11,1]},b:[9,-.7]}],
 q:{x:"O ala chegou ao fundo com a bola. Qual é a sua melhor chance?",ini:{f:[10,16],e:[4,13],d:[17.5,6],p:[5.6,5],r0:[11,1],r1:[13.6,11],r2:[6,10.4],r3:[15.6,3.4],r4:[7.4,3]},b:"d",foco:"f",o:[
  {t:"Entrada da área, de frente para o gol",a:[10.5,8.4],ok:1,w:"Você chegou de frente, com a bola rolando para você. É o melhor chute do fixo.",go:[{m:{f:[10.5,8.4],e:[8,15.5]}},{b:"f"},{b:[8.9,-.7]}]},
  {t:"Meio da quadra",a:[10,18.8],w:"Lugar seguro, mas longe demais. O ala ficou sem passe e perdeu a bola.",go:[{m:{f:[10,18.6]}},{b:"r3"}]},
  {t:"Bem perto do gol, junto do pivô",a:[10,4],w:"Ali já tinha muita gente, e ninguém ficou atrás para proteger.",go:[{m:{f:[10,4.4],r4:[9.4,2.6]}},{b:"r4"}]}]},
 r:{x:"Antes de ir para o ataque, o que você confere?",o:[{t:"Se a torcida está olhando"},{t:"Se eu estou cansado"},{t:"Se alguém ficou cobrindo atrás",ok:1}],w:"O fixo só vai quando tem cobertura. Assim o time ataca sem se expor."},
 tr:{a:{parede:[2,1.4,10,.7],cone:[[4.6,3],[9.4,3]],ini:{f:[7,12.4]},b:[7,7.4],k:[{m:{f:[6.6,8.6]},b:"f"},{b:[6.2,2.6]},{m:{f:[7,12.4]},b:[7,7.4]}]},t:"Chega e chuta",m:"Uma bola, uma parede e dois chinelos",p:["Faça um gol na parede com os chinelos.","Deixe a bola parada a uns 5 passos da parede.","Venha correndo de trás e chute rasteiro.","Faça 10 com cada pé."]}},

{t:"Visão de jogo",s:"Virar o jogo para o lado vazio",v:"def",eu:"f",ini:{g:[10,38.5],f:[10,30],e:[3,25],d:[17,25],p:[12.5,20.5],r1:[10,25.5],r2:[5,22],r3:[15,23],r4:[12.5,18.4]},b:"g",
 ver:[
 {x:"Você vê o jogo de trás. Antes de receber, vire a cabeça: esquerda, meio e direita.",foco:"f"},
 {x:"Receba de lado, com o corpo aberto. Assim você enxerga a quadra toda.",b:"f"},
 {x:"Eles foram todos para a direita. Quando um lado enche, o outro esvazia.",m:{r1:[12,27.4],r3:[15.8,26],r2:[8,22.6]},foco:"e"},
 {x:"Vire o jogo: passe firme para a esquerda.",b:"e"},
 {x:"Cuidado com o passe pelo meio. Se alguém corta aqui, o nosso gol fica aberto.",z:[10,25.4,2.6]}],
 q:{x:"Você recebeu do goleiro. Para quem vai o passe? Toque no jogador.",ini:{g:[10,38.5],f:[10,31],e:[3,28],d:[17,26.5],p:[10,20.4],r1:[9.4,27],r2:[5.6,25],r3:[11.6,23.6],r4:[10,18.4]},b:"f",o:[
  {t:"O pivô, pelo meio",a:"p",w:"O passe pelo meio foi cortado bem na frente do nosso gol.",go:[{b:"r1"},{m:{r1:[7.8,33]},b:"r1"},{b:[9,40.7]}]},
  {t:"O ala direita",a:"d",ok:1,w:"Era o lado vazio. Você olhou antes e virou o jogo.",go:[{b:"d"},{m:{d:[17,19.5]},b:"d"}]},
  {t:"O ala esquerda",a:"e",w:"Tinha um marcador esperando esse passe.",go:[{b:"r2",m:{r2:[4.6,27.6]}},{m:{r2:[8,33]},b:"r2"},{b:[9,40.7]}]}]},
 r:{x:"Qual é a melhor hora para olhar em volta?",o:[{t:"Antes de a bola chegar",ok:1},{t:"Depois de perder a bola"},{t:"Só quando o professor mandar"}],w:"Quem olha antes já recebe sabendo o que fazer."},
 tr:{a:{cone:[[2.5,3.2],[11.5,3.2]],ini:{f:[7,10.5],d:[7,4]},b:"d",k:[{b:"f"},{b:[2.5,4]},{b:"d"},{b:"f"},{b:[11.5,4]},{b:"d"}]},t:"Vira o jogo",m:"Uma bola, dois chinelos e um parceiro",p:["Coloque um chinelo longe de cada lado.","O parceiro passa e, com a bola no caminho, aponta um lado.","Domine com o corpo aberto e passe firme no chinelo.","Faça 14 passes, 7 de cada lado."]}},

{t:"O que o time ganha com você",s:"Segurar o contra-ataque",v:"full",eu:"f",ini:{g:[10,38.5],f:[10,24],e:[4,12],d:[16.5,12],p:[10,7.6],r0:[10,1.5],r1:[8,18],r2:[5.5,9],r3:[14.5,9.5],r4:[10,5]},b:"d",
 ver:[
 {x:"Com um bom fixo, os alas e o pivô atacam sem medo: eles sabem que tem gente atrás.",foco:"f"},
 {x:"Enquanto eles atacam, você fica de olho em quem pode fugir.",foco:"r1"},
 {x:"O adversário roubou a bola! O contra-ataque vem na sua direção.",b:"r3"},
 {x:"Não corra para cima dele. Recue devagar, pelo meio, para ele demorar.",m:{r3:[13,20],r1:[7,22],f:[10.4,28.6],e:[5,18.6],d:[16.6,18],p:[10,14]},b:"r3",foco:"f"},
 {x:"Você ganhou tempo e os colegas voltaram. O contra-ataque acabou.",m:{r3:[13,23],f:[10.4,30.6],e:[7,26],d:[14.4,26.4],p:[10,20]},b:"r3"}],
 q:{x:"Dois adversários vêm contra você. O que você faz?",ini:{g:[10,38.5],f:[10,27],e:[5,13],d:[16,14],p:[10,8],r0:[10,1.5],r1:[6.5,20],r3:[13.5,20]},b:"r3",foco:"f",o:[
  {t:"Corro para cima de quem tem a bola",a:[13.4,24],w:"Ele passou para o outro, que ficou sozinho com o goleiro.",go:[{m:{f:[13.4,23]}},{b:"r1"},{m:{r1:[8,33]},b:"r1"},{b:[9,40.7]}]},
  {t:"Vou para a lateral",a:[17.5,28],w:"O meio ficou aberto, e o meio é o caminho mais curto para o gol.",go:[{m:{f:[17,28]}},{m:{r3:[11.5,33]},b:"r3"},{b:[11,40.7]}]},
  {t:"Recuo pelo meio, fechando o passe",a:[10,32],ok:1,w:"Ele precisou esperar, e o seu colega voltou a tempo de roubar.",go:[{m:{f:[10.2,31],r3:[13.2,26],r1:[6.5,25],e:[5,21],d:[15.6,22]},b:"r3"},{m:{d:[14,28.4]},b:"d"}]}]},
 r:{x:"No contra-ataque, qual lugar você protege primeiro?",o:[{t:"O canto da quadra"},{t:"O meio, no caminho do gol",ok:1},{t:"O gol deles"}],w:"Pelo meio o chute é mais fácil. Feche ali e ganhe tempo."},
 tr:{a:{ini:{f:[7,5.4],d:[7,2.6]},b:"d",k:[{m:{d:[5.6,5],f:[6.2,7.8]},b:"d"},{m:{d:[8.4,7.6],f:[7.8,10.4]},b:"d"},{m:{d:[7,2.6],f:[7,5.4]},b:"d"}]},t:"Recuar de frente",m:"Uma bola e um parceiro",p:["O parceiro vem devagar com a bola na sua direção.","Recue de frente para ele, a dois passos de distância.","Fique sempre no meio, sem dar o bote.","Faça 10 idas e troquem."]}}
];

const ALA=[
{t:"O que faz o ala direita",s:"O seu trabalho na quadra",v:"full",eu:"d",ini:{g:[10,38.5],f:[10,27],e:[3.5,20],d:[16,20],p:[10,9],r0:[10,1.5],r1:[10,22],r2:[6,17],r3:[15,16],r4:[10,6.5]},b:"f",
 ver:[
 {x:"Você é o ala direita. A sua casa é o corredor perto da lateral direita, da defesa até o ataque.",foco:"d"},
 {x:"Abra bem, quase na linha. Assim você enxerga a quadra inteira.",m:{d:[18,19]},z:[18,19,1.8]},
 {x:"Recebeu? Olhe para a frente.",b:"d"},
 {x:"Tem espaço: leve a bola. Dali você pode ir até o fundo ou trazer para o meio.",m:{d:[18,10],r3:[15.6,8.6]},b:"d"},
 {x:"Perdeu a bola? Volte correndo pelo seu lado. O ala ataca e defende.",m:{d:[17,24],r3:[16,12]},b:"r3",foco:"d"}],
 q:{x:"O fixo está com a bola e você quer receber. Onde fica o ala direita?",ini:{g:[10,38.5],f:[10,27],e:[3.5,20],d:[13,19.4],p:[10,9],r0:[10,1.5],r1:[10,23],r2:[6,17],r3:[13.8,16.4],r4:[10,6.5]},b:"f",foco:"d",o:[
  {t:"Aberto, perto da lateral direita",a:[18,19.6],ok:1,w:"Você deu uma opção de passe fácil e ainda afastou o marcador do meio.",go:[{m:{d:[18,19.6],r3:[15.4,15.6]}},{b:"d"}]},
  {t:"No meio, junto do fixo",a:[12.8,25],w:"Você trouxe o marcador para perto da bola, e o corredor ficou vazio.",go:[{m:{d:[13,24.6],r3:[12.4,21.8]}},{b:"r3"}]},
  {t:"No lado esquerdo",a:[6,23],w:"Dois alas do mesmo lado! O lado direito ficou sem ninguém.",go:[{m:{d:[6.4,22.6],r2:[6.4,19.6]}},{b:"r2"}]}]},
 r:{x:"Qual é o lugar do ala?",o:[{t:"Só o ataque"},{t:"Só o meio da quadra"},{t:"O corredor do lado dele, na defesa e no ataque",ok:1}],w:"O ala faz a quadra inteira pelo lado. Por isso é uma das posições que mais corre."},
 tr:{a:{cone:[[11.4,11.6],[11.4,2.6]],ini:{f:[10,11]},b:"f",k:[{m:{f:[10,3.4]},b:"f"},{m:{f:[10,11]},b:"f"}]},t:"Vai e volta no corredor",m:"Uma bola e dois chinelos",p:["Coloque os chinelos a 10 passos um do outro, em linha reta.","Leve a bola perto do pé até o outro chinelo.","Pise na bola, vire e volte mais rápido.","Faça 8 idas e voltas, descansando no meio."]}},

{t:"Sua responsabilidade",s:"Voltar e fechar o seu lado",v:"def",eu:"d",ini:{g:[10,38.8],f:[10,33],e:[5,29],d:[16,20.5],p:[10,26],r1:[8,21.5],r2:[17.5,24],r3:[3,25],r4:[9.6,30.4]},b:"r1",
 ver:[
 {x:"Perdemos a bola! O ala deles já corre pelo seu lado. Ele é a sua responsabilidade.",foco:"r2"},
 {x:"Volte correndo por dentro, para ficar entre ele e o nosso gol.",m:{d:[15,28.6],r2:[17.5,26.4]},foco:"d"},
 {x:"A bola chegou nele. Feche o caminho do meio e deixe só a lateral.",m:{d:[15.6,29]},b:"r2",z:[13,31,2]},
 {x:"Perto da linha ele tem pouco espaço. A linha ajuda você a marcar.",m:{r2:[18.4,29],d:[17,31.2]},b:"r2"},
 {x:"Ele se apertou. Agora sim, roube a bola!",b:"d"}],
 q:{x:"O ala deles vem com a bola pelo seu lado. Onde você fica?",ini:{g:[10.6,38.8],f:[8.6,33],e:[5,30],d:[13.4,26],r1:[9,23],r2:[17,25],r4:[8.4,30.4]},b:"r2",foco:"d",o:[
  {t:"Do lado de fora, perto da linha",a:[18.6,29],w:"Você abriu o meio. Ele cortou para dentro e chutou.",go:[{m:{d:[18.4,28.6]}},{m:{r2:[13.4,31]},b:"r2"},{b:[11,40.7]}]},
  {t:"Por dentro, fechando o meio",a:[15.4,28.6],ok:1,w:"Só sobrou a lateral para ele. Apertado na linha, ele perdeu a bola.",go:[{m:{d:[15.4,28.2]}},{m:{r2:[18.4,29],d:[17,31]},b:"r2"},{b:"d"}]},
  {t:"Atrás dele, só acompanhando",a:[15.6,22.6],w:"Atrás você não atrapalha. Passe na frente dele para fechar o gol.",go:[{m:{d:[15.6,23]}},{m:{r2:[14.6,32],d:[15.6,28.4]},b:"r2"},{b:[11,40.7]}]}]},
 r:{x:"Seu time perdeu a bola. Qual é a primeira coisa a fazer?",o:[{t:"Voltar para defender o meu lado",ok:1},{t:"Esperar no ataque"},{t:"Reclamar do passe"}],w:"Quem volta nos primeiros segundos evita o contra-ataque."},
 tr:{a:{cone:[[11.4,3],[11.4,11.4]],ini:{f:[9.6,3.4],e:[3.4,3.4]},b:"e",k:[{m:{e:[4.4,9.4],f:[6,11.6]},b:"e"},{m:{f:[9.6,3.4],e:[3.4,3.4]},b:"e"}]},t:"Volta mais rápido que a bola",m:"Uma bola, dois chinelos e um parceiro",p:["Os dois saem juntos, a uns 5 passos um do outro.","O parceiro leva a bola até o fim. Você corre para chegar na frente dele.","Freie, dobre os joelhos e feche o caminho.","Faça 8 corridas, descansando depois de cada uma."]}},

{t:"Suas chances claras",s:"A segunda trave e o corte para o meio",v:"atk",eu:"d",ini:{f:[10,18],e:[3,11],d:[17,12],p:[10,9.6],r0:[10,1],r1:[10,15],r2:[5,8.5],r3:[15.4,9.5],r4:[9.6,6.6]},b:"e",
 ver:[
 {x:"O ala tem duas chances muito claras. A primeira é na segunda trave: a trave mais longe da bola.",z:[13,2.8,1.8]},
 {x:"A bola está na esquerda. O goleiro vai para aquele lado e o seu marcador olha para ela.",m:{e:[3,6],r2:[5,7.4],r0:[8.8,1],r3:[14,8.4]},b:"e"},
 {x:"Corra por trás do marcador até a segunda trave.",m:{d:[13,2.8]},foco:"d"},
 {x:"A bola cruza rasteira na sua frente.",b:"d"},
 {x:"É só empurrar. Gol!",b:[11,-.7]},
 {x:"A segunda chance: com a bola na direita, corte para o meio.",m:{d:[16.8,9],e:[3,12],r3:[16,6.4],r2:[5,9],r0:[10.4,1],r4:[9.6,5],p:[6.4,7]},b:"d"},
 {x:"Você saiu da marcação e o gol apareceu. Agora chute rasteiro, no canto.",m:{d:[13,8.6]},b:"d",z:[11,.2,1]}],
 q:{x:"A bola está na esquerda, perto do gol deles. Para onde corre o ala direita?",ini:{f:[10,17],e:[3,6],d:[16.5,11],p:[8,10],r0:[8.8,1],r1:[9,13.4],r2:[5,7.6],r3:[14.4,8.6],r4:[8.8,6.4]},b:"e",foco:"d",o:[
  {t:"Fico esperando na lateral",a:[18,13],w:"A bola passou na frente do gol e não tinha ninguém para empurrar.",go:[{m:{r3:[13.6,2.4]},b:[14,2.6]},{b:"r3"}]},
  {t:"Para perto da bola",a:[5.6,11],w:"Você levou mais um marcador para lá, e a segunda trave ficou vazia.",go:[{m:{d:[6,10.4],r3:[7.4,8.4]}},{b:"r2"}]},
  {t:"Para a segunda trave",a:[13,2.8],ok:1,w:"Todos olhavam para a bola e você apareceu sozinho do outro lado.",go:[{m:{d:[13,2.8]}},{b:"d"},{b:[11,-.7]}]}]},
 r:{x:"O que é a segunda trave?",o:[{t:"A trave de cima"},{t:"A trave mais longe da bola",ok:1},{t:"O gol reserva"}],w:"O goleiro cobre primeiro a trave perto da bola. A outra fica mais aberta."},
 tr:{a:{cone:[[4.6,1.8],[9.4,1.8]],ini:{f:[11.6,10],e:[2.4,5.4]},b:"e",k:[{m:{f:[9.4,4]}},{b:"f"},{b:[8,1]},{m:{f:[11.6,10]},b:"e"}]},t:"Chegar na segunda trave",m:"Uma bola, dois chinelos e um parceiro",p:["Faça um gol com os chinelos.","O parceiro fica do outro lado, com a bola.","Espere ele olhar, corra até a trave e empurre de primeira.","Faça 12 vezes. Depois troquem."]}},

{t:"Visão de jogo",s:"Marcador perto ou longe?",v:"atk",eu:"d",ini:{f:[10,17],e:[3,12],d:[17.5,12],p:[11,8.6],r0:[10,1],r1:[9.6,13.6],r2:[5,9.5],r3:[15.6,6.6],r4:[10.6,6]},b:"f",
 ver:[
 {x:"Antes de receber, olhe duas coisas: onde está o seu marcador e onde está o pivô.",foco:"r3"},
 {x:"Marcador longe: receba e leve a bola para a frente.",b:"d"},
 {x:"Ele chegou perto? Então sobrou espaço nas costas dele.",m:{r3:[17.3,8.8]},b:"d",z:[17.3,5,1.9]},
 {x:"Passe para o pivô e corra para esse espaço.",m:{p:[12,10],r4:[11,7.4]},b:"p"},
 {x:"Recebeu de volta na frente, livre. Você leu o lance antes de todo mundo!",m:{d:[17.2,5]},b:"d"}],
 q:{x:"O marcador chegou perto e o espaço está atrás dele. O que você faz?",ini:{f:[10,17],e:[3,12],d:[17.5,12],p:[12,9.6],r0:[10,1],r1:[9.6,13.6],r2:[5,9.5],r3:[17.3,8.6],r4:[11,7]},b:"d",foco:"d",o:[
  {t:"Tento passar por cima dele, de cabeça baixa",w:"Ele esperava por isso e roubou a bola.",go:[{b:"r3",m:{r3:[17.3,9.4]}}]},
  {t:"Passo para o pivô e corro nas costas dele",ok:1,w:"Ele olhou para a bola e você já estava na frente.",go:[{b:"p"},{m:{d:[17.2,5]}},{b:"d"}]},
  {t:"Volto com a bola para a defesa",w:"Às vezes é preciso, mas aqui você tinha uma chance de atacar.",go:[{m:{d:[17,18.6],r3:[16.8,15]},b:"d"}]}]},
 r:{x:"O marcador está longe de você. Qual é a melhor escolha?",o:[{t:"Levar a bola para a frente",ok:1},{t:"Ficar parado esperando ele"},{t:"Jogar a bola para fora"}],w:"Marcador longe, espaço na frente: avance. Marcador perto, espaço atrás dele: passe e corra."},
 tr:{a:{ini:{f:[9,11],d:[9,4.6]},b:"f",k:[{m:{d:[9,8]},b:"f"},{m:{f:[5,10]},b:"f"},{m:{f:[5,3.6]},b:"f"},{m:{f:[9,11],d:[9,4.6]},b:"f"}]},t:"Perto ou longe",m:"Uma bola e um parceiro",p:["O parceiro fica na sua frente, a uns 6 passos.","Se ele ficar longe, avance com a bola.","Se ele chegar perto, puxe para o lado e passe por ele.","Faça 12 vezes, olhando para ele e não para a bola."]}},

{t:"O que o time ganha com você",s:"Um ala aberto deixa a quadra maior",v:"atk",eu:"d",ini:{f:[10,17.5],e:[3,13],d:[14.4,13],p:[10,8.4],r0:[10,1],r1:[9,14],r2:[5,11],r3:[13.2,10.4],r4:[10,5.8]},b:"f",
 ver:[
 {x:"Você está perto do meio e o seu marcador também. Ficou tudo apertado.",foco:"d"},
 {x:"Agora você abre e ele vem junto. Olha o espaço que apareceu!",m:{d:[18.2,11],r3:[16.4,8.6]},z:[13.4,10,2.2]},
 {x:"O pivô aparece nesse espaço e recebe.",m:{p:[13.4,10],r4:[12.4,6.6]},b:"p"},
 {x:"O seu marcador fica na dúvida e vai no pivô.",m:{r3:[14.8,6.8]},foco:"r3"},
 {x:"A bola vem para você, livre. Esse é o benefício: você ajuda com a bola e também sem ela.",m:{d:[18,8.4]},b:"d"}],
 q:{x:"O pivô recebeu no meio. Como você ajuda o time agora?",ini:{f:[10,17],e:[3,13],d:[18,11],p:[13,9.5],r0:[10,1],r1:[9.6,13],r2:[5,10.6],r3:[15.8,7.4],r4:[12,6.2]},b:"p",foco:"d",o:[
  {t:"Chego bem perto do pivô",a:[15,12],w:"Você trouxe o seu marcador para cima dele e o espaço acabou.",go:[{m:{d:[15,11.6],r3:[14.6,8.4]}},{b:"r3"}]},
  {t:"Volto para a defesa",a:[17,19],w:"O pivô ficou sem opção de passe e foi cercado.",go:[{m:{d:[17,18.6],r3:[14.6,8.4]}},{b:"r3"}]},
  {t:"Continuo aberto, pronto para receber",a:[18,8.4],ok:1,w:"Seu marcador foi no pivô e a bola chegou livre para você.",go:[{m:{r3:[14.4,6.4],d:[18,8.4]}},{b:"d"},{m:{d:[15.4,4.4]},b:"d"},{b:[11,-.7]}]}]},
 r:{x:"Você ficou aberto e a bola não veio. Você ajudou o time?",o:[{t:"Não, só ajuda quem toca na bola"},{t:"Sim, levei um marcador para longe do meio",ok:1},{t:"Só se eu gritar"}],w:"Abrir espaço para o colega também é jogar bem."},
 tr:{a:{ini:{f:[11.4,10],e:[3,10]},b:"e",k:[{b:"f"},{m:{f:[11.4,4]},b:"f"},{m:{f:[11.4,10]},b:"f"},{b:"e"}]},t:"Aberto e de lado",m:"Uma bola e um parceiro",p:["Fique longe do parceiro, a uns 8 passos.","Receba com o corpo de lado, já olhando para a frente.","Domine com a sola e avance 4 passos.","Volte e devolva. Faça 12 vezes."]}}
];

const PIVO=[
{t:"O que faz o pivô",s:"O seu trabalho na quadra",v:"atk",eu:"p",ini:{f:[10,18],e:[3,13],d:[17,13],p:[10,8],r0:[10,1],r1:[9,15],r2:[5,10.6],r3:[15.8,8],r4:[10,5.6]},b:"d",
 ver:[
 {x:"Você é o pivô: joga perto do gol adversário. É o alvo do time lá na frente.",foco:"p"},
 {x:"Apareça para receber. Venha um pouco na direção da bola.",m:{p:[12,9],r4:[11.2,6.6]},foco:"p"},
 {x:"Receba de costas para o gol, com o marcador atrás de você. Pise na bola e proteja com o corpo.",b:"p"},
 {x:"O time chega. Devolva para quem vem de frente.",m:{f:[10,13],r1:[7.6,13.4]},b:"f"},
 {x:"Chute! Quem preparou esse gol foi você.",m:{r0:[10.8,1]},b:[8.9,-.7]}],
 q:{x:"O fixo está com a bola. Onde o pivô aparece?",ini:{f:[10,18],e:[3,13],d:[17,13],p:[10,4],r0:[10,1],r1:[8.6,15],r2:[5,10.6],r3:[15.8,9],r4:[10,6.2]},b:"f",foco:"p",o:[
  {t:"Atrás do marcador, perto do goleiro",a:[8,3.2],w:"A bola não chega: o marcador está no caminho.",go:[{b:"r4"}]},
  {t:"Em um espaço onde o passe chega",a:[13,9.6],ok:1,w:"O colega enxergou você e o time ganhou um ponto de apoio na frente.",go:[{m:{p:[13,9.6],r4:[12.2,7.2]}},{b:"p"}]},
  {t:"Lá atrás, junto do fixo",a:[12.8,19.4],w:"Ficaram dois no mesmo lugar e ninguém na frente.",go:[{m:{p:[12.6,19],r4:[11.4,12]}}]}]},
 r:{x:"O marcador está nas suas costas. Como você protege a bola?",o:[{t:"Com a mão"},{t:"Deixando a bola do lado dele"},{t:"Com o corpo entre ele e a bola",ok:1}],w:"O corpo vira uma parede. A bola fica no pé mais longe do marcador."},
 tr:{a:{ini:{f:[7,7],d:[7,9.6]},b:"f",k:[{m:{f:[9.4,7],d:[9.2,9.6]},b:"f"},{m:{f:[7,7],d:[7,9.6]},b:"f"},{m:{f:[4.6,7],d:[4.8,9.6]},b:"f"},{m:{f:[7,7],d:[7,9.6]},b:"f"}]},t:"Escudo",m:"Uma bola e um parceiro",p:["Pise na bola, de costas para o parceiro.","Ele tenta tocar na bola, sem empurrar.","Puxe com a sola para longe dele, com os joelhos dobrados.","Faça 8 rodadas de 15 segundos e troquem."]}},

{t:"Sua responsabilidade",s:"Segurar a bola e marcar primeiro",v:"full",eu:"p",ini:{g:[10,38.5],f:[10,22],e:[4,19],d:[16,19],p:[10,11],r0:[10,1.5],r1:[9,15],r2:[4.5,12],r3:[15.5,12],r4:[10,8]},b:"p",
 ver:[
 {x:"Sua primeira responsabilidade: não perder a bola à toa. Segure até o time chegar.",foco:"p"},
 {x:"Apertaram? Solte simples, para quem está de frente.",m:{f:[13,20.5],r4:[10,8.4]},b:"f"},
 {x:"O adversário roubou. Agora você é o primeiro a defender!",m:{r1:[12.4,17.4]},b:"r1",foco:"p"},
 {x:"Corra para ficar na frente da bola e feche o passe do meio. Não precisa roubar.",m:{p:[12.2,20.4],f:[11,27.5],e:[6,24],d:[16,24]},foco:"p"},
 {x:"Enquanto você atrasa a jogada, os colegas se arrumam atrás.",m:{r1:[13.6,17.6],p:[13.2,20.8],f:[10,30],e:[6,27],d:[15,27]},b:"r1"}],
 q:{x:"O time perdeu a bola perto de você. O que o pivô faz?",ini:{g:[10,38.5],f:[10,27],e:[5,20],d:[15,20],p:[9,11],r0:[10,1.5],r1:[11.4,9],r2:[4.5,13],r3:[16,13]},b:"r1",foco:"p",o:[
  {t:"Fico na frente da bola e atraso a saída",ok:1,w:"Ele não conseguiu sair rápido e o seu time teve tempo de voltar.",go:[{m:{p:[11.4,12.2]}},{m:{r1:[13,8.4],p:[12.8,11.8],e:[6,25],d:[14,25]},b:"r1"}]},
  {t:"Paro e reclamo",w:"Enquanto você parou, ele saiu com a bola livre.",go:[{m:{r1:[11,20],r3:[15.6,23]},b:"r1"},{b:"r3"}]},
  {t:"Espero na frente a bola voltar",w:"Sem você, eles atacam com um a mais.",go:[{m:{r1:[11,20],r2:[5,23]},b:"r1"},{b:"r2"}]}]},
 r:{x:"Você está de costas e dois marcadores apertaram. O que faz?",o:[{t:"Tento driblar os dois"},{t:"Solto simples para um colega",ok:1},{t:"Chuto de costas"}],w:"Se dois estão em você, alguém está livre. O passe simples resolve."},
 tr:{a:{ini:{f:[7,5],d:[7,11.4]},b:"d",k:[{b:"f"},{m:{f:[8.4,5]},b:"f"},{m:{f:[7,5]},b:"f"},{b:"d"}]},t:"Segura três segundos",m:"Uma bola e um parceiro",p:["O parceiro passa a bola no seu pé, com força média.","Domine com a sola e proteja contando até 3.","Devolva no pé dele, de primeira ou com um toque.","Faça 3 séries de 10."]}},

{t:"Suas chances claras",s:"O giro, a segunda trave e a sobra",v:"atk",eu:"p",ini:{f:[10,17],e:[3,10],d:[17,10],p:[10,7.4],r0:[10,1],r1:[10,13.6],r2:[5,5.8],r3:[15.4,7.4],r4:[11.4,5]},b:"e",
 ver:[
 {x:"O pivô tem três chances muito claras. A primeira é o giro.",foco:"p"},
 {x:"Recebeu? Sinta de que lado está o marcador. Aqui, ele está na direita.",b:"p",foco:"r4"},
 {x:"Puxe com a sola e gire para o outro lado.",m:{p:[8,5.4]},b:"p"},
 {x:"Chute rápido, antes que ele se vire. Gol!",m:{r0:[10.4,1]},b:[9.2,-.7]},
 {x:"A segunda chance: a bola vai para o lado e você corre para a segunda trave, a mais longe dela.",m:{e:[3,5],p:[12.6,2.8],r4:[10.6,5.4],r2:[5,7],r0:[8.8,1]},b:"e",z:[12.6,2.8,1.8]},
 {x:"A bola cruza rasteira na frente do gol e chega em você.",b:"p"},
 {x:"É só empurrar! E a terceira chance é a sobra: se o goleiro rebater, esteja sempre por perto.",b:[11,-.7]}],
 q:{x:"Você recebeu e o marcador está do lado direito. Para onde você gira?",ini:{f:[10,17],e:[3,10],d:[17,10],p:[10,7.4],r0:[10,1],r1:[10,13],r2:[4.6,7],r3:[15.4,7.4],r4:[11.6,5.2]},b:"p",foco:"p",o:[
  {t:"Para a direita, em cima dele",a:[13.4,5],w:"Você girou para o lado dele e perdeu a bola.",go:[{m:{p:[10.6,7]},b:"p"},{b:"r4"}]},
  {t:"Não giro, fico parado",a:[10,10],w:"Ficou parado tempo demais e chegou mais um para roubar.",go:[{m:{r1:[11.4,8.6]}},{b:"r1"}]},
  {t:"Para a esquerda, longe dele",a:[7.6,5],ok:1,w:"Você saiu para o lado livre e ficou de frente para o gol.",go:[{m:{p:[7.8,5.2]},b:"p"},{b:[9.2,-.7],m:{r0:[10.4,1]}}]}]},
 r:{x:"Um colega vai chutar. Onde o pivô deve estar?",o:[{t:"Perto do gol, pronto para a sobra",ok:1},{t:"No meio da quadra"},{t:"Olhando para a torcida"}],w:"O goleiro pode rebater. Quem está atento chega primeiro."},
 tr:{a:{parede:[2,1.4,10,.7],cone:[[8.4,7.6]],ini:{f:[7,9.6]},b:"f",k:[{m:{f:[4.8,7.8]},b:"f"},{b:[5.2,2.6]},{b:"f"},{m:{f:[7,9.6]},b:"f"}]},t:"Gira e chuta",m:"Uma bola, uma parede e um chinelo",p:["O chinelo é o marcador. Comece de costas para a parede, com a sola na bola.","Puxe para o lado contrário do chinelo e gire.","Chute rasteiro na parede.","Faça 10 girando para cada lado."]}},

{t:"Visão de jogo",s:"Contar os marcadores antes de receber",v:"atk",eu:"p",ini:{f:[10,18],e:[3,12],d:[17,12],p:[10,8.4],r0:[10,1],r1:[9,15],r2:[5,9],r3:[15.6,7.4],r4:[11,5.8]},b:"d",
 ver:[
 {x:"De costas, você não vê o gol. Por isso, olhe por cima do ombro antes de a bola chegar.",foco:"p"},
 {x:"Conte quantos marcadores estão perto. Só um? Dá para girar.",z:[10.4,7,2.6]},
 {x:"Vieram dois? Então alguém do seu time ficou livre.",m:{r2:[8.4,5.8]},b:"p"},
 {x:"O ala esquerda está sozinho. Solte para ele.",m:{e:[3,10.4]},b:"e"},
 {x:"Passou? Corra para a segunda trave: a bola pode voltar.",m:{p:[12.6,3],e:[3.4,7],r2:[6.4,5]},b:"e",foco:"p"}],
 q:{x:"Dois marcadores fecharam em você. Para quem é o passe? Toque no jogador.",ini:{f:[10,17.4],e:[3,11],d:[17,10],p:[10,8],r0:[10,1],r1:[10.4,13],r2:[8,6],r3:[14.8,9],r4:[11.4,5.6]},b:"p",o:[
  {t:"O ala esquerda",a:"e",ok:1,w:"Quem marcava o ala foi em você. Você viu e ele ficou livre.",go:[{b:"e"},{m:{e:[5,5]},b:"e"},{b:[9,-.7]}]},
  {t:"O ala direita",a:"d",w:"O marcador dele estava no caminho do passe.",go:[{b:"r3"}]},
  {t:"O fixo",a:"f",w:"Tinha um adversário bem na frente dele.",go:[{b:"r1"}]}]},
 r:{x:"Você olhou e só tem um marcador perto, de um lado. O que dá para fazer?",o:[{t:"Nada, melhor perder a bola"},{t:"Sempre voltar para o goleiro"},{t:"Girar para o outro lado",ok:1}],w:"Um marcador: gire para o lado livre. Dois marcadores: solte para quem ficou livre."},
 tr:{a:{ini:{f:[7,7],d:[7,11.6],e:[7,3]},b:"d",k:[{b:"f"},{m:{f:[9.6,5.6]},b:"f"},{m:{f:[7,7]},b:"f"},{b:"d"},{b:"f"},{m:{f:[4.4,5.6]},b:"f"},{m:{f:[7,7]},b:"f"},{b:"d"}]},t:"Por cima do ombro",m:"Uma bola e dois ajudantes",p:["Um ajudante passa a bola. O outro fica atrás de você e levanta um braço.","Antes de a bola chegar, olhe para trás e fale qual braço é.","Domine e gire para o lado contrário.","Faça 12 vezes e troquem os lugares."]}},

{t:"O que o time ganha com você",s:"Correr para abrir espaço",v:"atk",eu:"p",ini:{f:[10,17],e:[3,12],d:[17,11],p:[10,9],r0:[10,1],r1:[8.6,14],r2:[4.6,9.6],r3:[15,8.6],r4:[10,6.4]},b:"f",
 ver:[
 {x:"Um pivô na frente prende os marcadores perto do gol deles. O seu time ganha espaço para jogar.",foco:"p"},
 {x:"Você corre para a esquerda e leva o marcador junto.",m:{p:[5.6,5.6],r4:[7,4.2]},foco:"p"},
 {x:"O meio ficou vazio. O ala direita entra por lá.",m:{d:[11.6,8.6],r3:[14.4,7.4]},z:[11.6,8.6,2]},
 {x:"Ele recebe de frente para o gol por causa da sua corrida.",b:"d"},
 {x:"Gol do ala, com ajuda do pivô. Ajudar o colega também é jogar bem.",m:{r0:[9.4,1]},b:[11,-.7]}],
 q:{x:"Você quer abrir o meio para o ala direita. O que você faz?",ini:{f:[10,17],e:[3,12],d:[16.5,11],p:[10,7.8],r0:[10,1],r1:[8.4,14],r2:[4.6,9.6],r3:[14.8,8.4],r4:[10,5.2]},b:"f",foco:"p",o:[
  {t:"Fico no meio e peço a bola",a:[10,10],w:"Você e o seu marcador ocuparam o espaço do ala.",go:[{m:{p:[10,9.8],r4:[11.4,8.8],d:[13.4,9.8]}},{b:"r4"}]},
  {t:"Corro para a esquerda e levo o marcador",a:[5.4,5.4],ok:1,w:"O marcador foi com você, e o ala entrou livre pelo meio.",go:[{m:{p:[5.4,5.4],r4:[6.8,4]}},{m:{d:[11.6,8.4],r3:[14.2,7.4]},b:"d"},{b:[11,-.7],m:{r0:[9.4,1]}}]},
  {t:"Volto para perto do fixo",a:[12.8,15.4],w:"Você trouxe o marcador para perto da bola e a frente ficou vazia.",go:[{m:{p:[12.6,15],r4:[11.6,12]}},{b:"r4"}]}]},
 r:{x:"Você correu, abriu espaço e não recebeu. Valeu a pena?",o:[{t:"Não, eu queria a bola"},{t:"Sim, um colega ficou livre",ok:1},{t:"Só se eu fizer gol"}],w:"O time todo joga melhor quando o pivô se mexe."},
 tr:{a:{cone:[[2.6,4.4],[11.4,4.4]],ini:{f:[7,7],d:[7,11.6]},b:"d",k:[{m:{f:[4,5.4]}},{m:{f:[7,7]}},{b:"f"},{b:"d"},{m:{f:[10,5.4]}},{m:{f:[7,7]}},{b:"f"},{b:"d"}]},t:"Sai e volta",m:"Uma bola, dois chinelos e um parceiro",p:["Coloque um chinelo de cada lado, na sua frente.","Corra até um deles, freie e volte para o meio.","Receba, proteja e devolva.","Faça 6 vezes para cada lado."]}}
];

// A ala esquerda é a mesma função do outro lado: espelha a quadra e troca direita por esquerda.
const espelha=(o,W=20)=>{
 if(typeof o==='string')return o==='e'?'d':o==='d'?'e':o.replace(/(direit|esquerd)([ao])/g,(_,l,f)=>(l==='direit'?'esquerd':'direit')+f);
 if(Array.isArray(o))return typeof o[0]==='number'?[Math.round((W-o[0])*100)/100,...o.slice(1)]:o.map(i=>espelha(i,W));
 if(!o||typeof o!=='object')return o;
 return Object.fromEntries(Object.entries(o).map(([k,v])=>[Array.isArray(v)&&typeof v[0]==='number'&&(k==='e'||k==='d')?espelha(k):k,espelha(v,k==='a'&&v&&!Array.isArray(v)&&typeof v==='object'?14:W)]));
};
AULAS.push(...GOLEIRO,...FIXO,...ALA,...espelha(ALA),...PIVO);

const PONTOS_ALA=[
 [[18,20],"Linha lateral","Fique perto dela quando o time tem a bola. Ela mostra que você está bem aberto."],
 [[18,5],"Fundo da quadra","Daqui você rola a bola para trás ou cruza rasteiro."],
 [[13,2.8],"Segunda trave","Quando a bola está do outro lado, é para cá que você corre."],
 [[15.4,29.5],"Seu lado na defesa","Perdeu a bola? Volte para cá e feche o caminho do meio."]];
const AMANDINHA={n:"Amandinha",s:"Agência Brasil, dezembro de 2025, e Wikipedia",q:"Ala do Brasil",f:"Eleita oito vezes a melhor jogadora do mundo. Campeã da Copa do Mundo de 2025, com gol na final.",o:"Escolha um lance dela e repare: para onde ela olha antes de receber a bola?",b:"Amandinha futsal melhores lances"};
// n nome, r resumo, eles = frase da lista, a = aulas da posição, mais = aulas gerais que combinam com ela.
const POSICOES={
 g:{n:"Goleiro",r:"Defende o gol e começa o ataque",de:"do goleiro",a:[12,13,14,15,16],mais:[1,11,9],
  pontos:[[[10,38.6],"Meio do gol","Seu ponto de partida, um passo à frente da linha. Volte para cá depois de cada lance."],
   [[12.6,38.9],"As traves","Olhe para elas quando o jogo parar. Assim você sabe onde está sem precisar virar na hora do chute."],
   [[10,34.4],"Linha da área","Até aqui você pode usar as mãos. Depois dela, só os pés."],
   [[10,30],"Marca de 10 metros","Daqui podem sair os tiros livres sem barreira, a partir da 6ª falta do time no mesmo tempo."]],
  idolos:[{n:"Willian",s:"CBF, 2023, e ABC do ABC, 2024",q:"Goleiro do Brasil",f:"Eleito o melhor goleiro do mundo de 2023. Foi o herói do título do Brasil na Copa do Mundo de 2024.",o:"Escolha uma defesa dele e repare: ele estava parado ou já no caminho da bola antes do chute?",b:"Willian goleiro futsal defesas"},
   {n:"Guitta",s:"CBF, consulta em dezembro de 2026",q:"Goleiro do Brasil",f:"Eleito o melhor goleiro do mundo de 2021. Campeão da Copa do Mundo de 2012.",o:"Escolha uma defesa dele e repare: o que ele faz com a bola logo depois de defender?",b:"Guitta goleiro futsal defesas"}]},
 f:{n:"Fixo",r:"Protege atrás e arruma o time",de:"do fixo",a:[17,18,19,20,21],mais:[1,4,6,9],
  pontos:[[[10,32],"Frente da nossa área","Seu lugar na defesa. Proteja o meio antes de tudo."],
   [[10,22],"Perto do meio da quadra","Quando o time ataca, fique por aqui: você é a volta segura e a proteção."],
   [[10,8.4],"Entrada da área deles","Seu lugar de chute, quando um colega cobre o seu posto."]],
  idolos:[{n:"Rodrigo Capita",s:"FIFA e ABC do ABC, 2026",q:"Fixo do Brasil",f:"Foi capitão da Seleção Brasileira e campeão da Copa do Mundo de 2012. Jogou no Magnus de 2014 até se aposentar, em 2026.",o:"Escolha um lance dele e repare: onde ele fica quando o time está atacando?",b:"Rodrigo Capita fixo futsal"}]},
 d:{n:"Ala direita",r:"Ataca e defende pelo lado direito",de:"do ala direita",a:[22,23,24,25,26],mais:[1,3,5,6],pontos:PONTOS_ALA,
  idolos:[{n:"Falcão",s:"Wikipedia, consulta em dezembro de 2026",q:"Ala do Brasil",f:"Duas vezes melhor jogador do mundo (2004 e 2008) e duas vezes campeão da Copa do Mundo (2008 e 2012).",o:"Escolha um drible dele e repare: onde está o marcador quando ele decide driblar?",b:"Falcão futsal melhores lances"},AMANDINHA]},
 e:{n:"Ala esquerda",r:"Ataca e defende pelo lado esquerdo",de:"do ala esquerda",a:[27,28,29,30,31],mais:[1,3,7,8],pontos:espelha(PONTOS_ALA),
  idolos:[{n:"Ricardinho",s:"Observador, 2018, e Record",q:"Ala de Portugal, canhoto",f:"Seis vezes melhor jogador do mundo. Campeão da Copa do Mundo de 2021 e melhor jogador daquele torneio.",o:"Escolha um lance dele e repare: ele usa a sola do pé quantas vezes?",b:"Ricardinho futsal melhores lances"},AMANDINHA]},
 p:{n:"Pivô",r:"Joga na frente e prepara o gol",de:"do pivô",a:[32,33,34,35,36],mais:[1,3,10],
  pontos:[[[10,9],"Entrada da área","Seu lugar para receber de costas e esperar o time."],
   [[10,6],"Marca do pênalti","Daqui o giro já vira chute."],
   [[12.8,2.7],"Segunda trave","A trave mais longe da bola. Corra para cá quando ela vier do outro lado."],
   [[10,19],"Meio da quadra","Perdeu a bola? Volte até aqui e atrase a saída deles."]],
  idolos:[{n:"Pito",s:"O Povo, setembro de 2024",q:"Pivô do Brasil",f:"Eleito o melhor jogador do mundo de 2023. Fez parte do time campeão da Copa do Mundo de 2024.",o:"Escolha um lance dele e repare: o que ele faz quando recebe de costas, gira ou devolve?",b:"Pito pivô futsal melhores lances"},
   {n:"Ferrão",s:"FC Barcelona e Flashscore, consulta em dezembro de 2026",q:"Pivô do Brasil",f:"Três vezes eleito o melhor jogador do mundo (2019, 2020 e 2021).",o:"Escolha um gol dele e repare: onde está o marcador quando a bola chega?",b:"Ferrão pivô futsal gols"}]}
};
