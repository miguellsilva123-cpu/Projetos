// Medidas em metros: x de 0 a 20 (largura), y de 0 a 40 (comprimento).
// O time laranja ataca o gol de cima (y=0) e defende o de baixo (y=40).
// g goleiro, f fixo, e ala esquerda, d ala direita, p pivô; r0 a r4 são os adversários.
// b = bola: letra de quem está com ela, ou [x,y]. z = área destacada [x,y,raio]. foco = jogador destacado.
const ATAQUE={f:[10,19],e:[3,13.5],d:[17,13.5],p:[10,7],r0:[10,1],r1:[10,15.5],r2:[4.6,10.5],r3:[15.4,10.5],r4:[10,4.7]};
const TODOS={g:[10,38.5],f:[10,31],e:[3.5,26],d:[16.5,26],p:[10,22.5],r0:[10,1.5],r1:[10,9],r2:[16.5,14],r3:[3.5,14],r4:[10,17.5]};
const AULAS=[
{t:"A quadra e as regras",s:"O que muda do campo para o futsal",v:"full",ini:TODOS,b:[10,20],
 ver:[
 {x:"Esta é a quadra vista de cima. A oficial tem 40 metros de comprimento e 20 de largura. O ginásio da sua escola pode ser menor."},
 {x:"Cada time joga com 5: um goleiro e quatro na linha. Você pode trocar de jogador quantas vezes quiser, sem parar o jogo.",foco:"g"},
 {x:"A bola saiu pela lateral? No futsal a cobrança é com o pé, com a bola parada em cima da linha.",m:{d:[19.6,20],f:[10,27],p:[12,16]},b:[20,20]},
 {x:"Você tem 4 segundos para cobrar. Os adversários precisam ficar a 5 metros da bola.",m:{r2:[14.4,15],f:[13,25]},z:[20,20,5]},
 {x:"Olhou, passou, o jogo continua. E não existe impedimento no futsal!",m:{d:[17,18],f:[13,23.5]},b:"f"}],
 q:{x:"A bola saiu e a lateral é sua. O que você faz?",volta:3,o:[
  {t:"Pego com a mão e jogo por cima da cabeça",w:"Isso é no futebol de campo. No futsal a lateral é cobrada com o pé."},
  {t:"Chuto direto para fazer o gol",w:"Não vale gol direto de lateral. Alguém precisa tocar na bola antes.",go:[{b:[10,-.7]}]},
  {t:"Paro a bola na linha e passo com o pé",ok:1,w:"Bola parada na linha, pé na bola e passe rápido, antes dos 4 segundos.",go:[{b:"f"}]}]},
 r:{x:"Quantos jogadores de cada time ficam na quadra?",o:[{t:"5, contando o goleiro",ok:1},{t:"5 na linha, mais o goleiro"},{t:"7"}],w:"São 5 no total: 1 goleiro e 4 na linha."},
 tr:{a:{l:9,ini:{f:[7,10.8],d:[7,3.6]},b:"f",k:[{b:"d"},{b:"f"}]},t:"Lateral em 4 segundos",m:"Uma bola e uma parede ou um parceiro",p:["Marque uma linha no chão com fita ou chinelos.","Pare a bola em cima da linha com a sola.","Conte até 4 em voz alta e passe antes de acabar.","Faça 10 vezes com cada pé."]}},

{t:"As posições",s:"Goleiro, fixo, alas e pivô",v:"full",ini:{g:[10,38.5],f:[10,27],e:[3.5,19],d:[16.5,19],p:[10,8],r0:[10,1.5]},b:"f",
 ver:[
 {x:"Cada posição tem um trabalho. Mas no futsal todo mundo ataca e todo mundo defende."},
 {x:"O goleiro protege o gol e também começa as jogadas, com a mão ou com o pé.",foco:"g",b:"g"},
 {x:"O fixo joga mais atrás. Ele organiza o time e protege a defesa.",foco:"f",b:"f"},
 {x:"Os alas jogam pelos lados. Eles correm bastante: atacam e voltam para marcar.",foco:"d",b:"d",m:{d:[17,15]}},
 {x:"O pivô joga mais perto do gol adversário, muitas vezes de costas. Ele segura a bola e espera o time chegar.",foco:"p",b:"p",m:{e:[4,12]}},
 {x:"Olha como eles se ajudam: o pivô segura e devolve para quem vem de frente.",m:{e:[6.5,8]},b:"e"}],
 q:{x:"O time quer alguém na frente para segurar a bola de costas para o gol. Quem é? Toque no jogador.",volta:3,o:[
  {t:"O fixo",a:"f",w:"O fixo fica mais atrás, organizando e protegendo."},
  {t:"O pivô",a:"p",ok:1,w:"O pivô é a referência lá na frente. Ele segura e o time chega.",go:[{b:"p"},{b:"e",m:{e:[7,9]}},{b:[9.2,-.7]}]},
  {t:"O goleiro",a:"g",w:"O goleiro começa a jogada, mas fica perto do nosso gol."}]},
 r:{x:"O fixo saiu para o ataque. O que o time precisa fazer?",o:[{t:"Todos atacam também"},{t:"Alguém fica atrás no lugar dele",ok:1},{t:"O goleiro vira pivô"}],w:"As posições trocam o tempo todo, mas sempre precisa ficar alguém protegendo atrás."},
 tr:{a:"jogada",t:"O detetive das posições",m:"Um jogo de futsal na TV, na internet ou no ginásio",p:["Escolha um time e descubra quem é o fixo, os alas e o pivô.","Siga só um jogador por 2 minutos.","Conte quantas vezes ele troca de lugar com um colega.","Explique para alguém da sua casa o que ele fazia."]}},

{t:"Passe e domínio com a sola",s:"O jeito do futsal de parar a bola",v:"atk",ini:{f:[10,18],d:[16,12],r1:[11.5,8],r0:[10,1]},b:"d",
 ver:[
 {x:"A bola do futsal é mais pesada e quica pouco. Por isso, quase sempre ela vem pelo chão."},
 {x:"Antes de receber, olhe em volta. Onde está o adversário? Onde tem espaço?",foco:"f",m:{r1:[11,12]}},
 {x:"Quando a bola chega, levante a ponta do pé e pise de leve em cima dela. O calcanhar fica baixo.",b:"f"},
 {x:"Agora puxe a bola com a sola para o lado livre. Dominou e já saiu da marcação!",m:{f:[5.5,16.5],r1:[9.5,14.5]},b:"f"},
 {x:"Para passar, use a parte de dentro do pé. Aponte o pé de apoio para o seu colega.",m:{d:[14,8]},b:"d"}],
 q:{x:"A bola está com você e o adversário vem pela sua direita. Para onde você puxa a bola?",ini:{f:[10,18],d:[16,12],r1:[13,15.5],r0:[10,1]},b:"f",o:[
  {t:"Para a esquerda, longe dele",a:[5,16],ok:1,w:"Você colocou o corpo entre o adversário e a bola e ganhou espaço para jogar.",go:[{m:{f:[5,16.6],r1:[8.6,16]},b:"f"}]},
  {t:"Para a direita, na direção dele",a:[14.6,17.8],w:"Você levou a bola até o marcador e ele roubou. Procure sempre o lado livre.",go:[{m:{f:[13,17.6],r1:[13.4,15.8]},b:"r1"}]},
  {t:"Fico parado com a bola",a:[10,20.6],w:"Parado, o marcador chega em você. Domine já saindo para o espaço.",go:[{m:{r1:[10.6,16]},b:"r1"}]}]},
 r:{x:"Que parte do pé mais ajuda a parar a bola no futsal?",o:[{t:"O bico"},{t:"O calcanhar"},{t:"A sola",ok:1}],w:"Com a sola a bola para perto de você e já dá para puxar para qualquer lado."},
 tr:{a:{parede:[2,1.4,10,.7],ini:{f:[6,9.5]},b:"f",k:[{b:[6.4,2.6]},{b:"f"},{m:{f:[8.4,9.5]},b:"f"},{b:[8.8,2.6]},{b:"f"},{m:{f:[6,9.5]},b:"f"}]},t:"Parede e sola",m:"Uma bola e uma parede",p:["Fique a uns 3 passos da parede e passe com a parte de dentro do pé.","Quando voltar, pare com a sola.","Puxe um pouco para o lado e passe de novo.","Faça 15 vezes com o pé direito e 15 com o esquerdo."]}},

{t:"Passar e se movimentar",s:"Quem passa não pode ficar parado",v:"atk",ini:{f:[10,18],d:[17,12],r1:[10,14],r3:[15.3,9],r0:[10,1]},b:"f",
 ver:[
 {x:"Você é o fixo e está com a bola. Tem um marcador na sua frente.",foco:"f"},
 {x:"Você passa para o ala. O marcador olha para a bola.",b:"d",m:{r1:[11.2,13.4]}},
 {x:"Essa é a hora! Corra para o espaço nas costas dele.",m:{f:[7.5,8.5],r1:[10.8,12]},b:"d",z:[7.5,8.5,2.4]},
 {x:"O ala devolve e você recebe livre, de frente para o gol. Isso é a tabela, o famoso um-dois.",m:{f:[8,6.5]},b:"f"},
 {x:"Chute! Passar e correr transforma um passe simples em chance de gol.",b:[8.9,-.7],m:{r0:[10.6,1]}}],
 q:{x:"Você passou para o ala. E agora, para onde você vai?",ini:{f:[10,18],d:[17,12],r1:[11.4,14],r3:[15.3,9],r0:[10,1]},b:"d",o:[
  {t:"Fico parado olhando",a:[10,20.6],w:"Parado, é fácil marcar você, e o ala fica sozinho contra dois.",go:[{m:{r1:[15,13.6],r3:[15.9,10.2]},b:"d"},{b:"r3",m:{r3:[16.6,11]}}]},
  {t:"Corro para perto da bola",a:[14,15.8],w:"Você levou o seu marcador junto e o espaço do ala sumiu.",go:[{m:{f:[14.6,14.6],r1:[14.4,12.6]},b:"d"},{b:"r1"}]},
  {t:"Corro para o espaço nas costas do marcador",a:[7.5,8.5],ok:1,w:"Você apareceu livre, recebeu na frente e finalizou. Boa leitura!",go:[{m:{f:[7.5,8.5],r1:[10.6,12]},b:"d"},{b:"f",m:{f:[8,6.5]}},{b:[8.9,-.7],m:{r0:[10.7,1]}}]}]},
 r:{x:"Qual é a melhor hora para correr?",o:[{t:"Logo depois de passar",ok:1},{t:"Só quando o colega gritar"},{t:"Quando a bola já saiu"}],w:"Logo depois do passe, o marcador costuma olhar para a bola. É aí que você ganha dele."},
 tr:{a:{parede:[1.2,3,.7,8],cone:[[6.6,6.8],[7.6,6.8]],ini:{f:[7.4,11.4]},b:"f",k:[{b:[2.4,7.4]},{b:"f",m:{f:[9.6,4]}},{m:{f:[7.4,11.4]},b:"f"}]},t:"Tabela com a parede",m:"Uma bola, uma parede e dois chinelos",p:["Coloque os chinelos como se fossem o marcador.","Passe na parede pelo lado dos chinelos.","Corra pelo outro lado e receba na frente.","Faça 10 vezes de cada lado, começando devagar."]}},

{t:"Como abrir espaço",s:"A quadra fica maior quando o time abre",v:"atk",ini:{f:[10,18],e:[8,15.5],d:[12.5,15.8],p:[10,12.5],r1:[10,16],r2:[7.6,13.4],r3:[13,13.6],r4:[10.4,10.6],r0:[10,1]},b:"f",
 ver:[
 {x:"Todo mundo correu para perto da bola. Olha a confusão! Não tem para quem passar.",z:[10,14.5,5]},
 {x:"Agora os alas abrem, cada um perto da sua lateral. Os marcadores precisam ir junto.",m:{e:[2.2,13],d:[17.8,13],r2:[4.4,11.5],r3:[15.6,11.5]}},
 {x:"O pivô vai lá para a frente e leva o marcador dele.",m:{p:[10,6],r4:[10,3.8]}},
 {x:"Viu o tamanho do espaço que apareceu no meio?",z:[10,11,3.2]},
 {x:"Agora o passe para o ala sai fácil.",b:"d",m:{d:[17.8,12]}}],
 q:{x:"Seu colega está com a bola no meio. Você é o ala direita (com o anel). Onde você fica?",ini:{f:[10,18],e:[2.4,13],d:[13.4,14.5],p:[10,6],r1:[10,15],r2:[4.6,11.5],r3:[13.6,11.8],r4:[10,3.8],r0:[10,1]},b:"f",foco:"d",o:[
  {t:"Do lado de quem está com a bola",a:[12.6,18.6],w:"Muito perto! Você trouxe mais um marcador para cima da bola.",go:[{m:{d:[12.4,18],r3:[12.2,15.8]}},{b:"r3"}]},
  {t:"Aberto, perto da lateral",a:[18,12.6],ok:1,w:"Aberto, você dá opção de passe e ainda afasta o marcador do meio.",go:[{m:{d:[18,12.6],r3:[15.2,11.4]}},{b:"d"}]},
  {t:"Escondido atrás do marcador",a:[13.6,9],w:"Atrás do marcador a bola não chega. Quem está com ela precisa enxergar você.",go:[{m:{d:[13.6,9.2]}},{b:"r3"}]}]},
 r:{x:"Por que abrir perto da lateral ajuda até quem não recebe a bola?",o:[{t:"Porque descansa"},{t:"Porque o goleiro não vê"},{t:"Porque leva o marcador para longe do meio",ok:1}],w:"Sem tocar na bola você já ajudou: abriu espaço para um colega."},
 tr:{a:{ini:{f:[7,10.5],d:[7,3.4]},b:"d",k:[{b:"f"},{m:{f:[9.8,10]},b:"f"},{b:"d"},{m:{f:[7,10.5]}},{b:"f"},{m:{f:[4.2,10]},b:"f"},{b:"d"},{m:{f:[7,10.5]}}]},t:"Olhar antes de receber",m:"Uma bola e alguém para ajudar",p:["Fique de costas para o seu ajudante, a uns 5 passos.","Ele levanta alguns dedos. Vire a cabeça, veja e diga quantos são.","Só depois ele passa a bola e você domina com a sola.","Faça 12 vezes, mudando o lado que você olha."]}},

{t:"Marcação individual",s:"Fique entre o adversário e o gol",v:"def",ini:{g:[10,39],d:[14,29],f:[8,31],r1:[14,25],r2:[6,27]},b:"r1",
 ver:[
 {x:"Agora o time branco ataca o nosso gol, aqui embaixo. Você vai marcar quem está com a bola.",foco:"d"},
 {x:"A regra de ouro: fique entre o adversário e o seu gol. Assim ele precisa passar por você.",z:[14,29,1.8]},
 {x:"Chegue rápido, mas freie antes. Joelhos dobrados, um pé na frente do outro, a uns dois passos dele.",m:{d:[13.8,27.6]}},
 {x:"Ele foi para o lado? Vá junto, com passos curtos. Sem dar o bote de qualquer jeito.",m:{r1:[17,27],d:[15.8,29.2]},b:"r1"},
 {x:"Ele adiantou demais a bola. Agora sim, roube!",m:{r1:[17,28],d:[16.4,30.2]},b:"d"}],
 q:{x:"O adversário vem com a bola. Onde você fica para marcar?",ini:{g:[10,39],d:[10.5,29],f:[5,32],r1:[13,24.5],r2:[4,28]},b:"r1",foco:"d",o:[
  {t:"Entre ele e o nosso gol",a:[12.4,27.8],ok:1,w:"No caminho do gol, você obriga o adversário a parar ou voltar.",go:[{m:{d:[12.5,27.6]}},{m:{r1:[15.5,25.5],d:[14.2,28]},b:"r1"}]},
  {t:"Do outro lado dele, na frente",a:[13,21],w:"Ele ficou com o caminho livre até o gol. Volte sempre para trás da linha da bola.",go:[{m:{d:[12.2,21.6]}},{m:{r1:[11.6,33]},b:"r1"},{b:[9,40.7]}]},
  {t:"Ao lado, só acompanhando",a:[17,25.5],w:"De lado, você corre junto mas não atrapalha. Entre na frente do gol.",go:[{m:{d:[16.5,25.4]}},{m:{r1:[11,33],d:[14.6,32]},b:"r1"},{b:[11,40.7]}]}]},
 r:{x:"O adversário que você marca passou a bola. E agora?",o:[{t:"Paro, já fiz a minha parte"},{t:"Continuo com ele e olho a bola também",ok:1},{t:"Corro atrás da bola"}],w:"Quem passa costuma correr para receber de volta. Não perca o seu adversário de vista."},
 tr:{a:{sem:1,ini:{f:[7,9],d:[7,5.2]},b:[7,7],k:[{m:{f:[10,9],d:[10.4,5.2]},b:[10,7]},{m:{f:[4,9],d:[3.6,5.2]},b:[4,7]},{m:{f:[7,9],d:[7,5.2]},b:[7,7]}]},t:"Sombra do marcador",m:"Um parceiro, sem bola",p:["Fique de frente para o parceiro, a dois passos.","Ele anda para os lados e você acompanha com passos curtos.","Joelhos dobrados e pés sem cruzar.","Faça 6 rodadas de 20 segundos, descansando 20."]}},

{t:"Marcação por zona",s:"O time defende junto, como um bloco",v:"def",ini:{g:[10,38.8],p:[10,25.5],e:[5.5,29.5],d:[14.5,29.5],f:[10,33],r1:[10,20.5],r2:[17.5,25],r3:[2.5,25],r4:[10,30.5]},b:"r1",
 ver:[
 {x:"Na zona, cada um cuida de um pedaço da quadra. Aqui o time forma um losango."},
 {x:"A bola foi para um lado. O time inteiro desliza para esse lado, junto.",b:"r2",m:{p:[12.5,26],d:[16.3,27.6],f:[12.5,32.4],e:[8.5,30.5]}},
 {x:"Quem está perto aperta a bola. Quem está longe fecha o meio, que é o lugar mais perigoso.",z:[10,31,3.4]},
 {x:"A bola voltou? O bloco volta junto.",b:"r1",m:{p:[10,24.5],d:[14.5,29.5],f:[10,33],e:[5.5,29.5]}},
 {x:"Foi para o outro lado? Desliza de novo. Fale com os colegas: “Vai!”, “Fecha!”, “É minha!”",b:"r3",m:{p:[7.5,26],e:[3.7,27.6],f:[7.5,32.4],d:[11.5,30.5]}}],
 q:{x:"A bola está do lado direito. Você é o ala do lado esquerdo (com o anel). O que você faz?",ini:{g:[10.6,38.8],p:[12.5,26],d:[16.3,27.6],f:[13,32.6],e:[4.5,28.5],r1:[10,20.5],r2:[17.5,25],r3:[2.5,25],r4:[8.5,31]},b:"r2",foco:"e",o:[
  {t:"Corro até a bola",a:[15.2,25],w:"Já tem gente lá. Você deixou o meio aberto e saiu o passe.",go:[{m:{e:[14.8,26]}},{b:"r4"},{b:[9,40.7]}]},
  {t:"Fico colado na lateral esquerda",a:[2,29.5],w:"Longe demais. A bola entrou no meio, que é o lugar mais perigoso.",go:[{m:{e:[2.2,29]}},{b:"r4"},{b:[9,40.7]}]},
  {t:"Fecho no meio, perto dos colegas",a:[8.6,28.8],ok:1,w:"Você fechou o caminho do passe e cortou a bola. O time defendeu junto.",go:[{m:{e:[9.4,29.8]}},{b:"e",m:{e:[10,29.6]}}]}]},
 r:{x:"Na defesa por zona, qual lugar o time protege primeiro?",o:[{t:"O meio, na frente do gol",ok:1},{t:"As laterais"},{t:"O banco de reservas"}],w:"Do meio o chute é mais fácil. Pelos lados o ângulo fica fechado."},
 tr:{a:{sem:1,cone:[[7,3],[2.6,7],[11.4,7],[7,11]],ini:{f:[7,7]},b:[7,-30],k:[{m:{f:[10,7]}},{m:{f:[7,7]}},{m:{f:[4,7]}},{m:{f:[7,7]}}]},t:"Deslizar e voltar",m:"Quatro chinelos no chão, sem bola",p:["Faça um losango com os chinelos, com 3 passos entre eles.","Alguém fala “direita”, “esquerda” ou “volta”.","Deslize até o chinelo certo sem cruzar os pés.","Faça 8 rodadas de 15 segundos."]}},

{t:"Rodízio simples",s:"Trocar de lugar sem deixar buraco",v:"atk",ini:ATAQUE,b:"f",
 ver:[
 {x:"No rodízio, os jogadores trocam de lugar para confundir a marcação. Vamos girar três: o fixo e os dois alas.",foco:"f"},
 {x:"Primeiro: o fixo passa para o ala direita.",b:"d"},
 {x:"O fixo corre pelo meio, para a frente. O marcador vai atrás dele.",m:{f:[7.5,10],r1:[8.6,11.8]},b:"d"},
 {x:"Ficou um buraco atrás! O ala esquerda vem cobrir o lugar do fixo.",m:{e:[10,18.5],r2:[8.6,15.4]},b:"d",z:[10,18.5,2.4]},
 {x:"Quem correu abre na esquerda. A bola volta para o meio e tudo pode começar de novo.",m:{f:[3,13],r1:[4.8,10.6],r2:[10,15.4]},b:"e"}],
 q:{x:"O fixo passou e correu para a frente. Quem cobre o lugar dele lá atrás? Toque no jogador.",ini:{f:[7.5,10],e:[3,13.5],d:[17,13.5],p:[12,6],r0:[10,1],r1:[8.6,11.8],r2:[4.6,10.8],r3:[15.4,11],r4:[12,3.8]},b:"d",o:[
  {t:"O ala esquerda, longe da bola",a:"e",ok:1,w:"Ele está sem a bola e perto do buraco. O time fica protegido e ganha mais um passe.",go:[{m:{e:[10,18.5],r2:[9,15.4]}},{b:"e",m:{f:[3,13],r1:[4.8,10.8]}}]},
  {t:"O pivô, lá da frente",a:"p",w:"Ele está muito longe. Até chegar, o adversário já roubou e saiu sozinho.",go:[{m:{p:[12,12]}},{b:"r3",m:{r3:[15.8,12.6]}},{m:{r3:[11,21]},b:"r3"}]},
  {t:"O ala direita, que está com a bola",a:"d",w:"Se ele voltar com a bola, o ataque para e ninguém abre na direita.",go:[{m:{d:[12,18.5],r3:[12.4,15.6]},b:"d"}]}]},
 r:{x:"Qual é a ideia principal do rodízio?",o:[{t:"Cansar o próprio time"},{t:"Trocar de lugar sem deixar buraco atrás",ok:1},{t:"Todos correrem para a frente"}],w:"Um vai, outro cobre. O marcador fica na dúvida e o time continua protegido."},
 tr:{a:{cone:[[3,3.2],[11,3.2],[3,10.6],[11,10.6]],ini:{f:[3,10.6],d:[3,3.2],e:[11,3.2]},b:"f",k:[{b:"d"},{m:{f:[11,10.6]}},{b:"e"},{m:{d:[3,10.6]}},{b:"f"},{m:{e:[3,3.2]}}]},t:"Quadrado que gira",m:"Quatro chinelos, uma bola e dois parceiros",p:["Faça um quadrado com 4 passos em cada lado. Cada um fica em um chinelo e um canto sobra vazio.","Passe para o colega do lado e corra para o canto vazio.","Quem recebe domina com a sola, passa e corre também.","Gire 2 minutos para um lado e 2 para o outro."]}},

{t:"Saída de pressão",s:"Sair jogando quando o time adversário aperta",v:"def",ini:{g:[10,38.5],f:[10,30.5],e:[3,33],d:[17,33],p:[10,22.5],r1:[10,28],r2:[5,30.5],r3:[15,30.5],r4:[10,20]},b:"g",
 ver:[
 {x:"Nosso goleiro está com a bola e os adversários subiram para apertar. Calma! Dá para sair jogando.",foco:"g"},
 {x:"Os alas abrem bem, quase na lateral, e o fixo se mexe para puxar o marcador.",m:{e:[1.8,34],d:[18.2,34],f:[7,29],r1:[7.2,27]}},
 {x:"O goleiro solta rápido para o ala. No nosso lado da quadra ele só tem 4 segundos com a bola.",b:"d",m:{r3:[16.4,31.6]}},
 {x:"O pivô desce para ajudar e recebe na frente da pressão.",m:{p:[13.5,25],r4:[12.4,22.4]},b:"p"},
 {x:"O ala passou e correu! Recebe de novo e a pressão ficou para trás.",m:{d:[18.4,20],r3:[16.4,26]},b:"d"}],
 q:{x:"O goleiro está com a bola. Quem está livre? Toque no jogador.",ini:{g:[10,38.5],f:[10,31],e:[2.5,33.5],d:[17.5,33.5],p:[10,22.5],r1:[10,29],r2:[11.6,26.5],r3:[16,31.5],r4:[10,24.7]},b:"g",o:[
  {t:"O pivô, no meio",a:"p",w:"Tem muita gente no caminho. Passe longo pelo meio é presente para o adversário.",go:[{b:"r1"},{b:[9.4,40.7]}]},
  {t:"O ala esquerda",a:"e",ok:1,w:"Ninguém estava com ele. Você olhou os dois lados antes de escolher.",go:[{b:"e"},{m:{e:[2.4,25],r2:[5.4,24]},b:"e"}]},
  {t:"O ala direita",a:"d",w:"Tinha um marcador esperando esse passe. Olhe os dois lados antes.",go:[{b:"r3",m:{r3:[16.4,33]}},{b:[10.8,40.7]}]}]},
 r:{x:"Você está apertado e não tem passe livre. Qual é a escolha mais segura?",o:[{t:"Driblar todos na frente do meu gol"},{t:"Passar de qualquer jeito pelo meio"},{t:"Jogar pela lateral, longe do meu gol",ok:1}],w:"Perder a bola no meio, perto do nosso gol, é o maior perigo. Pela lateral dá tempo de arrumar a defesa."},
 tr:{a:{ini:{f:[7,10.8],e:[2.6,4.6],d:[11.4,4.6],r1:[9.3,7.7]},b:"f",k:[{b:"e"},{b:"f"},{m:{r1:[4.7,7.7]}},{b:"d"},{b:"f"},{m:{r1:[9.3,7.7]}}]},t:"Quem está livre?",m:"Uma bola e dois ajudantes (ou dois alvos na parede)",p:["Fique com a bola, com um ajudante de cada lado.","Alguém aponta qual lado está marcado.","Passe rápido para o lado livre, contando até 4.","Faça 15 passes e troque quem aponta."]}},

{t:"Escanteio ensaiado",s:"Uma jogada combinada vale ouro",v:"atk",ini:{d:[19.6,.6],p:[14,5],f:[10,12],e:[4.5,6],r0:[10.8,.9],r1:[11,8],r3:[15,7.5],r4:[13.4,3.4],r2:[6.2,4.4]},b:[20,0],
 ver:[
 {x:"Escanteio! A bola fica no canto e você tem 4 segundos. O time combinou uma jogada.",foco:"d"},
 {x:"O pivô corre para perto do gol e leva os marcadores com ele.",m:{p:[12.6,2.6],r4:[12,3.6],r1:[11,5.4],r3:[14.4,5]}},
 {x:"Ficou um espaço na entrada da área. O fixo chega de trás.",m:{f:[12,8.6]},z:[12,8.6,2.2]},
 {x:"Passe para trás, no pé do fixo.",b:"f",m:{d:[17,3]}},
 {x:"Chute! E o ala do outro lado entra para pegar a sobra.",b:[8.9,-.7],m:{e:[7,2.6]}}],
 q:{x:"Escanteio para o seu time. Os marcadores foram com o pivô. Para quem você passa? Toque no jogador.",ini:{d:[19.6,.6],p:[12.8,2.8],f:[13,9],e:[4,5],r0:[10.8,.9],r1:[11.4,4.6],r3:[14.4,4],r4:[12.8,1.4],r2:[7,3.6]},b:[20,0],o:[
  {t:"Para o fixo, na entrada da área",a:"f",ok:1,w:"Ele estava livre e de frente para o gol. Foi isso que a corrida do pivô abriu.",go:[{b:"f"},{b:[8.8,-.7],m:{e:[7,2.6],r0:[11,.9]}}]},
  {t:"Para o pivô, perto do gol",a:"p",w:"Ele está com três marcadores em volta. A corrida dele serviu para abrir espaço.",go:[{b:"r3"}]},
  {t:"Para o ala do outro lado",a:"e",w:"A bola precisa passar por todo mundo até chegar lá. Alguém corta no caminho.",go:[{b:"r4"}]}]},
 r:{x:"Qual cobrança pode virar gol direto, sem ninguém tocar?",o:[{t:"A lateral"},{t:"O escanteio",ok:1},{t:"Nenhuma das duas"}],w:"Do escanteio vale gol direto contra o adversário. Da lateral não vale."},
 tr:{a:"jogada",t:"Minha jogada ensaiada",m:"Papel, caneta e chinelos",p:["Desenhe um escanteio com três colegas.","Escolha quem puxa o marcador e quem chuta.","Monte com os chinelos e ande a jogada devagar.","Dê um nome secreto e ensine para o seu time."]}},

{t:"O goleiro",s:"Defender e começar o ataque",v:"def",ini:{g:[10,39],f:[7,32],e:[3.5,27],d:[17,24],r1:[15,26.5],r2:[6,24]},b:"r1",
 ver:[
 {x:"O goleiro enxerga a quadra inteira. Ele defende e também é o primeiro a atacar.",foco:"g"},
 {x:"Posição de espera: joelhos dobrados, mãos abertas na frente do corpo e peso na ponta dos pés.",foco:"g"},
 {x:"A bola foi para o lado? Acompanhe com passos curtos e fique no caminho entre a bola e o gol.",m:{r1:[16.5,30.5],g:[11.6,38]},b:"r1"},
 {x:"O atacante vem sozinho. Dê alguns passos à frente: assim sobra menos gol para ele.",m:{r1:[13.4,32],g:[11.5,35.6]},b:"r1",z:[11.5,35.6,1.8]},
 {x:"Defendeu! Segure firme, com as duas mãos, junto do peito.",b:"g"},
 {x:"Agora ache o colega livre e saia rápido, com a mão. Você tem 4 segundos.",m:{e:[2.8,23]},b:"e"}],
 q:{x:"O atacante vem sozinho na sua direção. Onde o goleiro fica?",ini:{g:[10,39],f:[5,30],r1:[12.6,29],r2:[5,25]},b:"r1",foco:"g",o:[
  {t:"Parado em cima da linha do gol",a:[7,39],w:"Na linha, sobra muito gol dos dois lados. O atacante escolhe o canto.",go:[{m:{r1:[12,33]},b:"r1"},{b:[8.9,40.7]}]},
  {t:"Alguns passos à frente, no caminho da bola",a:[11.4,35.4],ok:1,w:"Você fechou o ângulo. Sobrou pouco gol e a bola veio em você.",go:[{m:{g:[11.3,35.6],r1:[12.2,32.2]},b:"r1"},{b:"g"}]},
  {t:"No canto, esperando o chute",a:[13.6,38.8],w:"Você deixou o outro canto aberto. Espere o chute no caminho da bola.",go:[{m:{g:[11.6,39],r1:[12,33]},b:"r1"},{b:[8.9,40.7]}]}]},
 r:{x:"Você defendeu. O que faz logo depois?",o:[{t:"Olho quem está livre e saio jogando",ok:1},{t:"Fico com a bola até o adversário voltar"},{t:"Chuto para cima sem olhar"}],w:"No nosso lado da quadra são só 4 segundos. Olhar rápido transforma a defesa em ataque."},
 tr:{a:{parede:[2,1.4,10,.7],ini:{g:[7,9]},b:"g",k:[{b:[8.4,2.6]},{b:"g",m:{g:[9.4,9]}},{m:{g:[7,9]},b:"g"},{b:[5.6,2.6]},{b:"g",m:{g:[4.6,9]}},{m:{g:[7,9]},b:"g"}]},t:"Goleiro na parede",m:"Uma bola macia e uma parede",p:["Fique a uns 4 passos da parede, na posição de espera.","Jogue a bola na parede com a mão, um pouco para o lado.","Vá com passos curtos e segure com as duas mãos junto do peito.","Volte para o meio. Faça 3 séries de 10."]}}
];
