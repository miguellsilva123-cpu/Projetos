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
if(!POSICOES[sal.pos])delete sal.pos;if(!CATEGORIAS[sal.cat])delete sal.cat;
let guarda=true;
const grava=()=>{try{localStorage.setItem('leojogo',JSON.stringify(sal))}catch{guarda=false}};
const nv=()=>CATEGORIAS[sal.cat]?.nv||2;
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
let laco=0;
const rosto='<img src="img/rosto.webp" width="64" height="64" alt="">';
let lento=false;try{lento=localStorage.getItem('leojogo-lento')==='1'}catch{}
let vez=0,L,N;
const fases=n=>[...$('fases').children].forEach((l,i)=>{l.className=i===n?'on':'';i===n?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
const quadros=A=>{const r=[estado(A.ini,A.b)];A.ver.slice(1).forEach(k=>r.push(junta(r[r.length-1],k)));return r};
// Voz gravada: um arquivo por aula (voz/N.mp3) e, em vozes.js, onde começa e termina cada fala.
// Ordem das falas: passos, pergunta do lance, 3 respostas, segunda pergunta, resposta certa, "tente de novo".
// Se o arquivo não carregar, quem lê é a voz do próprio celular.
// Toca só depois de um toque na tela e respeita o botão de silencioso (iPhone com iOS 16.4 ou mais novo).
const som=new Audio(),pegos=new Map();let fv=0;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
const vozLiga=()=>sal.voz!==0;
const robo=t=>new Promise(ok=>{if(!('speechSynthesis'in window))return ok();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=sal.dev?.78:.95;u.onend=u.onerror=ok;speechSynthesis.speak(u)});
const marcas=n=>n==='leo'?VOZLEO:VOZES[n-1];
const pega=n=>{if(!pegos.has(n)){const p=fetch(`voz/${n}.mp3`).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b.slice(0,b.size,'audio/mpeg')));pegos.set(n,p);p.catch(()=>pegos.delete(n))}return pegos.get(n)};
const carregaVoz=n=>{for(const[k,p]of pegos)if(k!=='leo'&&k!==n){pegos.delete(k);p.then(u=>{if(som.src!==u)URL.revokeObjectURL(u)},()=>{})}if(marcas(n)?.length)pega(n).catch(()=>{});if(VOZLEO.length)pega('leo').catch(()=>{})};
const cala=()=>{fv++;som.pause();if('speechSynthesis'in window)speechSynthesis.cancel()};
// Cada parte: n = arquivo, i = número da fala, t = texto. "sozinho" é quando o Léo fala sem a criança tocar em Ouvir.
const fala=async(ps,sozinho)=>{cala();const eu=fv;if(sozinho&&!vozLiga())return;for(const p of ps){if(eu!==fv)return;
  try{const c=marcas(p.n)?.[p.i];if(!c)throw 0;const u=await pega(p.n);if(eu!==fv)return;if(som.src!==u)som.src=u;som.defaultPlaybackRate=som.playbackRate=sal.dev?.8:1;som.currentTime=c[0];await som.play();
   while(eu===fv&&!som.paused&&som.currentTime<c[1]-.02)await new Promise(r=>setTimeout(r,Math.min(200,Math.max(12,(c[1]-som.currentTime)*900))));if(eu===fv)som.pause()}
  catch{if(eu!==fv)return;if(!sozinho)await robo(p.t)}}};
const sorteio={};const leo=(de,ate=de)=>{let i;do i=de+Math.floor(Math.random()*(ate-de+1));while(ate>de&&i===sorteio[de]);sorteio[de]=i;return{n:'leo',i,t:LEO[i]}};
const ouvir='<button id="ouve">Ouvir</button>';
const ligaOuvir=(t,i,antes)=>{const p=[...(antes?[antes]:[]),{n:N,i,t}];if($('ouve'))$('ouve').onclick=()=>fala(p);return p};

// Registro das decisões: conta só a primeira resposta de cada lance.
const hoje=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
const posDa=n=>Object.keys(POSICOES).find(k=>POSICOES[k].a.includes(n))||sal.pos;
const registra=(n,ok)=>{const h=(sal.h??={})[n]??={v:0,c:0};h.v++;h.c+=ok?1:0;const D=sal.d??={},x=D[hoje()]??={j:0,a:0};x.j++;x.a+=ok?1:0;for(const k of Object.keys(D).sort().slice(0,-60))delete D[k];
 const p=posDa(n);if(p){const S=sal.s??={};S[p]=((S[p]||'')+(ok?1:0)).slice(-40)}sal.pt=(sal.pt||0)+(ok?10:5);grava()};
// Limite do plano grátis: só vale com a venda aberta ou no teste ligado pelo responsável.
const gratis=()=>VENDA?!sal.assina:!!sal.tg;
const acabou=()=>gratis()&&(sal.d?.[hoje()]?.j||0)>=GRATIS;

const LEG='Laranja é o seu time. Linha amarela: passe. Linha branca: corrida.';
function ver(i,anima=true){cala();vez++;$('leg').textContent=LEG;$('fases').hidden=false;fases(0);const k=L.ver[i],qs=quadros(L);
 $('corpo').innerHTML=`<div class="fala">${rosto}<p class="txt" aria-live="polite">${k.x}</p></div><div class="row"><button id="ant" ${i?'':'disabled'}>Voltar</button><button class="main" id="prox">${i<L.ver.length-1?'Próximo':'Minha vez'}</button></div><div class="row"><button id="rep">Repetir</button><button id="len" aria-pressed="${lento}">${lento?'Velocidade normal':'Câmera lenta'}</button>${ouvir}</div><p style="margin-top:14px;color:var(--soft);font-size:15px">Passo ${i+1} de ${L.ver.length}</p>`;
 const toca=()=>{q.monta(L.v,qs[Math.max(0,i-1)]);i?q.vai(k,lento?2800:1400):q.marca(k)};
 if(anima)toca();else{q.monta(L.v,qs[i]);q.marca(k)}
 $('ant').onclick=()=>{ver(i-1,false);$('prox').focus()};
 $('prox').onclick=()=>{i<L.ver.length-1?ver(i+1):decidir(0);($('prox')||$('corpo').querySelector('button')).focus({preventScroll:true})};
 $('rep').onclick=toca;$('len').onclick=e=>{lento=!lento;try{localStorage.setItem('leojogo-lento',lento?'1':'0')}catch{};e.target.setAttribute('aria-pressed',lento);e.target.textContent=lento?'Velocidade normal':'Câmera lenta';toca()};fala(ligaOuvir(k.x,i,i?null:leo(21,22)),true)}

let acertos=0,tentou=false,rod=null;
function decidir(n,denovo,fora=[]){cala();vez++;$('fases').hidden=!!rod;fases(1);const lance=n===0,P=lance?L.q:L.r;
 if(!denovo){tentou=false;if(lance)acertos=0}
 if(lance){const s=P.ini?estado(P.ini,P.b):quadros(L)[P.volta];q.monta(L.v,s);q.marca(P);
  q.g('o').innerHTML=P.o.map((o,i)=>{if(!o.a||fora.includes(i))return'';const no=typeof o.a==='string',[x,y]=no?s.p[o.a]:o.a;
   return`<g class="pin" data-o="${i}"><circle cx="${x}" cy="${y}" r="1.7" fill="transparent"/><g transform="translate(${no?x+(x>18.2?-1.5:1.5):x} ${no?y-1.2:y})"><circle r=".95" fill="#ffc91f" stroke="#1b1c20" stroke-width=".12"/><text y=".4" text-anchor="middle" font-size="1.15" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${'ABC'[i]}</text></g></g>`}).join('')}
 else{q.g('o').innerHTML=''}
 const chama=denovo?null:rod&&lance?(rod.i===0?leo(5,9):rod.i===rod.l.length-1?leo(26):leo(25)):lance?leo(23):null;
 $('corpo').innerHTML=`${chama?`<div class="fala chama">${rosto}<p class="txt">${chama.t}</p></div>`:''}<p class="txt" style="min-height:0;font-weight:700">${P.x}</p><div class="op">${P.o.map((o,i)=>`<button data-o="${i}"${fora.includes(i)?' disabled':''}><i>${'ABC'[i]}</i><span>${o.t}</span></button>`).join('')}</div><div class="res" aria-live="polite"></div><div class="row" id="acoes">${ouvir}</div>`;
 const V=L.ver.length;fala(ligaOuvir(P.x+' '+P.o.map((o,i)=>'ABC'[i]+': '+o.t).join('. '),lance?V:V+4,chama),true);
 let foi=false;const minha=vez;
 const escolhe=async i=>{if(foi||fora.includes(i))return;foi=true;cala();const o=P.o[i],bs=$('corpo').querySelectorAll('.op button');
  bs.forEach((b,j)=>{b.disabled=j!==i});bs[i].classList.add(o.ok?'certo':'errado');q.g('o').innerHTML='';
  if(innerWidth<=760&&lance&&o.go)$('q').scrollIntoView({block:'start',behavior:calmo.matches?'auto':'smooth'});
  if(lance&&!tentou)registra(N,!!o.ok);if(o.ok&&!tentou){acertos++;if(rod&&lance)rod.r[rod.i]=1}if(!o.ok)tentou=true;
  if(lance)for(const k of o.go||[])if(!await q.vai(k,lento?2600:1300))break;
  if(minha!==vez)return;
  const f=lance||o.ok?(o.ok?leo(10,15):leo(16,20)):null,w=lance?o.w:(o.ok?P.w:'Pense no que você viu na aula e tente de novo.'),r=$('corpo').querySelector('.res');
  r.className='res '+(o.ok?'certo':'errado');r.innerHTML=`${rosto}<div><b>${f?f.t:'Ainda não.'}</b>${w}</div>`;
  $('acoes').innerHTML=`<button class="main" id="segue">${!o.ok?'Tentar de novo':lance&&(!rod||nv()===3)?'Próxima pergunta':!rod?'Ir para o treino':rod.i<rod.l.length-1?'Próximo lance':'Ver o resultado'}</button>${ouvir}${rod&&!o.ok?`<a class="btn" href="#aula-${N}">Ver a aula deste lance</a>`:''}`;fala(ligaOuvir(w,lance?V+1+i:o.ok?V+5:V+6,f),true);
  $('segue').onclick=()=>{!o.ok?decidir(n,true,nv()===1?[...fora,i]:[]):lance&&(!rod||nv()===3)?decidir(1):rod?segue():treinar()};$('segue').focus({preventScroll:true});
  if(innerWidth<=760)$('acoes').scrollIntoView({block:'end',behavior:calmo.matches?'auto':'smooth'})};
 $('tela').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>escolhe(+b.dataset.o))}

// Rodada de 5 lances: 3 da posição, 1 da segunda posição e 1 de leitura geral, na dificuldade da categoria.
const daPos=p=>{const P=POSICOES[p],n=nv(),m=P.mais.filter(x=>NIVEL[x]<=n);return n===1?[...P.a.slice(0,3),...m]:n===2?[...P.a,...m]:[...P.a.slice(2),...LEITURA[p]]};
const segunda=()=>sal.p2&&sal.p2!==sal.pos?sal.p2:SEGUNDA[sal.pos];
function sorteia(){const l=[],visto=n=>sal.h?.[n]?.v||0,tira=(T,q)=>{const c=T.filter(n=>!l.includes(n)).map(n=>[visto(n)+Math.random()*.9,n]).sort((a,b)=>a[0]-b[0]).slice(0,q).map(x=>x[1]);l.push(...c)};
 tira(daPos(sal.pos),3);tira(daPos(gratis()?sal.pos:segunda()),1);
 const g=Object.keys(NIVEL).map(Number).filter(n=>nv()===1?NIVEL[n]===1:nv()===2?NIVEL[n]===2:TAT.includes(n)&&NIVEL[n]>=2);tira(g,1);return l}
const guardaRod=()=>{sal.rod=rod&&{l:rod.l,i:rod.i,r:rod.r};grava()};
function jogar(){const g=sal.rod;rod=g&&g.i<g.l?.length&&g.l.every(n=>AULAS[n-1])?{l:g.l,i:g.i,r:g.r||[]}:{l:sorteia(),i:0,r:[]};lanca()}
function lanca(){if(acabou())return pausa();guardaRod();N=rod.l[rod.i];L=AULAS[N-1];q.eu=L.eu;carregaVoz(N);const p=Object.keys(POSICOES).find(k=>POSICOES[k].a.includes(N));
 $('tit').textContent=`Lance ${rod.i+1} de ${rod.l.length}: ${p?POSICOES[p].n:L.t}`;$('leg').textContent=LEG;decidir(0);scrollTo(0,0)}
const bolas=()=>`<div class="bolas" role="img" aria-label="${rod.r.filter(Boolean).length} de ${rod.l.length} acertos de primeira">${rod.l.map((_,i)=>`<svg viewBox="-.6 -.6 1.2 1.2" class="${rod.r[i]?'':'off'}">${bolinha}</svg>`).join('')}</div>`;
function segue(){rod.i++;if(rod.i<rod.l.length)return lanca();const c=rod.r.filter(Boolean).length,f=c===rod.l.length?leo(33):leo(32),b=bolas(),t=rod.l.length;rod=null;sal.rod=null;grava();vez++;cala();$('fases').hidden=true;$('tit').textContent='Rodada completa';
 $('corpo').innerHTML=`<div class="fim"><div><h2>${f.t}</h2>${b}<p>Você acertou <b>${c} de ${t}</b> de primeira. Agora você tem <b>${sal.pt||0} pontos</b>.</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div><div class="row"><button class="main" id="mais">Jogar mais ${t}</button><a class="btn" href="#inicio">Voltar ao início</a></div><p style="margin-top:18px">${leo(37).t}</p>`;
 $('mais').onclick=jogar;$('mais').focus({preventScroll:true});scrollTo(0,0);fala([f,leo(37)],true)}
// Fim das jogadas grátis do dia: sem preço e sem botão de compra para a criança.
function pausa(){cala();vez++;q.para();const f=leo(36);$('fases').hidden=true;$('tit').textContent='Até amanhã';q.monta('full',estado({g:[10,37]},'g'));$('leg').textContent='';
 $('corpo').innerHTML=`<div class="fim"><div><h2>${f.t}</h2><p style="margin-top:10px">Você já fez as jogadas de hoje. Seus pontos estão guardados. Que tal treinar com a bola?</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div><div class="row"><a class="btn main" href="#inicio">Voltar ao início</a></div>`;fala([f],true)}

async function mostra(a){const eu=vez,esp=ms=>new Promise(r=>setTimeout(r,ms)),jog=a==='jogada',ks=jog?L.ver.slice(1):a.k;
 $('leg').textContent=jog?'Reveja a jogada da aula.':'Assim é o treino. Siga os passos do texto.';
 while(eu===vez){jog?q.monta(L.v,estado(L.ini,L.b)):q.monta('',estado(a.ini,a.b),true,a);await esp(700);
  for(const k of ks){if(eu!==vez)return;if(!await q.vai({m:k.m,b:k.b},calmo.matches?0:(lento?1900:950)))return;await esp(calmo.matches?1600:250)}await esp(600)}}
const prox=()=>{if(!sal.pos)return'<a class="btn main" href="#posicao">Escolher a minha posição</a>';const tat=TAT.includes(N),T=tat?TAT:trilha(),i=T.indexOf(N);return i>=0&&i<T.length-1?`<a class="btn main" href="#aula-${T[i+1]}">${tat?'Próximo treino':'Próxima aula'}</a>`:`<a class="btn main" href="${tat?'#taticas':'#aulas'}">Ver minhas estrelas</a>`};
function treinar(){cala();vez++;fases(2);const a=sal[N]||{},e=1+acertos;sal[N]={e:Math.max(e,a.e||0),t:a.t||0};grava();
 const T=L.tr;$('corpo').innerHTML=`<div class="fim"><div><h2>Aula completa!</h2><div class="big" role="img" aria-label="${e} de 3 estrelas">${tres(e)}</div><p>${e===3?'Você acertou tudo de primeira.':'Acerte as duas perguntas de primeira para ganhar 3 estrelas.'}</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div>
 <h2 style="margin-top:26px;font-size:24px">Agora com a bola: ${T.t}</h2><p style="margin-top:8px">${leo(30,31).t}</p><p style="margin-top:8px"><b>Você precisa de:</b> ${T.m}.</p><ol>${T.p.map(p=>`<li>${p}</li>`).join('')}</ol>
 <div class="row"><button id="fiz">${sal[N].t?'Treino feito':'Fiz o treino'}</button>${prox()}</div><div class="row"><button id="refaz">Refazer a aula</button></div>`;
 $('fiz').disabled=!!sal[N].t;$('fiz').onclick=ev=>{sal[N].t=1;grava();ev.target.textContent='Treino feito';ev.target.disabled=true;fala([leo(29)],true)};
 fala(e===3?[leo(34),leo(27)]:[leo(27),leo(28)],true);$('refaz').onclick=()=>ver(0);scrollTo(0,0);mostra(T.a)}

function cartao(n,i){const A=AULAS[n-1],e=sal[n]?.e||0,s=A.q.ini?estado(A.q.ini,A.q.b):quadros(A)[A.q.volta];
 return`<a href="#aula-${n}"><svg viewBox="${VB[A.v]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fixa(A.v,s)}</svg><div><b>${i===undefined?'':i+1+'. '}${A.t}</b><small>${A.s}</small><span class="stars" role="img" aria-label="${e} de 3 estrelas">${tres(e)}</span></div></a>`}
function lista(){const P=POSICOES[sal.pos],T=trilha(),feitas=T.filter(n=>sal[n]?.e),est=T.reduce((a,n)=>a+(sal[n]?.e||0),0),tr=T.filter(n=>sal[n]?.t).length;
 $('eusou').textContent=`${P.n} ${CATEGORIAS[sal.cat].n}`;$('pts').textContent=`${sal.pt||0} pontos`;$('heroq').parentNode.classList.toggle('inv',sal.pos==='e');const oi=leo(Object.keys(sal.d||{}).length?1:0);$('resumo').textContent=`${oi.t} ${FOCO[nv()]}`;if(novo){novo=false;fala([leo(4),oi],true)}$('jog').textContent=sal.rod?`Continuar a rodada (lance ${sal.rod.i+1} de ${sal.rod.l.length})`:'Jogar 5 lances';
 $('tlista').textContent=`As 5 aulas ${P.de}`;
 $('placar').innerHTML=`<b>${est} de ${3*T.length}</b> estrelas, <b>${tr} de ${T.length}</b> treinos com bola${guarda?'':'. Este navegador não deixa guardar o progresso: anote o seu código no fim da página.'}`;
 const p=T.find(n=>!sal[n]?.e)||T[0];$('cont').href='#aula-'+p;$('cont').textContent=feitas.length===T.length?'Rever a aula 1':feitas.length?`Continuar na aula ${T.indexOf(p)+1}`:'Começar a aula 1';
 $('lista').innerHTML=P.a.map(cartao).join('');$('lista2').innerHTML=P.mais.map((n,i)=>cartao(n,i+P.a.length)).join('');
 const et=TAT.reduce((a,n)=>a+(sal[n]?.e||0),0);$('placar2').innerHTML=`<b>${et} de ${3*TAT.length}</b> estrelas`;
 const gr=f=>TATICAS.map(g=>({n:g.n,a:g.a.filter(f)})).filter(g=>g.a.length).map(g=>`<h3>${g.n}</h3><div class="list">${g.a.map(n=>cartao(n)).join('')}</div>`).join(''),dif=gr(n=>NIVEL[n]>nv());$('ltat').innerHTML=gr(n=>NIVEL[n]<=nv())+(dif?`<details><summary>Treinos mais difíceis, para quando você quiser um desafio</summary>${dif}</details>`:'');$('craques').hidden=sal.ref===0;
 $('mapa').innerHTML=chao+P.pontos.map(([[x,y]],i)=>`<g transform="translate(${x} ${y})"><circle r="1.25" fill="#ffc91f" stroke="#1b1c20" stroke-width=".14"/><text y=".55" text-anchor="middle" font-size="1.6" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${i+1}</text></g>`).join('');
 $('pontos').innerHTML=P.pontos.map(([,t,x])=>`<li><b>${t}</b>${x}</li>`).join('');
 $('idolos').innerHTML=P.idolos.map(o=>`<article><h3>${o.n}</h3><p><b>${o.q}</b></p><p>${o.f}</p><p>${o.o}</p><p class="busca">Procure com um adulto: “${o.b}”</p></article>`).join('')}

const AULA_DEMO=4;
const LUGAR={g:[10,37],f:[10,29],e:[3.6,20],d:[16.4,20],p:[10,8]};
let novo=false,passo=0;
const ref=k=>sal.ref===0?'':`<span>Craque para observar: ${POSICOES[k].idolos.map(o=>o.n).join(' e ')}</span>`;
function escolha(){const cat=!sal.cat||passo===1,s=sal.sug||{};$('ops').className=cat?'cats':'';
 $('pergunta').textContent=cat?'Qual é a sua categoria?':'Qual é a sua posição?';$('expl').textContent=cat?'Não sabe? Escolha pela sua idade. Dá para trocar depois.':'Escolha e receba aulas de futsal só para ela. Dá para trocar depois, sem perder pontos.';
 $('ops').innerHTML=cat?Object.entries(CATEGORIAS).map(([k,c])=>`<button data-cat="${k}"${k===String(sal.cat||s.cat)?' aria-current="true"':''}><b>${c.n}</b><span>${c.i}${s.cat===k?'. Sugestão da família':''}</span></button>`).join(''):Object.entries(POSICOES).map(([k,P])=>`<button data-pos="${k}"${k===(sal.pos||s.pos)?' aria-current="true"':''}><b>${P.n}</b><span>${P.r}${s.pos===k?'. Sugestão da família':''}</span>${ref(k)}</button>`).join('');
 $('campo').innerHTML=chao+Object.entries(LUGAR).map(([k,[x,y]],n)=>`<g class="${cat?'':'pin'}"${cat?'':` data-pos="${k}"`} transform="translate(${x} ${y})"><circle r="3" fill="transparent"/><g transform="scale(1.5)">${boneco(k,n)}</g><text y="3.1" font-size="1.5" font-weight="800" text-anchor="middle" fill="#fff" stroke="#15161a" stroke-width=".35" paint-order="stroke" font-family="Rubik,sans-serif">${POSICOES[k].n}</text></g>`).join('');
 $('voltar').hidden=!sal.pos||!sal.cat;$('conhecer').hidden=cat;$('recat').hidden=cat;$('recat').onclick=()=>{passo=1;escolha()};
 $('escolha').querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{sal.cat=b.dataset.cat;sal.rod=null;grava();passo=0;if(sal.pos&&location.hash==='#categoria')return location.hash='#ajustes';if(location.hash==='#categoria')history.replaceState(null,'','#posicao');escolha();scrollTo(0,0);fala([leo(3)],true)});
 $('escolha').querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{sal.pos=b.dataset.pos;if(sal.p2===sal.pos)delete sal.p2;sal.rod=null;grava();novo=true;if(location.hash==='#inicio')rota();else location.hash='#inicio'})}

// Ajustes da criança
const liga=(id,v,f)=>{$(id).checked=v;$(id).onchange=e=>{f(e.target.checked);grava()}};
function ajustes(){$('acat').textContent=CATEGORIAS[sal.cat].n;$('apos').textContent=POSICOES[sal.pos].n;$('p2').innerHTML=Object.entries(POSICOES).filter(([k])=>k!==sal.pos).map(([k,P])=>`<option value="${k}"${k===segunda()?' selected':''}>${P.n}</option>`).join('');$('p2').onchange=e=>{sal.p2=e.target.value;sal.rod=null;grava()};
 liga('avoz',vozLiga(),v=>{sal.voz=v?1:0;cala()});liga('adev',!!sal.dev,v=>{sal.dev=v?1:0});liga('aref',sal.ref!==0,v=>{sal.ref=v?1:0});$('prova').onclick=()=>fala([leo(0)])}

// Área do responsável: abre com uma conta, para a criança não chegar aos preços sem querer.
let adulto=false;const rs=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const planos=()=>{const a=PLANOS.mes*12;return`<div class="planos"><article><h3>Grátis</h3><p class="preco">R$ 0</p><p>${GRATIS} jogadas por dia, em 1 posição.</p></article><article><h3>Craque Mensal</h3><p class="preco">${rs(PLANOS.mes)}<small> por mês</small></p><p>Jogadas sem limite, todas as posições.</p></article><article class="top1"><b class="selo">Melhor escolha, economize ${Math.floor((1-PLANOS.ano/a)*100)}%</b><h3>Craque Anual</h3><p class="preco">${rs(PLANOS.ano)}<small> por ano</small></p><p>${PLANOS.dias} dias grátis antes da primeira cobrança. Em 12 meses, o plano mensal soma ${rs(a)}.</p></article></div><p>${VENDA?'A assinatura é feita e cancelada pela loja do seu celular.':'<b>A venda ainda não abriu.</b> Nesta versão de teste, tudo está liberado e nada é cobrado. Quando abrir, a compra e o cancelamento serão feitos pela loja do seu celular.'}</p>`};
const barra=(n,c,v)=>`<div class="barra"><span>${n}</span><i><b style="width:${v?Math.round(c/v*100):0}%"></b></i><span>${v?`${c} de ${v}`:'Ainda não jogou'}</span></div>`;
function relatorio(){const h=sal.h||{},A=AULAS.map((_,i)=>i+1),f=A.filter(n=>sal[n]?.e).length,t=A.filter(n=>sal[n]?.t).length,j=A.reduce((a,n)=>a+(h[n]?.v||0),0),c=A.reduce((a,n)=>a+(h[n]?.c||0),0);
 const sem=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);const z=x=>String(x).padStart(2,'0');return sal.d?.[`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`]}).filter(Boolean).length,um=s=>[...s].filter(x=>x==='1').length;
 $('rel').innerHTML=`<div class="nums"><p><b>${f} de ${AULAS.length}</b>aulas completas</p><p><b>${t} de ${AULAS.length}</b>treinos com bola</p><p><b>${c} de ${j}</b>lances certos de primeira</p><p><b>${sem} de 7</b>últimos dias com jogo</p></div>
 <h3>Acertos de primeira por tipo de decisão</h3>${DECISOES.map(d=>barra(d.n,d.a.reduce((a,n)=>a+(h[n]?.c||0),0),d.a.reduce((a,n)=>a+(h[n]?.v||0),0))).join('')}
 <h3>Evolução por posição</h3>${Object.entries(POSICOES).filter(([k])=>sal.s?.[k]).map(([k,P])=>{const s=sal.s[k],u=s.slice(-10),a=s.slice(-20,-10);return barra(P.n,um(u),u.length)+`<p class="nota">${a.length<10?'A comparação aparece depois de 20 lances nesta posição.':`Últimos 10 lances: ${um(u)} certos. Os 10 anteriores: ${um(a)}.`}</p>`}).join('')||'<p>Aparece depois do primeiro lance.</p>'}`}
function pais(){$('porta').hidden=adulto;$('dentro').hidden=!adulto;if(!adulto){const a=6+Math.floor(Math.random()*4),b=12+Math.floor(Math.random()*7);$('conta').textContent=`Quanto é ${a} × ${b}?`;$('resp').value='';$('msgporta').textContent='';$('fporta').onsubmit=e=>{e.preventDefault();if(+$('resp').value===a*b){adulto=true;pais()}else{$('msgporta').textContent='Não é esse número. Tente de novo.'}};return}
 relatorio();$('planos').innerHTML=planos();$('cod').textContent=sal.pos?faz():'';$('blococod').hidden=!sal.pos;$('codpos').textContent=sal.pos?POSICOES[sal.pos].n:'';
 const s=sal.sug||{},op=(o,v)=>`<option value="">Sem sugestão</option>`+Object.entries(o).map(([k,x])=>`<option value="${k}"${k===v?' selected':''}>${x.n}</option>`).join('');$('scat').innerHTML=op(CATEGORIAS,s.cat);$('spos').innerHTML=op(POSICOES,s.pos);
 $('scat').onchange=$('spos').onchange=()=>{sal.sug={cat:$('scat').value||undefined,pos:$('spos').value||undefined};grava();$('msgsug').textContent=sal.pos&&sal.cat?'Sugestão guardada. Ela aparece quando a criança for trocar, e quem decide é ela.':'Sugestão guardada. Agora entregue o celular para a criança escolher.'};
 $('ctg').hidden=VENDA;liga('tg',!!sal.tg,v=>{sal.tg=v?1:0})}

// Página para apresentar o app aos pais, com um lance para jogar.
function conheca(){const P=Object.values(POSICOES);$('numeros').innerHTML=[[AULAS.length,'jogadas animadas'],[AULAS.length*2,'perguntas'],[P[0].a.length,'situações só de cada posição'],[AULAS.length,'treinos com bola']].map(([n,t])=>`<p><b>${n}</b>${t}</p>`).join('');$('planos2').innerHTML=planos();demo()}
const dq=new Quadra($('demoq'));let dem=0;
async function demo(){const eu=++dem,A=AULAS[AULA_DEMO-1],esp=ms=>new Promise(r=>setTimeout(r,ms)),P=A.q,s=P.ini?estado(P.ini,P.b):quadros(A)[P.volta];dq.eu=A.eu;$('demo').innerHTML=`<p class="txt" style="min-height:0">Olhe a jogada. Ela vai parar na hora da decisão.</p>`;
 dq.monta(A.v,estado(A.ini,A.b));if(!P.ini)for(const k of A.ver.slice(1,P.volta+1)){await esp(500);if(eu!==dem)return;if(!await dq.vai({m:k.m,b:k.b},1200))return}
 if(eu!==dem)return;dq.monta(A.v,s);dq.marca(P);$('demo').innerHTML=`<p class="txt" style="min-height:0;font-weight:700">${P.x}</p><div class="op">${P.o.map((o,i)=>`<button data-d="${i}"><i>${'ABC'[i]}</i><span>${o.t}</span></button>`).join('')}</div><div class="res" aria-live="polite"></div>`;
 let foi=false;$('demo').querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{if(foi)return;foi=true;const o=P.o[+b.dataset.d];b.classList.add(o.ok?'certo':'errado');$('demo').querySelectorAll('[data-d]').forEach(x=>{x.disabled=x!==b});for(const k of o.go||[])if(!await dq.vai(k,1300))break;if(eu!==dem)return;
  const r=$('demo').querySelector('.res');r.className='res '+(o.ok?'certo':'errado');r.innerHTML=`${rosto}<div><b>${o.ok?LEO[10]:LEO[16]}</b>${o.w}<br><button id="dnovo" style="margin-top:12px">Jogar de novo</button></div>`;$('dnovo').onclick=demo})}

async function vitrine(){const eu=++laco,A=AULAS[POSICOES[sal.pos].a[2]-1],esp=ms=>new Promise(r=>setTimeout(r,ms));
 const abre=()=>{hq.monta(A.v,estado(A.ini,A.b),false);hq.marca({foco:A.eu})};abre();if(calmo.matches)return;
 while(eu===laco){abre();await esp(700);for(const k of A.ver.slice(1)){if(eu!==laco)return;await hq.vai({m:k.m,b:k.b,foco:A.eu},1500);await esp(450)}await esp(900)}}

function rota(){cala();vez++;dem++;dq.para();q.para();laco++;hq.para();const h=location.hash,m=/^#aula-(\d+)$/.exec(h),n=m&&+m[1];let t='home';
 if(n>=1&&n<=AULAS.length)t='tela';else if(h==='#pais'||h==='#conheca'||h==='#entrar')t=h==='#conheca'?'conheca':'pais';else if(!sal.cat||!sal.pos||h==='#posicao'||h==='#categoria')t='escolha';else if(h==='#ajustes')t='ajustes';else if(h==='#jogar')t='jogar';
 for(const x of['home','tela','escolha','ajustes','pais','conheca'])$(x).hidden=x!==(t==='jogar'?'tela':t);N=0;scrollTo(0,0);if(VOZLEO.length)pega('leo').catch(()=>{});
 if(t==='tela'){rod=null;N=n;L=AULAS[n-1];q.eu=L.eu;const i=sal.pos?trilha().indexOf(n):-1;$('tit').textContent=(i<0?'':`${i+1}. `)+L.t;$('volta').href=TAT.includes(n)?'#taticas':'#aulas';$('volta').textContent=TAT.includes(n)?'Treinos':'Aulas';if(acabou())return pausa();carregaVoz(n);ver(0)}
 else if(t==='jogar'){$('volta').href='#inicio';$('volta').textContent='Início';jogar()}
 else{rod=null;if(t==='escolha'){passo=h==='#categoria'?1:0;escolha()}else if(t==='ajustes')ajustes();else if(t==='pais')pais();else if(t==='conheca')conheca();else{lista();vitrine();if(h==='#aulas')$('placar').scrollIntoView();if(h==='#taticas')$('taticas').scrollIntoView()}}}
let certeza=false;$('zera').onclick=e=>{if(!certeza){certeza=true;e.target.textContent='Toque de novo para apagar tudo';setTimeout(()=>{if(certeza){certeza=false;e.target.textContent='Apagar o progresso'}},5000);return}sal={pos:sal.pos,cat:sal.cat,sug:sal.sug,voz:sal.voz,dev:sal.dev,ref:sal.ref,p2:sal.p2,tg:sal.tg,assina:sal.assina};grava();certeza=false;e.target.textContent='Progresso apagado';pais()};
const copia=async(t,b,ok)=>{const v=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent=ok}catch{b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent=v,2500)};
$('copcod').onclick=e=>copia(faz(),e.target,'Código copiado');
$('fcod').onsubmit=e=>{e.preventDefault();const r=le($('meucod').value),m=$('msgcod');if(!r){m.textContent='Esse código não confere. Olhe letra por letra e tente de novo.';return}
 r.r.forEach(x=>{const a=sal[x.n]||{};if(x.e||x.t||a.e)sal[x.n]={e:Math.max(x.e,a.e||0),t:x.t||a.t?1:0}});sal.pos=r.pos;sal.rod=null;grava();pais();$('meucod').value='';m.textContent=`Pronto! Suas estrelas de ${POSICOES[r.pos].n.toLowerCase()} estão aqui.`};
$('copprob').onclick=e=>copia(`Problema no Lê o Lance\nO que aconteceu: \nPosição: ${sal.pos?POSICOES[sal.pos].n:'não escolhida'}\nCategoria: ${CATEGORIAS[sal.cat]?.n||'não escolhida'}\nAula: ${N||'início'}\nTela: ${innerWidth}x${innerHeight}\nNavegador: ${navigator.userAgent}\nErros: ${erros.join(' | ')||'nenhum registrado'}`,e.target,'Copiado. Cole na conversa');
$('recar').onclick=()=>location.reload();
if('serviceWorker'in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js').catch(()=>{});
grava();addEventListener('hashchange',rota);rota();
}
