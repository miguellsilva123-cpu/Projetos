{
const $=i=>document.getElementById(i), calmo=matchMedia('(prefers-reduced-motion:reduce)');
const VB={full:"-1.2 -1.8 22.4 43.6",atk:"-1.2 -1.8 22.4 24.2",def:"-1.2 17.6 22.4 24.2"};
const PELE=["#8d5a3b","#c98d62","#5f3a26","#e8b48c"], NOME={g:"Goleiro",f:"Fixo",e:"Ala",d:"Ala",p:"Pivô"};
const nosso=i=>i[0]!=='r';
const area=(y,s)=>`M2.5 ${y}A6 6 0 0 ${s>0?0:1} 8.5 ${y+6*s}H11.5A6 6 0 0 ${s>0?0:1} 17.5 ${y}`;
const gol=(y,s)=>`<rect x="8.5" y="${s>0?y-1:y}" width="3" height="1" fill="#ffffff55" stroke="#fff" stroke-width=".18"/>`;
const chao=`<rect class="fora" x="-3" y="-4" width="26" height="48"/><rect width="20" height="40" fill="#33363d"/>
<path d="${area(0,1)}ZM${area(40,-1).slice(1)}Z" fill="#ff8a45"/>
<g fill="none" stroke="#fff" stroke-width=".14"><rect width="20" height="40"/><path d="M0 20H20${area(0,1)}${area(40,-1)}"/><circle cx="10" cy="20" r="3"/></g>
<g fill="#fff"><circle cx="10" cy="20" r=".16"/><circle cx="10" cy="6" r=".16"/><circle cx="10" cy="10" r=".16"/><circle cx="10" cy="34" r=".16"/><circle cx="10" cy="30" r=".16"/></g>${gol(0,1)}${gol(40,-1)}`;
const quintal=a=>`<rect width="14" height="14" fill="#e9b872"/><path d="M0 3.5H14M0 7H14M0 10.5H14M4 0V3.5M10 3.5V7M5 7V10.5M9 10.5V14" stroke="#c98f45" stroke-width=".08"/>`
 +(a.l?`<path d="M2 ${a.l}H12" stroke="#fff" stroke-width=".22"/>`:'')
 +(a.parede?`<rect x="${a.parede[0]}" y="${a.parede[1]}" width="${a.parede[2]}" height="${a.parede[3]}" rx=".1" fill="#7a3b1d"/><text x="${a.parede[2]>1?7:3.4}" y="${a.parede[2]>1?.95:2.4}" text-anchor="middle" font-size=".8" font-weight="700" font-family="Rubik,sans-serif" fill="#1b1c20">Parede</text>`:'')
 +(a.cone||[]).map(c=>`<g transform="translate(${c}) rotate(-12)"><rect x="-.28" y="-.62" width=".56" height="1.24" rx=".28" fill="#12a566" stroke="#0b5f3b" stroke-width=".08"/><path d="M-.24-.1L0-.4L.24-.1" fill="none" stroke="#fff" stroke-width=".12"/></g>`).join('');
const boneco=(i,n)=>{const c=i==='g'?"#12a566":i==='r0'?"#8b95a8":nosso(i)?"#ff6a1f":"#fff";
 return `<g class="j" data-i="${i}"><ellipse cx=".18" cy=".28" rx="1.12" ry=".8" fill="#0006"/><g class="c"><path d="M-.45-.3L-.55-.95M.45-.3L.55-.95" stroke="${PELE[n%4]}" stroke-width=".34" stroke-linecap="round"/><ellipse rx="1.05" ry=".6" fill="${c}" stroke="#15161a" stroke-width=".1"/><circle r=".52" cy="-.06" fill="${PELE[n%4]}"/><path d="M-.52 0A.52 .52 0 0 0 .52 0A.6 .4 0 0 0-.52 0" fill="#24150e"/></g></g>`};
const bolinha=`<g class="bola"><circle cx=".1" cy=".14" r=".42" fill="#0005"/><circle r=".4" fill="#ffe45c" stroke="#3a2c00" stroke-width=".09"/><path d="M0-.16L.16-.04L.1.14H-.1L-.16-.04Z" fill="#3a2c00"/></g>`;
const estado=(ini,b)=>({p:{...ini},b});
const junta=(s,k)=>({p:{...s.p,...k.m},b:k.b??s.b});
const onde=(s,b=s.b)=>{if(Array.isArray(b))return b;const [x,y]=s.p[b]||[10,20],d=nosso(b)?-1:1;return[x+.45,y+d]};
const fixa=(v,s)=>chao+Object.keys(s.p).map((i,n)=>{const[x,y]=s.p[i];return`<g transform="translate(${x} ${y})">${boneco(i,n)}</g>`}).join('')+`<g transform="translate(${onde(s)})">${bolinha}</g>`;

class Quadra{
 constructor(svg){this.s=svg;this.n=0}
 monta(v,s,rot=true,tr){this.para();this.s.setAttribute('viewBox',tr?'0 0 14 14':VB[v]);
  const nomes=tr?{f:'Você',g:'Você',d:'Colega',e:'Colega'}:{...NOME,...(this.eu?{[this.eu]:'Você'}:{})};
  this.s.innerHTML=(tr?quintal(tr):chao)+`<g class="z"></g><g class="l" fill="none" stroke-width=".2" stroke-linecap="round"></g>`+Object.keys(s.p).map((i,n)=>boneco(i,n)).join('')+bolinha+`<g class="n" font-size=".92" font-weight="700" text-anchor="middle" fill="#fff" stroke="#15161a" stroke-width=".22" paint-order="stroke" font-family="Rubik,sans-serif"></g><g class="o"></g>`;
  this.e={};this.s.querySelectorAll('.j').forEach(g=>this.e[g.dataset.i]=g);
  this.bola=this.s.querySelector('.bola');if(tr&&tr.sem)this.bola.style.display='none';this.rot=rot;
  if(rot)this.g('n').innerHTML=Object.keys(s.p).filter(i=>nomes[i]).map(i=>`<text data-i="${i}">${nomes[i]}</text>`).join('');
  this.poe(s)}
 g(c){return this.s.querySelector('g.'+c)}
 poe(s,bola){this.st=s;const b=bola||onde(s);
  for(const i in s.p){const[x,y]=s.p[i];this.e[i].setAttribute('transform',`translate(${x} ${y})`);
   const dx=b[0]-x,dy=b[1]-y,a=Math.hypot(dx,dy)<1.4?(nosso(i)?0:180):Math.atan2(dx,-dy)*180/Math.PI;this.e[i].querySelector('.c').setAttribute('transform',`rotate(${a})`)}
  this.s.querySelectorAll('.n text').forEach(t=>{const[x,y]=s.p[t.dataset.i];t.setAttribute('x',Math.min(18.8,Math.max(1.2,x)));t.setAttribute('y',y+(t.dataset.i==='g'?1.9:2.05))});
  this.bola.setAttribute('transform',`translate(${b})`)}
 marca(k){const f=k&&k.foco&&this.st.p[k.foco];
  this.g('z').innerHTML=(k&&k.z?`<circle cx="${k.z[0]}" cy="${k.z[1]}" r="${k.z[2]}" fill="#ffc91f55" stroke="#ffc91f" stroke-width=".16" stroke-dasharray=".5 .4"/>`:'')+(f?`<circle cx="${f[0]}" cy="${f[1]}" r="1.6" fill="none" stroke="#ffc91f" stroke-width=".28"/>`:'')}
 linhas(a,s,b0,b1){let h='';for(const i in s.p){const p=a.p[i],q=s.p[i];if(p&&Math.hypot(p[0]-q[0],p[1]-q[1])>.8)h+=`<path d="M${p}L${q}" stroke="#fff" stroke-dasharray=".1 .5" opacity="${nosso(i)?1:.5}"/>`}
  if(a.b!==s.b&&Math.hypot(b0[0]-b1[0],b0[1]-b1[1])>.8)h+=`<path d="M${b0}L${b1}" stroke="#ffc91f" stroke-width=".28"/>`;this.g('l').innerHTML=h}
 para(){this.n++;cancelAnimationFrame(this.r)}
 vai(k,ms=1300){this.para();const a=this.st,s=junta(a,k),eu=this.n,b0=onde(a),b1=onde(s),igual=a.b===s.b;
  this.marca();this.linhas(a,s,b0,b1);
  return new Promise(ok=>{const fim=()=>{this.poe(s);this.marca(k);ok(true)};
   if(calmo.matches)return fim();let t0;
   const q=t=>{if(eu!==this.n)return ok(false);t0??=t;const u=Math.min(1,(t-t0)/ms);if(u===1)return fim();
    const w=u*u*(3-2*u),m={p:{},b:s.b};for(const i in s.p)m.p[i]=[0,1].map(c=>a.p[i][c]+(s.p[i][c]-a.p[i][c])*w);
    this.poe(m,igual&&!Array.isArray(s.b)?onde(m):[0,1].map(c=>b0[c]+(b1[c]-b0[c])*w));this.r=requestAnimationFrame(q)};
   this.r=requestAnimationFrame(q)})}
}

let sal={};try{sal=JSON.parse(localStorage.getItem('leojogo')||'{}')||{}}catch{}
if(!POSICOES[sal.pos])delete sal.pos;
let guarda=true;
const grava=()=>{try{localStorage.setItem('leojogo',JSON.stringify(sal))}catch{guarda=false}};
const trilha=()=>[...POSICOES[sal.pos].a,...POSICOES[sal.pos].mais];
// Código para levar o progresso a outro aparelho: posição, 3 bits por aula dela e dígito de conferência.
const conf=s=>[...s].reduce((a,c,i)=>(a+parseInt(c,36)*(i+3))%36,7).toString(36);
const PO='gfdep';
// No código, os treinos vão por número: treino novo entra no fim e os códigos antigos continuam valendo.
const COD=[...TAT].sort((a,b)=>a-b);
// Aulas da posição primeiro, treinos táticos depois: quem ainda não fez tática tem um código curto.
const faz=()=>{const v=(PO.indexOf(sal.pos)+1)+[...trilha(),...COD].reduce((a,n,i)=>a+BigInt((sal[n]?.t?4:0)+(sal[n]?.e||0))*8n**BigInt(i),0n).toString(36);return(v+conf(v)).toUpperCase()};
const le=t=>{const s=t.toLowerCase().replace(/[^a-z0-9]/g,'');if(s.length<3||s.length>24||conf(s.slice(0,-1))!==s.slice(-1))return null;
 const pos=PO[s[0]-1];if(!pos)return null;const T=[...POSICOES[pos].a,...POSICOES[pos].mais,...COD];
 let v=[...s.slice(1,-1)].reduce((a,c)=>a*36n+BigInt(parseInt(c,36)),0n);if(v>=8n**BigInt(T.length))return null;return{pos,r:T.map(n=>{const d=Number(v%8n);v/=8n;return{n,e:d&3,t:d>>2}})}};
const erros=[];const falhou=m=>{erros.push(String(m).slice(0,160));$('falha').hidden=false};
addEventListener('error',e=>e.message&&falhou(e.message));addEventListener('unhandledrejection',e=>falhou(e.reason));
const estrela=c=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" fill="${c?'#ff6a1f':'none'}" stroke="${c?'#ff6a1f':'#8c8c86'}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const tres=n=>[1,2,3].map(i=>estrela(i<=n)).join('');
const q=new Quadra($('q')),hq=new Quadra($('heroq'));
const rosto='<img src="img/rosto.webp" width="64" height="64" alt="">';
let lento=false;try{lento=localStorage.getItem('leojogo-lento')==='1'}catch{}
let vez=0,L,N;
const fases=n=>[...$('fases').children].forEach((l,i)=>{l.className=i===n?'on':'';i===n?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
const quadros=A=>{const r=[estado(A.ini,A.b)];A.ver.slice(1).forEach(k=>r.push(junta(r[r.length-1],k)));return r};
// Voz gravada: um arquivo por aula (voz/N.mp3) e, em vozes.js, onde começa e termina cada fala.
// Ordem das falas: passos, pergunta do lance, 3 respostas, segunda pergunta, resposta certa, "tente de novo".
// Se o arquivo não carregar, quem lê é a voz do próprio celular.
const som=new Audio();let trilhaVoz=null,fimVoz=0;
const robo=t=>{if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=.95;speechSynthesis.speak(u)};
const carregaVoz=n=>{trilhaVoz=VOZES[n-1]?{n,url:fetch(`voz/${n}.mp3`).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b.slice(0,b.size,'audio/mpeg')))}:null;trilhaVoz?.url.then(u=>{if(trilhaVoz?.n===n){if(som.src.startsWith('blob:'))URL.revokeObjectURL(som.src);som.src=u}},()=>{})};
const cala=()=>{clearTimeout(fimVoz);som.pause();if('speechSynthesis'in window)speechSynthesis.cancel()};
const fala=async(t,i)=>{cala();const eu=vez,n=N,p=VOZES[n-1]?.[i];try{if(!p||trilhaVoz?.n!==n)throw 0;await trilhaVoz.url;if(eu!==vez)return;som.currentTime=p[0];await som.play();if(eu!==vez)return som.pause();
  const olha=()=>{const f=p[1]-som.currentTime;if(som.paused)return;f<=.02?som.pause():fimVoz=setTimeout(olha,Math.max(15,f*1000))};clearTimeout(fimVoz);olha()}catch(e){if(eu===vez&&e?.name!=='AbortError')robo(t)}};
const ouvir='<button id="ouve">Ouvir</button>';
const ligaOuvir=(t,i)=>{if($('ouve'))$('ouve').onclick=()=>fala(t,i)};

const LEG='Laranja é o seu time. Linha amarela: passe. Linha branca: corrida.';
function ver(i,anima=true){cala();vez++;$('leg').textContent=LEG;fases(0);const k=L.ver[i],qs=quadros(L);
 $('corpo').innerHTML=`<div class="fala">${rosto}<p class="txt" aria-live="polite">${k.x}</p></div><div class="row"><button id="ant" ${i?'':'disabled'}>Voltar</button><button class="main" id="prox">${i<L.ver.length-1?'Próximo':'Minha vez'}</button></div><div class="row"><button id="rep">Repetir</button><button id="len" aria-pressed="${lento}">${lento?'Velocidade normal':'Câmera lenta'}</button>${ouvir}</div><p style="margin-top:14px;color:var(--soft);font-size:15px">Passo ${i+1} de ${L.ver.length}</p>`;
 const toca=()=>{q.monta(L.v,qs[Math.max(0,i-1)]);i?q.vai(k,lento?2800:1400):q.marca(k)};
 if(anima)toca();else{q.monta(L.v,qs[i]);q.marca(k)}
 $('ant').onclick=()=>{ver(i-1,false);$('prox').focus()};
 $('prox').onclick=()=>{i<L.ver.length-1?ver(i+1):decidir(0);($('prox')||$('corpo').querySelector('button')).focus({preventScroll:true})};
 $('rep').onclick=toca;$('len').onclick=e=>{lento=!lento;try{localStorage.setItem('leojogo-lento',lento?'1':'0')}catch{};e.target.setAttribute('aria-pressed',lento);e.target.textContent=lento?'Velocidade normal':'Câmera lenta';toca()};ligaOuvir(k.x,i)}

let acertos=0,tentou=false;
function decidir(n,denovo){cala();vez++;fases(1);const lance=n===0,P=lance?L.q:L.r;
 if(!denovo){tentou=false;if(lance)acertos=0}
 if(lance){const s=P.ini?estado(P.ini,P.b):quadros(L)[P.volta];q.monta(L.v,s);q.marca(P);
  q.g('o').innerHTML=P.o.map((o,i)=>{if(!o.a)return'';const no=typeof o.a==='string',[x,y]=no?s.p[o.a]:o.a;
   return`<g class="pin" data-o="${i}"><circle cx="${x}" cy="${y}" r="1.7" fill="transparent"/><g transform="translate(${no?x+(x>18.2?-1.5:1.5):x} ${no?y-1.2:y})"><circle r=".95" fill="#ffc91f" stroke="#1b1c20" stroke-width=".12"/><text y=".4" text-anchor="middle" font-size="1.15" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${'ABC'[i]}</text></g></g>`}).join('')}
 else{q.g('o').innerHTML=''}
 $('corpo').innerHTML=`<p class="txt" style="min-height:0;font-weight:700">${P.x}</p><div class="op">${P.o.map((o,i)=>`<button data-o="${i}"><i>${'ABC'[i]}</i><span>${o.t}</span></button>`).join('')}</div><div class="res" aria-live="polite"></div><div class="row" id="acoes">${ouvir}</div>`;
 const V=L.ver.length;ligaOuvir(P.x+' '+P.o.map((o,i)=>'ABC'[i]+': '+o.t).join('. '),lance?V:V+4);
 let foi=false;const minha=vez;
 const escolhe=async i=>{if(foi)return;foi=true;cala();const o=P.o[i],bs=$('corpo').querySelectorAll('.op button');
  bs.forEach((b,j)=>{b.disabled=j!==i});bs[i].classList.add(o.ok?'certo':'errado');q.g('o').innerHTML='';
  if(innerWidth<=760&&lance&&o.go)$('q').scrollIntoView({block:'start',behavior:calmo.matches?'auto':'smooth'});
  if(o.ok&&!tentou)acertos++;if(!o.ok)tentou=true;
  if(lance)for(const k of o.go||[])if(!await q.vai(k,lento?2600:1300))break;
  if(minha!==vez)return;
  const w=lance?o.w:(o.ok?P.w:'Pense no que você viu na aula e tente de novo.'),r=$('corpo').querySelector('.res');
  r.className='res '+(o.ok?'certo':'errado');r.innerHTML=`${rosto}<div><b>${o.ok?'Boa! Você leu o lance.':'Quase! Olha o que aconteceu.'}</b>${w}</div>`;
  if(!lance&&!o.ok)r.querySelector('b').textContent='Ainda não.';
  $('acoes').innerHTML=`<button class="main" id="segue">${o.ok?(lance?'Próxima pergunta':'Ir para o treino'):'Tentar de novo'}</button>${ouvir}`;ligaOuvir(w,lance?V+1+i:o.ok?V+5:V+6);
  $('segue').onclick=()=>{o.ok?(lance?decidir(1):treinar()):decidir(n,true)};$('segue').focus({preventScroll:true});
  if(innerWidth<=760)$('acoes').scrollIntoView({block:'end',behavior:calmo.matches?'auto':'smooth'})};
 $('tela').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>escolhe(+b.dataset.o))}

async function mostra(a){const eu=vez,esp=ms=>new Promise(r=>setTimeout(r,ms)),jog=a==='jogada',ks=jog?L.ver.slice(1):a.k;
 $('leg').textContent=jog?'Reveja a jogada da aula.':'Assim é o treino. Siga os passos do texto.';
 while(eu===vez){jog?q.monta(L.v,estado(L.ini,L.b)):q.monta('',estado(a.ini,a.b),true,a);await esp(700);
  for(const k of ks){if(eu!==vez)return;if(!await q.vai({m:k.m,b:k.b},calmo.matches?0:(lento?1900:950)))return;await esp(calmo.matches?1600:250)}await esp(600)}}
const prox=()=>{if(!sal.pos)return'<a class="btn main" href="#posicao">Escolher a minha posição</a>';const tat=TAT.includes(N),T=tat?TAT:trilha(),i=T.indexOf(N);return i>=0&&i<T.length-1?`<a class="btn main" href="#aula-${T[i+1]}">${tat?'Próximo treino':'Próxima aula'}</a>`:`<a class="btn main" href="${tat?'#taticas':'#aulas'}">Ver minhas estrelas</a>`};
function treinar(){vez++;fases(2);const a=sal[N]||{},e=1+acertos;sal[N]={e:Math.max(e,a.e||0),t:a.t||0};grava();
 const T=L.tr;$('corpo').innerHTML=`<div class="fim"><div><h2>Aula completa!</h2><div class="big" role="img" aria-label="${e} de 3 estrelas">${tres(e)}</div><p>${e===3?'Você acertou tudo de primeira.':'Acerte as duas perguntas de primeira para ganhar 3 estrelas.'}</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div>
 <h2 style="margin-top:26px;font-size:24px">Agora com a bola: ${T.t}</h2><p style="margin-top:8px"><b>Você precisa de:</b> ${T.m}.</p><ol>${T.p.map(p=>`<li>${p}</li>`).join('')}</ol>
 <div class="row"><button id="fiz">${sal[N].t?'Treino feito':'Fiz o treino'}</button>${prox()}</div><div class="row"><button id="refaz">Refazer a aula</button></div>`;
 $('fiz').disabled=!!sal[N].t;$('fiz').onclick=ev=>{sal[N].t=1;grava();ev.target.textContent='Treino feito';ev.target.disabled=true};
 $('refaz').onclick=()=>ver(0);scrollTo(0,0);mostra(T.a)}

function cartao(n,i){const A=AULAS[n-1],e=sal[n]?.e||0,s=A.q.ini?estado(A.q.ini,A.q.b):quadros(A)[A.q.volta];
 return`<a href="#aula-${n}"><svg viewBox="${VB[A.v]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fixa(A.v,s)}</svg><div><b>${i===undefined?'':i+1+'. '}${A.t}</b><small>${A.s}</small><span class="stars" role="img" aria-label="${e} de 3 estrelas">${tres(e)}</span></div></a>`}
function lista(){const P=POSICOES[sal.pos],T=trilha(),feitas=T.filter(n=>sal[n]?.e),est=T.reduce((a,n)=>a+(sal[n]?.e||0),0),tr=T.filter(n=>sal[n]?.t).length;
 $('eusou').textContent=P.n;$('heroq').parentNode.classList.toggle('inv',sal.pos==='e');$('resumo').textContent=`${P.r}. Suas aulas são só dessa posição: veja a jogada, decida o lance e treine com a bola.`;
 $('tlista').textContent=`As 5 aulas ${P.de}`;
 $('placar').innerHTML=`<b>${est} de ${3*T.length}</b> estrelas, <b>${tr} de ${T.length}</b> treinos com bola${guarda?'':'. Este navegador não deixa guardar o progresso: anote o seu código no fim da página.'}`;
 $('cod').textContent=faz();$('codpos').textContent=P.n;
 const p=T.find(n=>!sal[n]?.e)||T[0];$('cont').href='#aula-'+p;$('cont').textContent=feitas.length===T.length?'Rever a aula 1':feitas.length?`Continuar na aula ${T.indexOf(p)+1}`:'Começar a aula 1';
 $('lista').innerHTML=P.a.map(cartao).join('');$('lista2').innerHTML=P.mais.map((n,i)=>cartao(n,i+P.a.length)).join('');
 const et=TAT.reduce((a,n)=>a+(sal[n]?.e||0),0);$('placar2').innerHTML=`<b>${et} de ${3*TAT.length}</b> estrelas`;
 $('ltat').innerHTML=TATICAS.map(g=>`<h3>${g.n}</h3><div class="list">${g.a.map(n=>cartao(n)).join('')}</div>`).join('');
 $('mapa').innerHTML=chao+P.pontos.map(([[x,y]],i)=>`<g transform="translate(${x} ${y})"><circle r="1.25" fill="#ffc91f" stroke="#1b1c20" stroke-width=".14"/><text y=".55" text-anchor="middle" font-size="1.6" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${i+1}</text></g>`).join('');
 $('pontos').innerHTML=P.pontos.map(([,t,x])=>`<li><b>${t}</b>${x}</li>`).join('');
 $('idolos').innerHTML=P.idolos.map(o=>`<article><h3>${o.n}</h3><p><b>${o.q}</b></p><p>${o.f}</p><p>${o.o}</p><p class="busca">Procure com um adulto: “${o.b}”</p></article>`).join('')}

const LUGAR={g:[10,37],f:[10,29],e:[3.6,20],d:[16.4,20],p:[10,8]};
function escolha(){$('ops').innerHTML=Object.entries(POSICOES).map(([k,P])=>`<button data-pos="${k}"${k===sal.pos?' aria-current="true"':''}><b>${P.n}</b><span>${P.r}</span></button>`).join('');
 $('campo').innerHTML=chao+Object.entries(LUGAR).map(([k,[x,y]],n)=>`<g class="pin" data-pos="${k}" transform="translate(${x} ${y})"><circle r="3" fill="transparent"/><g transform="scale(1.5)">${boneco(k,n)}</g><text y="3.1" font-size="1.5" font-weight="800" text-anchor="middle" fill="#fff" stroke="#15161a" stroke-width=".35" paint-order="stroke" font-family="Rubik,sans-serif">${POSICOES[k].n}</text></g>`).join('');
 $('voltar').hidden=!sal.pos;
 $('escolha').querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{sal.pos=b.dataset.pos;grava();if(location.hash==='#inicio')rota();else location.hash='#inicio'})}

let laco=0;
async function vitrine(){const eu=++laco,A=AULAS[POSICOES[sal.pos].a[2]-1],esp=ms=>new Promise(r=>setTimeout(r,ms));
 const abre=()=>{hq.monta(A.v,estado(A.ini,A.b),false);hq.marca({foco:A.eu})};abre();if(calmo.matches)return;
 while(eu===laco){abre();await esp(700);for(const k of A.ver.slice(1)){if(eu!==laco)return;await hq.vai({m:k.m,b:k.b,foco:A.eu},1500);await esp(450)}await esp(900)}}

function rota(){cala();vez++;q.para();const m=/^#aula-(\d+)$/.exec(location.hash),n=m&&+m[1];
 const aula=n>=1&&n<=AULAS.length,esc=!aula&&(!sal.pos||location.hash==='#posicao');$('home').hidden=aula||esc;$('tela').hidden=!aula;$('escolha').hidden=!esc;
 if(aula){laco++;hq.para();N=n;carregaVoz(n);L=AULAS[n-1];q.eu=L.eu;const i=sal.pos?trilha().indexOf(n):-1;$('tit').textContent=(i<0?'':`${i+1}. `)+L.t;$('volta').href=TAT.includes(n)?'#taticas':'#aulas';$('volta').textContent=TAT.includes(n)?'Treinos':'Aulas';ver(0)}else{N=0;laco++;hq.para();if(esc)escolha();else{lista();vitrine()}}
 scrollTo(0,0);if(!aula&&!esc&&location.hash==='#aulas')$('placar').scrollIntoView();if(!aula&&!esc&&location.hash==='#taticas')$('taticas').scrollIntoView()}
let certeza=false;$('zera').onclick=e=>{if(!certeza){certeza=true;e.target.textContent='Toque de novo para apagar tudo';setTimeout(()=>{if(certeza){certeza=false;e.target.textContent='Apagar o progresso'}},5000);return}sal={pos:sal.pos};grava();certeza=false;e.target.textContent='Progresso apagado';lista()};
const copia=async(t,b,ok)=>{const v=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent=ok}catch{b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent=v,2500)};
$('copcod').onclick=e=>copia(faz(),e.target,'Código copiado');
$('fcod').onsubmit=e=>{e.preventDefault();const r=le($('meucod').value),m=$('msgcod');if(!r){m.textContent='Esse código não confere. Olhe letra por letra e tente de novo.';return}
 r.r.forEach(x=>{const a=sal[x.n]||{};if(x.e||x.t||a.e)sal[x.n]={e:Math.max(x.e,a.e||0),t:x.t||a.t?1:0}});sal.pos=r.pos;grava();lista();vitrine();$('meucod').value='';m.textContent=`Pronto! Suas estrelas de ${POSICOES[r.pos].n.toLowerCase()} estão aqui.`};
$('copprob').onclick=e=>copia(`Problema no Lê o Lance\nO que aconteceu: \nPosição: ${sal.pos?POSICOES[sal.pos].n:'não escolhida'}\nAula: ${N||'início'}\nTela: ${innerWidth}x${innerHeight}\nNavegador: ${navigator.userAgent}\nErros: ${erros.join(' | ')||'nenhum registrado'}`,e.target,'Copiado. Cole na conversa');
$('recar').onclick=()=>location.reload();
if('serviceWorker'in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js').catch(()=>{});
grava();addEventListener('hashchange',rota);rota();
}
