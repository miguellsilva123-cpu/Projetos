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
// Na quadra inteira os jogadores são desenhados maiores, para dar para ver no celular.
const TAM={full:1.4,atk:1.15,def:1.15};
const fixa=(v,s)=>chao+Object.keys(s.p).map((i,n)=>{const[x,y]=s.p[i];return`<g transform="translate(${x} ${y}) scale(${TAM[v]})">${boneco(i,n)}</g>`}).join('')+`<g transform="translate(${onde(s)}) scale(${TAM[v]})">${bolinha}</g>`;

class Quadra{
 constructor(svg){this.s=svg;this.n=0}
 monta(v,s,rot=true,tr){this.para();this.k=tr?1:TAM[v];this.fs=tr?.92:v==='full'?1.4:1.05;this.s.setAttribute('viewBox',tr?'0 0 14 14':VB[v]);
  const nomes=tr?{f:'Você',g:'Você',d:'Colega',e:'Colega'}:{...NOME,...(this.eu?{[this.eu]:'Você'}:{})};
  this.s.innerHTML=(tr?quintal(tr):chao)+`<g class="z"></g><g class="l" fill="none" stroke-width=".2" stroke-linecap="round"></g>`+Object.keys(s.p).map((i,n)=>boneco(i,n)).join('')+bolinha+`<g class="n" font-size="${this.fs}" font-weight="700" text-anchor="middle" fill="#fff" stroke="#15161a" stroke-width=".22" paint-order="stroke" font-family="Rubik,sans-serif"></g><g class="o"></g>`;
  this.e={};this.s.querySelectorAll('.j').forEach(g=>this.e[g.dataset.i]=g);
  this.bola=this.s.querySelector('.bola');if(tr&&tr.sem)this.bola.style.display='none';this.rot=rot;
  if(rot)this.g('n').innerHTML=Object.keys(s.p).filter(i=>nomes[i]).map(i=>`<text data-i="${i}">${nomes[i]}</text>`).join('');
  this.poe(s)}
 g(c){return this.s.querySelector('g.'+c)}
 poe(s,bola){this.st=s;const b=bola||onde(s);
  for(const i in s.p){const[x,y]=s.p[i];this.e[i].setAttribute('transform',`translate(${x} ${y})`);
   const dx=b[0]-x,dy=b[1]-y,a=Math.hypot(dx,dy)<1.4?(nosso(i)?0:180):Math.atan2(dx,-dy)*180/Math.PI;this.e[i].querySelector('.c').setAttribute('transform',`rotate(${a}) scale(${this.k})`)}
  this.s.querySelectorAll('.n text').forEach(t=>{const[x,y]=s.p[t.dataset.i];t.setAttribute('x',Math.min(18.8,Math.max(1.2,x)));t.setAttribute('y',y+this.k+this.fs*.86)});
  this.bola.setAttribute('transform',`translate(${b}) scale(${this.k})`)}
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
const nv=()=>CATEGORIAS[sal.cat]?.nv||3;
const trilha=()=>[...POSICOES[sal.pos].a,...POSICOES[sal.pos].mais];
// Código para levar o progresso a outro aparelho. O atual começa com L e leva posição, categoria, pontos, estrelas e treinos de todas as aulas.
const conf=(s,m=3)=>[...s].reduce((a,c,i)=>(a+parseInt(c,36)*(i*(m-2)+m))%36,7).toString(36);
const PO='gfdep',CA=Object.keys(CATEGORIAS);
const COD=[...TAT].sort((a,b)=>a-b);
const est=n=>{const a=sal[n];return a?.e?1+(a.e-1)*2+(a.t?1:0):0};
const faz=()=>{let v=0n;for(let n=AULAS.length;n>0;n--)v=v*7n+BigInt(est(n));v=((v*1048576n+BigInt(Math.min(sal.pt||0,1048575)))*11n+BigInt(CA.indexOf(sal.cat)+1))*6n+BigInt(PO.indexOf(sal.pos)+1);const s=v.toString(36);return('L'+s+conf(s)+conf(s,5)).toUpperCase().replace(/(.{5})(?=.)/g,'$1-')};
const le=t=>{const s=t.toLowerCase().replace(/[^a-z0-9]/g,'');if(s[0]==='l')return leNovo(s.slice(1));if(s.length<3||s.length>24||conf(s.slice(0,-1))!==s.slice(-1))return null;
 // código antigo: só estrelas e treinos de uma posição e dos táticos
 const pos=PO[s[0]-1];if(!pos)return null;const T=[...POSICOES[pos].a,...POSICOES[pos].mais,...COD.filter(n=>n<59)];
 let v=[...s.slice(1,-1)].reduce((a,c)=>a*36n+BigInt(parseInt(c,36)),0n);if(v>=8n**BigInt(T.length))return null;return{pos,r:T.map(n=>{const d=Number(v%8n);v/=8n;return{n,e:d&3,t:d>>2}})}};
const leNovo=s=>{const c=s.slice(0,-2);if(!c||s.length>60||conf(c)+conf(c,5)!==s.slice(-2))return null;let v=[...c].reduce((a,x)=>a*36n+BigInt(parseInt(x,36)),0n);const tira=m=>{const d=Number(v%BigInt(m));v/=BigInt(m);return d};
 const pos=PO[tira(6)-1],cat=CA[tira(11)-1],pt=tira(1048576),r=AULAS.map((_,i)=>{const d=tira(7);return{n:i+1,e:d?1+(d-1>>1):0,t:d?d-1&1:0}});return v||!pos?null:{pos,cat,pt,r}};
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
// Se o arquivo não carregar, o botão mostra "Sem som agora" e a aula segue por escrito.
// Toca só depois de um toque na tela e respeita o botão de silencioso (iPhone com iOS 16.4 ou mais novo).
const som=new Audio(),pegos=new Map();let fv=0;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch{}
const vozLiga=()=>sal.voz===1;
const marcas=n=>n==='leo'?VOZLEO:n==='curtos'?VOZCURTA:VOZES[n-1];
const pega=n=>{if(!pegos.has(n)){const p=fetch(`voz/${n}.mp3`).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b.slice(0,b.size,'audio/mpeg')));pegos.set(n,p);p.catch(()=>pegos.delete(n))}return pegos.get(n)};
const carregaVoz=n=>{for(const[k,p]of pegos)if(k!=='leo'&&k!=='curtos'&&k!==n){pegos.delete(k);p.then(u=>{if(som.src!==u)URL.revokeObjectURL(u)},()=>{})}if(marcas(n)?.length)pega(n).catch(()=>{});if(VOZLEO.length)pega('leo').catch(()=>{});if(nv()===1&&VOZCURTA['1.v0'])pega('curtos').catch(()=>{})};
const botao=t=>{for(const i of['ouve','prova'])if($(i))$(i).textContent=t||(i==='ouve'?'Ouvir':'Ouvir o Léo')};
const cala=()=>{fv++;som.pause();botao()};
// Cada parte: n = arquivo, i = número da fala, t = texto. "sozinho" é quando o Léo fala sem a criança tocar em Ouvir.
const fala=async(ps,sozinho)=>{cala();const eu=fv;if(sozinho&&!vozLiga())return;botao('Parar');for(const p of ps){if(eu!==fv)return;
  try{const c=marcas(p.n)?.[p.i];if(!c)throw 0;const u=await pega(p.n);if(eu!==fv)return;if(som.src!==u)som.src=u;som.defaultPlaybackRate=som.playbackRate=sal.dev?.8:1;som.currentTime=c[0];await som.play();
   while(eu===fv&&!som.paused&&som.currentTime<c[1]-.02)await new Promise(r=>setTimeout(r,Math.min(200,Math.max(12,(c[1]-som.currentTime)*900))));if(eu===fv)som.pause()}
  catch{if(eu!==fv)return;botao(sozinho?'':'Sem som agora');return}}if(eu===fv)botao()};
const toque=ps=>$('ouve')?.textContent==='Parar'||$('prova')?.textContent==='Parar'?cala():fala(ps);
const sorteio={};const leo=(de,ate=de)=>{let i;do i=de+Math.floor(Math.random()*(ate-de+1));while(ate>de&&i===sorteio[de]);sorteio[de]=i;return{n:'leo',i,t:LEO[i]}};
const ouvir='<button id="ouve">Ouvir</button>';
// Sub-8 e Sub-9 recebem o texto curto, quando existe.
const parte=(k,t,i)=>{const c=N+'.'+k;return nv()===1&&CURTOS[c]?{n:'curtos',i:c,t:CURTOS[c]}:{n:N,i,t}};
const ligaOuvir=(p,antes)=>{const ps=[...(antes?[antes]:[]),p];if($('ouve')){$('ouve').hidden=!marcas(p.n)?.[p.i];$('ouve').onclick=()=>toque(ps)}return ps};

// Registro das decisões: conta só a primeira resposta de cada lance.
const hoje=()=>{const d=new Date(),z=x=>String(x).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`};
const posDa=n=>Object.keys(POSICOES).find(k=>POSICOES[k].a.includes(n))||sal.pos;
const registra=(n,ok)=>{const h=(sal.h??={})[n]??={v:0,c:0};h.v++;h.c+=ok?1:0;const D=sal.d??={},x=D[hoje()]??={j:0,a:0};x.j++;x.a+=ok?1:0;for(const k of Object.keys(D).sort().slice(0,-60))delete D[k];
 const p=posDa(n);if(p){const S=sal.s??={};S[p]=((S[p]||'')+(ok?1:0)).slice(-40)}sal.pt=(sal.pt||0)+(ok?10:5);grava()};
// Limite do plano grátis: só vale com a venda aberta ou no teste ligado pelo responsável.
const gratis=()=>VENDA?!sal.assina:!!sal.tg;
const acabou=()=>gratis()&&(sal.d?.[hoje()]?.j||0)>=GRATIS;

const LEG='Laranja é o seu time. Linha amarela: passe. Linha branca: corrida.';
function ver(i,anima=true){cala();vez++;$('leg').textContent=LEG;$('fases').hidden=false;fases(0);const k=L.ver[i],qs=quadros(L),fx=parte('v'+i,k.x,i);
 $('corpo').innerHTML=`<div class="fala">${rosto}<p class="txt" aria-live="polite">${fx.t}</p></div><div class="row"><button id="ant" ${i?'':'disabled'}>Voltar</button><button class="main" id="prox">${i<L.ver.length-1?'Próximo':'Minha vez'}</button></div><div class="row"><button id="rep">Repetir</button><button id="len" aria-pressed="${lento}">${lento?'Velocidade normal':'Câmera lenta'}</button>${ouvir}</div><p style="margin-top:14px;color:var(--soft);font-size:15px">Passo ${i+1} de ${L.ver.length}</p>`;
 const toca=()=>{q.monta(L.v,qs[Math.max(0,i-1)]);i?q.vai(k,lento?2800:1400):q.marca(k)};
 if(anima)toca();else{q.monta(L.v,qs[i]);q.marca(k)}
 $('ant').onclick=()=>{ver(i-1,false);$('prox').focus()};
 $('prox').onclick=()=>{i<L.ver.length-1?ver(i+1):decidir(0);($('prox')||$('corpo').querySelector('button')).focus({preventScroll:true})};
 $('rep').onclick=toca;$('len').onclick=e=>{lento=!lento;try{localStorage.setItem('leojogo-lento',lento?'1':'0')}catch{};e.target.setAttribute('aria-pressed',lento);e.target.textContent=lento?'Velocidade normal':'Câmera lenta';toca()};fala(ligaOuvir(fx,i?null:leo(21,22)),true)}

let acertos=0,tentou=false,rod=null;
function decidir(n,denovo,fora=[]){cala();vez++;$('fases').hidden=!!rod;fases(1);const lance=n===0,P=lance?L.q:L.r,fp=parte(lance?'q':'r',P.x,lance?L.ver.length:L.ver.length+4);
 if(!denovo){tentou=false;if(lance)acertos=0}
 if(lance){const s=P.ini?estado(P.ini,P.b):quadros(L)[P.volta];q.monta(L.v,s);q.marca(P);
  q.g('o').innerHTML=P.o.map((o,i)=>{if(!o.a||fora.includes(i))return'';const no=typeof o.a==='string',[x,y]=no?s.p[o.a]:o.a,d=L.v==='full'?2.1:1.5;
   return`<g class="pin" data-o="${i}"><circle cx="${x}" cy="${y}" r="1.7" fill="transparent"/><g transform="translate(${no?x+(x>18.2?-d:d):x} ${no?y-1.2:y})"><g transform="scale(${L.v==='full'?1.4:1})"><circle r=".95" fill="#ffc91f" stroke="#1b1c20" stroke-width=".12"/><text y=".4" text-anchor="middle" font-size="1.15" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${'ABC'[i]}</text></g></g></g>`}).join('')}
 else{q.g('o').innerHTML=''}
 const chama=denovo?null:rod&&lance?(rod.i===0?leo(5,9):rod.i===rod.l.length-1?leo(26):leo(25)):lance?leo(23):null;
 $('corpo').innerHTML=`${chama?`<div class="fala chama">${rosto}<p class="txt">${chama.t}</p></div>`:''}<p class="txt" style="min-height:0;font-weight:700">${fp.t}</p><div class="op">${P.o.map((o,i)=>`<button data-o="${i}"${fora.includes(i)?' disabled':''}><i>${'ABC'[i]}</i><span>${o.t}</span></button>`).join('')}</div><div class="res" aria-live="polite"></div><div class="row" id="acoes">${ouvir}</div>`;
 const V=L.ver.length;fala(ligaOuvir(fp,chama),true);
 let foi=false;const minha=vez;
 const escolhe=async i=>{if(foi||fora.includes(i))return;foi=true;cala();const o=P.o[i],bs=$('corpo').querySelectorAll('.op button');
  bs.forEach((b,j)=>{b.disabled=j!==i});bs[i].classList.add(o.ok?'certo':'errado');q.g('o').innerHTML='';
  if(innerWidth<=760&&lance&&o.go)$('q').scrollIntoView({block:'start',behavior:calmo.matches?'auto':'smooth'});
  if(lance&&!tentou)registra(N,!!o.ok);if(o.ok&&!tentou){acertos++;if(rod&&lance)rod.r[rod.i]=1}if(!o.ok)tentou=true;
  if(lance)for(const k of o.go||[])if(!await q.vai(k,lento?2600:1300))break;
  if(minha!==vez)return;
  const f=lance||o.ok?(o.ok?leo(10,15):leo(16,20)):null,fw=lance?parte('w'+i,o.w,V+1+i):o.ok?parte('rw',P.w,V+5):{n:N,i:V+6,t:'Pense no que você viu na aula e tente de novo.'},w=fw.t,r=$('corpo').querySelector('.res');
  r.className='res '+(o.ok?'certo':'errado');r.innerHTML=`${rosto}<div><b>${f?f.t:'Ainda não.'}</b>${w}</div>`;
  $('acoes').innerHTML=`<button class="main" id="segue">${!o.ok?'Tentar de novo':lance&&(!rod||nv()>=4)?'Próxima pergunta':!rod?'Ir para o treino':rod.i<rod.l.length-1?'Próximo lance':'Ver o resultado'}</button>${ouvir}${rod&&!o.ok?`<a class="btn" href="#aula-${N}">Ver a aula deste lance</a>`:''}`;fala(ligaOuvir(fw,f),true);
  $('segue').onclick=()=>{!o.ok?decidir(n,true,nv()===1?[...fora,i]:[]):lance&&(!rod||nv()>=4)?decidir(1):rod?segue():treinar()};$('segue').focus({preventScroll:true});
  if(innerWidth<=760)$('acoes').scrollIntoView({block:'end',behavior:calmo.matches?'auto':'smooth'})};
 $('tela').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>escolhe(+b.dataset.o))}

// Rodada de 5 lances: 3 da posição, 1 da segunda posição e 1 de leitura geral, na dificuldade da categoria.
const daPos=p=>{const P=POSICOES[p],n=nv(),m=P.mais.filter(x=>NIVEL[x]<=n);const t=LEITURA[p].filter(x=>NIVEL[x]<=n);return n===1?[...P.a.slice(0,3),...m]:n===2?[...P.a,...m]:n===3?[...P.a,...m,...t]:n===4?[...P.a.slice(2),...t]:[...P.a.slice(3),...t]};
const segunda=()=>sal.p2&&sal.p2!==sal.pos?sal.p2:SEGUNDA[sal.pos];
function sorteia(){const l=[],visto=n=>sal.h?.[n]?.v||0,tira=(T,q)=>{const c=T.filter(n=>!l.includes(n)).map(n=>[visto(n)+Math.random()*.9,n]).sort((a,b)=>a[0]-b[0]).slice(0,q).map(x=>x[1]);l.push(...c)};
 tira(daPos(sal.pos),3);tira(daPos(gratis()?sal.pos:segunda()),1);
 const g=Object.keys(NIVEL).map(Number).filter(n=>NIVEL[n]===nv()||nv()>3&&NIVEL[n]===nv()-1);tira(g,1);return l}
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
function treinar(){cala();vez++;$('fases').hidden=false;fases(2);const a=sal[N]||{},agora=1+acertos,e=Math.max(agora,a.e||0),vira=a.e&&a.e<3&&e===3;sal[N]={...a,e,t:a.t||0};if(vira)sal[N].v=1;grava();
 const T=L.tr;$('corpo').innerHTML=`<div class="fim"><div><h2>${vira?'Virada!':'Aula completa!'}</h2><div class="big" role="img" aria-label="${e} de 3 estrelas">${tres(e)}</div>${sal[N].v?selo:''}<p>${vira?'Você refez, acertou e recuperou a terceira estrela.':e===3?'As 3 estrelas são suas.':'Refaça as perguntas e acerte as duas para ganhar a terceira estrela.'}</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div>${e<3?'<div class="row"><button class="main" id="recup">Recuperar a estrela</button></div>':''}
 <h2 style="margin-top:26px;font-size:24px">Agora com a bola: ${T.t}</h2><p style="margin-top:8px"><b>Você precisa de:</b> ${T.m}.</p><div id="pre"></div>
 <div class="row">${prox()}<button id="refaz">Refazer a aula</button></div>`;
 if($('recup'))$('recup').onclick=()=>decidir(0);$('refaz').onclick=()=>ver(0);preparo();fala(e===3?[leo(34),leo(27)]:[leo(27)],true);scrollTo(0,0);mostra(T.a)}
const selo='<span class="selo">Virada</span>';
// Antes de treinar: a lista de segurança. O treino só abre com tudo marcado.
const LISTA=['Espaço plano, livre e longe da rua','Calçado firme e amarrado','Água por perto','Um adulto sabe que vou treinar e está por perto'];
function preparo(){if(sal.dor){$('pre').innerHTML='<p class="aviso"><b>Hoje é dia de descansar.</b> Você avisou que sentiu dor. Peça para um adulto liberar o treino na área do responsável.</p>';return}
 const[aq,b,m,p]=CARGA[nv()];$('pre').innerHTML=`<h3 class="h3">Antes de começar, confira</h3><div class="lista">${LISTA.map((t,i)=>`<label><input type="checkbox" class="ck" id="ck${i}"><span>${t}</span></label>`).join('')}</div><p class="nota">Tempo para ${CATEGORIAS[sal.cat]?.n||'a sua idade'}: ${aq} min de aquecimento e ${b} blocos de ${m} min, com pausa de ${p} min.</p><div class="row"><button class="main" id="comeca" disabled>${sal[N].t?'Treinar de novo':'Começar o treino'}</button></div>`;
 const c=[...$('pre').querySelectorAll('input')];c.forEach(x=>x.onchange=()=>{$('comeca').disabled=!c.every(y=>y.checked)});$('comeca').onclick=()=>corre()}
const AQUECE=['Ande e depois corra bem leve.','Gire os tornozelos e o quadril para os dois lados.','Troque passes fracos ou conduza a bola devagar.'];
function corre(){const[aq,b,m,p]=CARGA[nv()],et=[{n:'Aquecimento',s:aq*60,l:AQUECE}];for(let i=1;i<=b;i++){et.push({n:`Bloco ${i} de ${b}`,s:m*60,l:L.tr.p});if(i<b)et.push({n:'Pausa',s:p*60,l:['Beba água.','Respire e descanse as pernas.','Está com dor ou tontura? Toque em Senti dor.']})}etapa(et,0)}
function etapa(et,i,resta){cala();vez++;const eu=vez,k=et[i],fim=Date.now()+(resta??k.s)*1000,ult=i===et.length-1,falta=()=>Math.max(0,Math.ceil((fim-Date.now())/1000));
 $('corpo').innerHTML=`<p class="nota" style="margin:0">Etapa ${i+1} de ${et.length}</p><h2>${k.n}</h2><p class="tempo" id="tempo" role="timer"></p><ol>${k.l.map(x=>`<li>${x}</li>`).join('')}</ol><div class="row"><button class="main" id="pxe">${ult?'Terminar o treino':'Próxima etapa'}</button><button id="para">Parar</button></div><div class="row"><button class="dor" id="dor">Senti dor</button></div>`;
 const bate=()=>{if(eu!==vez)return;const f=falta();$('tempo').textContent=f?`${Math.floor(f/60)}:${String(f%60).padStart(2,'0')}`:'Tempo!';if(f)setTimeout(bate,250)};bate();
 $('pxe').onclick=()=>ult?fechaTreino():etapa(et,i+1);$('para').onclick=()=>{const f=falta();vez++;$('corpo').innerHTML='<h2>Treino parado</h2><p style="margin-top:10px">Parar também é treinar bem. Descanse e beba água.</p><div class="row"><button class="main" id="cont2">Continuar</button><button id="sai">Encerrar por hoje</button></div><div class="row"><button class="dor" id="dor">Senti dor</button></div>';$('cont2').onclick=()=>etapa(et,i,f);$('sai').onclick=()=>treinoFora();$('dor').onclick=doeu};
 $('dor').onclick=doeu;scrollTo(0,0);if(k.n!=='Pausa'&&k.n!=='Aquecimento')mostra(L.tr.a)}
const treinoFora=()=>{location.hash=TAT.includes(N)?'#taticas':'#aulas'};
function fechaTreino(){cala();vez++;sal[N].t=1;grava();const f=leo(29);$('corpo').innerHTML=`<div class="fim"><div><h2>${f.t}</h2><p style="margin-top:10px">Agora ande devagar por um minuto e beba água.</p></div><img src="img/mascote.webp" width="555" height="900" alt=""></div><div class="row">${prox()}</div>`;scrollTo(0,0);fala([f],true)}
function doeu(){cala();vez++;sal.dor=hoje();grava();$('corpo').innerHTML='<div class="aviso" role="alert"><h2>Pare agora e chame um adulto</h2><p style="margin-top:10px">Mostre onde dói. Não tente continuar. O treino de hoje acabou.</p></div><div class="row"><a class="btn" href="#inicio">Um adulto já está comigo</a></div>';scrollTo(0,0)}

function cartao(n,i){const A=AULAS[n-1],e=sal[n]?.e||0,s=A.q.ini?estado(A.q.ini,A.q.b):quadros(A)[A.q.volta];
 return`<a href="#aula-${n}"><svg viewBox="${VB[A.v]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${fixa(A.v,s)}</svg><div><b>${i===undefined?'':i+1+'. '}${A.t}</b><small>${A.s}</small><span class="stars" role="img" aria-label="${e} de 3 estrelas">${tres(e)}${sal[n]?.v?selo:''}</span></div></a>`}
function lista(){const P=POSICOES[sal.pos],T=trilha(),feitas=T.filter(n=>sal[n]?.e),est=T.reduce((a,n)=>a+(sal[n]?.e||0),0),tr=T.filter(n=>sal[n]?.t).length;
 $('eusou').textContent=`${P.n} ${CATEGORIAS[sal.cat].n}`;$('pts').textContent=`${sal.pt||0} pontos`;$('heroq').parentNode.classList.toggle('inv',sal.pos==='e');const oi=leo(Object.keys(sal.d||{}).length?1:0);$('resumo').textContent=`${oi.t} Nível ${nv()} de 5. ${FOCO[nv()]}`;if(novo){novo=false;fala([leo(4),oi],true)}$('jog').textContent=sal.rod?`Continuar a rodada (lance ${sal.rod.i+1} de ${sal.rod.l.length})`:'Jogar 5 lances';
 $('tlista').textContent=`As 5 aulas ${P.de}`;
 $('placar').innerHTML=`<b>${est} de ${3*T.length}</b> estrelas, <b>${tr} de ${T.length}</b> treinos com bola${guarda?'':'. Este navegador não deixa guardar o progresso. Peça para um adulto anotar o código na área do responsável.'}`;
 const p=T.find(n=>!sal[n]?.e)||T[0];$('cont').href='#aula-'+p;$('cont').textContent=feitas.length===T.length?'Rever a aula 1':feitas.length?`Continuar na aula ${T.indexOf(p)+1}`:'Começar a aula 1';
 $('lista').innerHTML=P.a.map(cartao).join('');$('lista2').innerHTML=P.mais.map((n,i)=>cartao(n,i+P.a.length)).join('');
 const et=TAT.reduce((a,n)=>a+(sal[n]?.e||0),0);$('placar2').innerHTML=`<b>${et} de ${3*TAT.length}</b> estrelas`;
 const gr=f=>TATICAS.map(g=>({n:g.n,a:g.a.filter(f)})).filter(g=>g.a.length).map(g=>`<h3>${g.n}</h3><div class="list">${g.a.map(n=>cartao(n)).join('')}</div>`).join(''),dif=gr(n=>NIVEL[n]>nv());$('ltat').innerHTML=gr(n=>NIVEL[n]<=nv())+(dif?`<details><summary>Treinos mais difíceis, para quando você quiser um desafio</summary>${dif}</details>`:'');$('craques').hidden=sal.ref!==1;
 $('mapa').innerHTML=chao+P.pontos.map(([[x,y]],i)=>`<g transform="translate(${x} ${y})"><circle r="1.25" fill="#ffc91f" stroke="#1b1c20" stroke-width=".14"/><text y=".55" text-anchor="middle" font-size="1.6" font-weight="800" font-family="Rubik,sans-serif" fill="#1b1c20">${i+1}</text></g>`).join('');
 $('pontos').innerHTML=P.pontos.map(([,t,x])=>`<li><b>${t}</b>${x}</li>`).join('');
 $('idolos').innerHTML=P.idolos.map(o=>`<article><h3>${o.n}</h3><p><b>${o.q}</b></p><p>${o.f} <small>Fonte: ${o.s}.</small></p><p>${o.o}</p><p class="busca">Procure com um adulto: “${o.b}”</p></article>`).join('')}

const AULA_DEMO=4;
const LUGAR={g:[10,37],f:[10,29],e:[3.6,20],d:[16.4,20],p:[10,8]};
let novo=false,passo=0;
function escolha(){const cat=!sal.cat||passo===1,s=sal.sug||{};$('ops').className=cat?'cats':'';
 $('pergunta').textContent=cat?'Qual é a sua categoria?':'Qual é a sua posição?';$('expl').textContent=cat?'Procure o ano em que você nasceu. Se o seu time usa outra categoria, escolha a do time.':'Escolha e receba aulas de futsal só para ela. Dá para trocar depois, sem perder pontos.';
 $('ops').innerHTML=cat?Object.entries(CATEGORIAS).map(([k,c])=>`<button data-cat="${k}"${k===String(sal.cat||s.cat)?' aria-current="true"':''}><b>${c.n}</b><span>${nasceu(k)}${s.cat===k?'. Sugestão da família':''}</span></button>`).join(''):Object.entries(POSICOES).map(([k,P])=>`<button data-pos="${k}"${k===(sal.pos||s.pos)?' aria-current="true"':''}><b>${P.n}</b><span>${P.r}${s.pos===k?'. Sugestão da família':''}</span></button>`).join('');
 $('campo').innerHTML=chao+Object.entries(LUGAR).map(([k,[x,y]],n)=>`<g class="${cat?'':'pin'}"${cat?'':` data-pos="${k}"`} transform="translate(${x} ${y})"><circle r="3" fill="transparent"/><g transform="scale(1.5)">${boneco(k,n)}</g><text y="3.1" font-size="1.5" font-weight="800" text-anchor="middle" fill="#fff" stroke="#15161a" stroke-width=".35" paint-order="stroke" font-family="Rubik,sans-serif">${POSICOES[k].n}</text></g>`).join('');
 $('voltar').hidden=!sal.pos||!sal.cat;$('conhecer').hidden=cat;$('recat').hidden=cat;$('recat').onclick=()=>{passo=1;escolha()};
 $('escolha').querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{sal.cat=b.dataset.cat;sal.rod=null;grava();passo=0;if(sal.pos&&location.hash==='#categoria')return location.hash='#ajustes';if(location.hash==='#categoria')history.replaceState(null,'','#posicao');escolha();scrollTo(0,0);fala([leo(3)],true)});
 $('escolha').querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{sal.pos=b.dataset.pos;if(sal.p2===sal.pos)delete sal.p2;sal.rod=null;grava();novo=true;if(location.hash==='#inicio')rota();else location.hash='#inicio'})}

// Ajustes da criança
const liga=(id,v,f)=>{$(id).checked=v;$(id).onchange=e=>{f(e.target.checked);grava()}};
function ajustes(){$('acat').textContent=CATEGORIAS[sal.cat].n;$('apos').textContent=POSICOES[sal.pos].n;$('p2').innerHTML=Object.entries(POSICOES).filter(([k])=>k!==sal.pos).map(([k,P])=>`<option value="${k}"${k===segunda()?' selected':''}>${P.n}</option>`).join('');$('p2').onchange=e=>{sal.p2=e.target.value;sal.rod=null;grava()};
 liga('avoz',vozLiga(),v=>{sal.voz=v?1:0;cala()});liga('adev',!!sal.dev,v=>{sal.dev=v?1:0});$('prova').hidden=!VOZLEO.length;$('prova').onclick=()=>toque([leo(0)]);$('fonte').value=String(sal.fz||1);$('fonte').onchange=e=>{sal.fz=+e.target.value;grava();letra()}}
const letra=()=>document.documentElement.style.setProperty('--fz',[1,1.15,1.3].includes(sal.fz)?sal.fz:1);letra();

// Área do responsável: abre com um PIN de 6 números, criado por um adulto. Fica só neste aparelho, embaralhado.
const PK='leojogo-pin';let pin={};try{pin=JSON.parse(localStorage.getItem(PK)||'{}')||{}}catch{}
const gpin=p=>{pin=p;try{localStorage.setItem(PK,JSON.stringify(p))}catch{}};
const cifra=async(p,s)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s+p)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const hora=t=>new Date(t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function porta(){const cria=!pin.h||pin.nv&&Date.now()>=pin.nv;$('tporta').textContent=cria?'Crie o PIN do responsável':'Só para adultos';$('conta').textContent=cria?'PIN com 6 números':'Digite o PIN';$('xporta').textContent=cria?'Só um adulto deve fazer isto. O PIN protege os planos, os nomes de jogadores e o botão de apagar.':'';
 $('lresp2').hidden=!cria;$('bporta').textContent=cria?'Criar PIN':'Entrar';$('esqueci').hidden=cria;$('resp').value=$('resp2').value='';const m=$('msgporta');m.textContent=!cria&&pin.nv?`Você poderá criar um PIN novo a partir de ${hora(pin.nv)}.`:'';
 $('esqueci').onclick=()=>{if(!pin.nv)gpin({...pin,nv:Date.now()+864e5});porta()};
 $('fporta').onsubmit=async e=>{e.preventDefault();const v=$('resp').value;if(!/^\d{6}$/.test(v)){m.textContent='O PIN tem 6 números.';return}
  if(cria){if(/^(\d)\1+$/.test(v)||'01234567890'.includes(v)||'09876543210'.includes(v)){m.textContent='Esse PIN é fácil de adivinhar. Escolha outro.';return}if(v!==$('resp2').value){m.textContent='Os dois números estão diferentes.';return}const s=String(crypto.getRandomValues(new Uint32Array(2)));gpin({s,h:await cifra(v,s)});adulto=true;return pais()}
  if(pin.ate>Date.now()){m.textContent=`Muitas tentativas. Espere até ${hora(pin.ate)}.`;return}
  if(await cifra(v,pin.s)===pin.h){gpin({s:pin.s,h:pin.h});adulto=true;return pais()}
  const n=(pin.n||0)+1;gpin({...pin,n:n%5,ate:n%5?0:Date.now()+3e5});$('resp').value='';m.textContent=n%5?`PIN errado. Restam ${5-n%5} tentativas.`:'Muitas tentativas. Espere 5 minutos.'}}
let adulto=false;const rs=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const planos=()=>{const a=PLANOS.mes*12;return`<div class="planos"><article><h3>Grátis</h3><p class="preco">R$ 0</p><p>${GRATIS} jogadas por dia, em 1 posição.</p></article><article><h3>Craque Mensal</h3><p class="preco">${rs(PLANOS.mes)}<small> por mês</small></p><p>Jogadas sem limite, todas as posições.</p></article><article class="top1"><b class="selo">Melhor escolha, economize ${Math.floor((1-PLANOS.ano/a)*100)}%</b><h3>Craque Anual</h3><p class="preco">${rs(PLANOS.ano)}<small> por ano</small></p><p>${PLANOS.dias} dias grátis antes da primeira cobrança. Em 12 meses, o plano mensal soma ${rs(a)}.</p></article></div><p>${VENDA?'A assinatura é feita e cancelada pela loja do seu celular.':'<b>A venda ainda não abriu.</b> Nesta versão de teste, tudo está liberado e nada é cobrado. Quando abrir, a compra e o cancelamento serão feitos pela loja do seu celular.'}</p>`};
const barra=(n,c,v)=>`<div class="barra"><span>${n}</span><i><b style="width:${v?Math.round(c/v*100):0}%"></b></i><span>${v?`${c} de ${v}`:'Ainda não jogou'}</span></div>`;
function relatorio(){const h=sal.h||{},A=AULAS.map((_,i)=>i+1),f=A.filter(n=>sal[n]?.e).length,t=A.filter(n=>sal[n]?.t).length,j=A.reduce((a,n)=>a+(h[n]?.v||0),0),c=A.reduce((a,n)=>a+(h[n]?.c||0),0);
 const sem=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-i);const z=x=>String(x).padStart(2,'0');return sal.d?.[`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`]}).filter(Boolean).length,um=s=>[...s].filter(x=>x==='1').length;
 $('rel').innerHTML=`<div class="nums"><p><b>${f} de ${AULAS.length}</b>aulas completas</p><p><b>${t} de ${AULAS.length}</b>treinos com bola</p><p><b>${c} de ${j}</b>lances certos de primeira</p><p><b>${sem} de 7</b>últimos dias com jogo</p></div>
 <h3>Acertos de primeira por tipo de decisão</h3>${DECISOES.map(d=>barra(d.n,d.a.reduce((a,n)=>a+(h[n]?.c||0),0),d.a.reduce((a,n)=>a+(h[n]?.v||0),0))).join('')}
 <h3>Evolução por posição</h3>${Object.entries(POSICOES).filter(([k])=>sal.s?.[k]).map(([k,P])=>{const s=sal.s[k],u=s.slice(-10),a=s.slice(-20,-10);return barra(P.n,um(u),u.length)+`<p class="nota">${a.length<10?'A comparação aparece depois de 20 lances nesta posição.':`Últimos 10 lances: ${um(u)} certos. Os 10 anteriores: ${um(a)}.`}</p>`}).join('')||'<p>Aparece depois do primeiro lance.</p>'}`}
function pais(){$('porta').hidden=adulto;$('dentro').hidden=!adulto;if(!adulto)return porta();
 relatorio();$('planos').innerHTML=planos();$('cod').textContent=sal.pos?faz():'';$('blococod').hidden=!sal.pos;
 $('adoeu').hidden=!sal.dor;if(sal.dor){$('tdor').textContent=`Em ${sal.dor.split('-').reverse().join('/')}, a criança avisou que sentiu dor durante o treino. Converse com ela. Se a dor continuar, procure um médico.`;$('ldor').onclick=()=>{delete sal.dor;grava();pais()}}
 liga('aref',sal.ref===1,v=>{sal.ref=v?1:0});$('zera').value='';$('bzera').disabled=true;$('zera').oninput=e=>{$('bzera').disabled=e.target.value.trim().toUpperCase()!=='APAGAR'};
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

function rota(){if(location.hash!=='#pais')adulto=false;cala();vez++;dem++;dq.para();q.para();laco++;hq.para();const h=location.hash,m=/^#aula-(\d+)$/.exec(h),n=m&&+m[1];let t='home';
 if(n>=1&&n<=AULAS.length)t='tela';else if(h==='#pais'||h==='#conheca'||h==='#entrar')t=h==='#conheca'?'conheca':'pais';else if(!sal.cat||!sal.pos||h==='#posicao'||h==='#categoria')t='escolha';else if(h==='#ajustes')t='ajustes';else if(h==='#jogar')t='jogar';
 for(const x of['home','tela','escolha','ajustes','pais','conheca'])$(x).hidden=x!==(t==='jogar'?'tela':t);N=0;scrollTo(0,0);if(VOZLEO.length)pega('leo').catch(()=>{});
 if(t==='tela'){rod=null;N=n;L=AULAS[n-1];q.eu=L.eu;const i=sal.pos?trilha().indexOf(n):-1;$('tit').textContent=(i<0?'':`${i+1}. `)+L.t;$('volta').href=TAT.includes(n)?'#taticas':'#aulas';$('volta').textContent=TAT.includes(n)?'Treinos':'Aulas';if(acabou())return pausa();carregaVoz(n);ver(0)}
 else if(t==='jogar'){$('volta').href='#inicio';$('volta').textContent='Início';jogar()}
 else{rod=null;if(t==='escolha'){passo=h==='#categoria'?1:0;escolha()}else if(t==='ajustes')ajustes();else if(t==='pais')pais();else if(t==='conheca')conheca();else{lista();vitrine();if(h==='#aulas')$('placar').scrollIntoView();if(h==='#taticas')$('taticas').scrollIntoView()}}}
$('fzera').onsubmit=e=>{e.preventDefault();if($('zera').value.trim().toUpperCase()!=='APAGAR')return;const g={};for(const k of['pos','cat','sug','voz','dev','ref','p2','tg','assina','fz','dor'])if(sal[k]!==undefined)g[k]=sal[k];sal=g;grava();pais();$('msgzera').textContent='Progresso apagado.'};
const copia=async(t,b,ok)=>{const v=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent=ok}catch{b.textContent='Não deu para copiar'}setTimeout(()=>b.textContent=v,2500)};
$('copcod').onclick=e=>copia(faz(),e.target,'Código copiado');
$('fcod').onsubmit=e=>{e.preventDefault();const r=le($('meucod').value),m=$('msgcod');if(!r){m.textContent='Esse código não confere. Olhe letra por letra e tente de novo.';return}
 r.r.forEach(x=>{const a=sal[x.n]||{};if(x.e||x.t||a.e)sal[x.n]={...a,e:Math.max(x.e,a.e||0),t:x.t||a.t?1:0}});sal.pos=r.pos;if(r.cat)sal.cat=r.cat;if(r.pt)sal.pt=Math.max(r.pt,sal.pt||0);sal.rod=null;grava();pais();$('meucod').value='';m.textContent=`Pronto! O progresso está aqui: ${POSICOES[r.pos].n}${r.cat?`, ${CATEGORIAS[r.cat].n}, ${sal.pt||0} pontos`:''}.`};
$('copprob').onclick=e=>copia(`Problema no Lê o Lance\nO que aconteceu: \nPosição: ${sal.pos?POSICOES[sal.pos].n:'não escolhida'}\nCategoria: ${CATEGORIAS[sal.cat]?.n||'não escolhida'}\nAula: ${N||'início'}\nTela: ${innerWidth}x${innerHeight}\nNavegador: ${navigator.userAgent}\nErros: ${erros.join(' | ')||'nenhum registrado'}`,e.target,'Copiado. Cole na conversa');
$('recar').onclick=()=>location.reload();
if('serviceWorker'in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('sw.js').catch(()=>{});
grava();addEventListener('hashchange',rota);rota();
}
