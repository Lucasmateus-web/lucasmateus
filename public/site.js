/* FluxCode: entrada, busca de serviços, projetos, currículo e contato */
{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.documentElement,lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const SAI='cubic-bezier(.23,1,.32,1)',VAI='cubic-bezier(.77,0,.175,1)';
const zap=m=>`https://wa.me/5581999828308?text=${encodeURIComponent(m)}`;

/* título: quebra nas linhas certas para cada largura */
if(calmo)raiz.classList.add('calmo');
const mq=matchMedia('(max-width:860px)'),fino=matchMedia('(max-width:600px)');

/* ---------- vídeos só tocam à vista; no celular entra a gravação vertical ---------- */
if(fino.matches)$$('[data-capa]').forEach(v=>v.poster='img/ct-cel-hd.webp');
const vio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&!calmo&&!window.PARADO?e.target.play().catch(()=>{}):e.target.pause()));$$('video:not([data-trailer])').forEach(v=>vio.observe(v));

/* ---------- trailer do VYRO ----------
   Começa sem som quando aparece. Com som ligado toca do início e para no fim. */
const TRL=$$('[data-trailer]').map(v=>{const c=v.closest('.filme,.caso'),b=n=>$(`[data-${n}]`,c),t={v,ve:false,q:calmo?false:null},som=b('som'),tocar=b('tocar'),cheia=b('cheia');if(fino.matches)v.poster='img/vyro-trailer-cel.webp';
 const diz=()=>{som.textContent=v.muted?'Ativar som':'Tirar som';tocar.textContent=!v.paused?'Pausar':v.ended?'Ver de novo':'Assistir'};for(const e of['play','pause','ended','volumechange'])v.addEventListener(e,diz);diz();
 som.onclick=()=>{const liga=v.muted;v.muted=!liga;v.loop=!liga;if(liga){v.currentTime=0;t.q=true;rege()}diz()};
 tocar.onclick=()=>{t.q=v.paused;rege()};v.addEventListener('ended',()=>t.q=false);
 if(!document.fullscreenEnabled&&!v.webkitEnterFullscreen)cheia.hidden=true;cheia.onclick=()=>{const nao=()=>cheia.hidden=true;try{const p=v.requestFullscreen?v.requestFullscreen():v.webkitEnterFullscreen();p?.catch?.(nao)}catch(e){nao()}};
 new IntersectionObserver(e=>{t.ve=e[e.length-1].isIntersecting;rege()},{threshold:.35}).observe(v);return t});
function rege(){const d=$('dialog[open]');TRL.forEach(({v,ve,q})=>{const toca=ve&&(!d||d.contains(v))&&(q??!window.PARADO);if(toca){if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()})}
$$('dialog').forEach(d=>d.addEventListener('close',rege));

/* ---------- campos de traços ---------- */
const campo=new Campo($('#tela-hero'),{abre:!location.hash||location.hash==='#empresa',ouve:$('.heroi .pino'),corte:.6,area:e=>innerHeight<500?[.3,.2,.4,.3]:e?innerHeight<640?[.05,.13,.9,.29]:[.05,.13,.9,.36]:[.025,.12,.95,.46]});
const viva=new Campo($('#tela-viva'),{corte:.62,cel:fino.matches?7:9,ouve:$('#obra'),area:()=>[.035,.12,.93,.42]});viva.alvo('logo',true);
const rodape=new Campo($('#nomao'),{liso:true,base:true,ouve:$('#contato'),area:()=>[.018,0,.97,1]});

/* ---------- artes dos projetos ---------- */
document.fonts.load('600 200px "Host Grotesk"').catch(()=>{}).then(()=>$$('canvas[data-forma]').forEach(c=>new Arte(c)));

/* ---------- menus ---------- */
const topos=$$('.topo'),menu=(t,v)=>{const b=$('.mb',t);t.classList.toggle('aberto',v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');raiz.style.overflow=v?'hidden':''},fechaMenus=()=>topos.forEach(t=>t.classList.contains('aberto')&&menu(t,false));
topos.forEach(t=>$('.mb',t).onclick=()=>menu(t,!t.classList.contains('aberto')));addEventListener('keydown',e=>e.key==='Escape'&&fechaMenus());mq.addEventListener('change',fechaMenus);

/* ---------- dois sites, uma passagem ----------
   A página abre na FluxCode. #portfolio e #empresa trocam de site; o nome de uma seção abre o site em que ela está. */
const VE=$('#v-empresa'),VP=$('#v-portfolio'),porta=$('#porta'),doca=new Porta(porta,$('#tela-porta'));let ponto=null;
const chega=()=>{CENAS.forEach(c=>c.v=null);dispatchEvent(new Event('scroll'))};
const poe=(v,alvo)=>{VE.hidden=v!=='empresa';VP.hidden=v==='empresa';document.title=v==='empresa'?'FluxCode | Sites, aplicativos e sistemas':'Lucas Mateus | Desenvolvedor full stack';const e=alvo&&document.getElementById(alvo);if(e)e.scrollIntoView({behavior:'instant'});else scrollTo({top:0,behavior:'instant'});chega()};
/* onde cada letra do nome vai estar no portfólio, medido sem mostrar a página */
const letras=()=>{const o=VP.style.cssText;VP.style.cssText='position:fixed;inset:0;overflow:hidden;visibility:hidden';VP.hidden=false;const r=$$('.eu [data-peso]').flatMap(e=>{const c=getComputedStyle(e),s=document.createElement('i');s.style.cssText='display:inline-block;width:0;height:0';e.append(s);const y=s.getBoundingClientRect().bottom;s.remove();return[...e.children].map(i=>({l:i.textContent,x:i.getBoundingClientRect().left,y,t:parseFloat(c.fontSize),w:500}))});VP.hidden=true;VP.style.cssText=o;return r};
const rota=primeira=>{if(doca.roda)return;fechaMenus();const h=location.hash.slice(1),alvo=['','entrada','empresa','portfolio'].includes(h)?null:h,e=alvo&&document.getElementById(alvo),v=h==='portfolio'||(e&&VP.contains(e))?'portfolio':'empresa',atual=VE.hidden?'portfolio':'empresa';
 if(primeira){poe(v,alvo);if(v==='portfolio')ondas();return}
 if(v===atual){if(e)e.scrollIntoView({behavior:calmo?'instant':'smooth'});else scrollTo({top:0,behavior:calmo?'instant':'smooth'});return}
 const P=ponto||[innerWidth/2,innerHeight/2];ponto=null;if(calmo||window.PARADO){poe(v,alvo);return}
 const indo=v==='portfolio',l=indo?letras():null;porta.classList.add('on');
 doca.passa(indo?1:0,{x:P[0],y:P[1],letras:l,troca:()=>{poe(v,alvo);if(!indo)campo.alvo('',true)}}).then(()=>{if(!indo)campo.alvo(palavra(pedido||'logo'));return porta.animate({opacity:[1,0]},{duration:indo&&!alvo?180:300,easing:'ease'}).finished}).then(()=>{porta.classList.remove('on');doca.para();if(indo&&!alvo)ondas();
  /* se a pessoa usou voltar no meio do caminho, segue para o destino certo */
  if(location.hash.slice(1)!==h)rota()})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey)return;const h=a.getAttribute('href');if(h.length<2)return;e.preventDefault();const b=a.getBoundingClientRect();ponto=e.detail?[e.clientX,e.clientY]:[b.left+b.width/2,b.top+b.height/2];if(location.hash===h)rota();else location.hash=h});
addEventListener('hashchange',()=>rota());
/* ---------- letras que ganham peso perto do mouse; no toque, uma onda passa por elas ---------- */
const PESOS=$$('[data-peso]').map(e=>{e.innerHTML=[...e.textContent].map(l=>`<i>${l===' '?'&nbsp;':l}</i>`).join('');return{e,l:[...e.children].map(i=>({i,w:500,a:500}))}});
let pesando=false;const pesa=()=>{let v=false;for(const p of PESOS)for(const l of p.l){const d=l.a-l.w;if(Math.abs(d)<1)continue;v=true;l.w+=d*.13;l.i.style.setProperty('--w',l.w.toFixed(0))}pesando=v;if(v)requestAnimationFrame(pesa)};const pedePeso=()=>{if(!pesando&&!calmo){pesando=true;requestAnimationFrame(pesa)}};
const ondas=()=>PESOS.forEach(p=>p.l.forEach((l,k)=>{const n=k+(p.e.previousElementSibling?.matches('.peso')?5:0);setTimeout(()=>{l.a=800;pedePeso()},n*55);setTimeout(()=>{l.a=500;pedePeso()},n*55+420)}));
$$('.eu,.ponte').forEach(z=>{const ps=PESOS.filter(p=>z.contains(p.e));z.addEventListener('pointermove',e=>{ps.forEach(p=>p.l.forEach(l=>{const r=l.i.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),(e.clientY-(r.top+r.height/2))*.8);l.a=300+500*Math.max(0,1-d/(innerWidth*.3))**1.2}));pedePeso()},{passive:true});z.addEventListener('pointerleave',()=>{ps.forEach(p=>p.l.forEach(l=>l.a=500));pedePeso()})});

/* ---------- serviços: nome, resumo, para quem serve, o que inclui, palavras da busca ---------- */
const SERV=[
 ['Site de empresa','Site institucional com serviços, trabalhos realizados e contato direto pelo WhatsApp.','Inclui design das páginas, organização dos textos, versão para celular e publicação.',['Desenho das páginas','Textos organizados com você','Versão para celular','Contato direto pelo WhatsApp'],'site pagina empresa institucional portfolio escritorio clinica advogado restaurante igreja landing web google blog curriculo'],
 ['Página de vendas','Página única para um produto, curso ou evento, com botão de compra ou de contato.','Inclui roteiro, design, desenvolvimento e medição de visitas e cliques.',['Roteiro da página','Desenho e desenvolvimento','Botão de compra ou de contato','Medição de visitas e cliques'],'venda vendas vender loja produto catalogo cardapio curso evento lancamento ecommerce pedido comercio delivery anuncio'],
 ['Aplicativo','Aplicativo para iPhone e Android, com login e banco de dados.','Inclui design das telas, desenvolvimento e preparação para a App Store e o Google Play.',['Desenho das telas','Contas e login','Banco de dados','Preparação para as lojas'],'app aplicativo celular iphone android mobile play store rede social fitness treino saude agenda'],
 ['Dashboard','Painel de indicadores montado a partir das planilhas e dos dados que a empresa já usa.','Inclui organização dos dados, definição dos indicadores e filtros por período e área.',['Organização das planilhas','Indicadores escolhidos com você','Filtros por período e área','Atualização dos dados'],'dashboard painel dados numeros grafico indicador relatorio excel planilha power bi kpi metricas financeiro compras'],
 ['Automação','Integração entre e-mail, planilhas e sistemas para reduzir tarefas manuais.','Inclui levantamento da tarefa atual, avisos por e-mail ou mensagem e registro das execuções.',['Mapa da tarefa atual','Integração entre os programas','Avisos por e-mail ou mensagem','Registro do que foi feito'],'automacao automatizar robo bot tarefa repetida python integracao whatsapp atendimento planilha email'],
 ['Sistema web','Sistema com login para controlar cadastros, documentos e aprovações.','Inclui controle de acesso, acompanhamento por etapa e relatórios.',['Acesso por login','Cadastros e documentos','Etapas e aprovações','Relatórios'],'sistema portal cadastro cliente fornecedor documento login gestao controle estoque banco crm erp processo'],
 ['Design de interface','Telas de sites e aplicativos desenhadas no Figma, prontas para o desenvolvimento.','Inclui análise das telas atuais, protótipo navegável e guia de cores, textos e componentes.',['Análise das telas atuais','Desenho no Figma','Protótipo navegável','Guia de cores, textos e componentes'],'design interface ui ux tela figma logo marca identidade visual layout redesenho arte cor'],
 ['Protótipo','Versão navegável do produto para testar com clientes antes do desenvolvimento completo.','Inclui definição das funções principais, telas, navegação e lista das próximas etapas.',['Recorte do essencial','Telas e navegação','Versão que abre no navegador','Lista do que vem depois'],'ia inteligencia artificial vibe coding prototipo mvp ideia teste startup rapido validar chat']];
const lista=$('#lista');
lista.innerHTML=SERV.map(([n,r,p,inc],i)=>`<li><h3><button type="button" class="cab" id="s${i}" aria-expanded="false" aria-controls="d${i}">${n}</button></h3><div class="dobra" id="d${i}" role="region" aria-labelledby="s${i}"><div><p>${r} <span>${p}</span></p><a class="bt" href="#contato" data-pede="Quero falar sobre: ${n}.">Falar sobre este serviço</a></div></div></li>`).join('');
/* cada serviço tem uma prova ao lado. No computador a rolagem passa de um para o outro; no celular a prova entra no item aberto. */
const itens=[...lista.children],prova=$('#prova'),dms=[...prova.children],cs=$('#servicos');let aberto=-1;
const abre=i=>{if(i===aberto)return;const antes=dms[aberto];aberto=i;itens.forEach((l,k)=>{const on=k===i;l.classList.toggle('on',on);$('.cab',l).setAttribute('aria-expanded',on)});
 dms.forEach(d=>d.classList.remove('foi','on'));antes?.classList.add('foi');const d=dms[i];if(!d)return;dms.forEach(x=>x.inert=x!==d);void d.offsetWidth;d.classList.add('on');setTimeout(()=>antes?.classList.remove('foi'),calmo?0:640);if(mq.matches)$('.dobra>div',itens[i]).prepend(prova);PROVA[i]?.()};
const vaiServ=i=>{if(mq.matches||calmo){abre(i);return}const b=cs.getBoundingClientRect();scrollTo({top:scrollY+b.top-68+(b.height-innerHeight+68)*(i+.5)/8,behavior:'smooth'})};
const pintaServ=p=>{if(!mq.matches)abre(Math.min(7,p*8|0))};
const poeProva=()=>{if(mq.matches){const l=itens[Math.max(0,aberto)];$('.dobra>div',l).prepend(prova)}else $('.pino',cs).append(prova)};
itens.forEach((l,i)=>$('.cab',l).onclick=()=>{if(mq.matches&&i===aberto){abre(-1);return}vaiServ(i)});
const PROVA={3:()=>graf(1),4:()=>roda()};
{const v=$('#vagas'),t=$('#total'),[a,b]=$$('.qt button'),R=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}),bt=$('#reserva');let n=1;const m=()=>{v.textContent=n;t.textContent=R.format(n*120);a.disabled=n<2;b.disabled=n>7;bt.textContent='Reservar'};a.onclick=()=>{n=Math.max(1,n-1);m()};b.onclick=()=>{n=Math.min(8,n+1);m()};bt.onclick=()=>bt.textContent=`${n} ${n>1?'vagas escolhidas':'vaga escolhida'} neste exemplo`;m()}
const passo=$('#passo');passo.innerHTML=['Pedido lido no e-mail','Linha nova na planilha','Aviso para o financeiro','Resposta para o cliente'].map(t=>`<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500"/><path pathLength="1" d="m7 12.500 3.500 3.500L17 9"/></svg>${t}</li>`).join('');
let rel=[];const roda=()=>{rel.forEach(clearTimeout);const l=[...passo.children];l.forEach(e=>e.classList.toggle('ok',calmo));if(!calmo)rel=l.map((e,i)=>setTimeout(()=>e.classList.add('ok'),500+i*520))};$('#rodar').onclick=roda;
{const S=['Recebido','Em análise','Aprovado'],f=$('#forn');f.innerHTML=[['Materiais elétricos','Proposta comercial',2],['Estrutura metálica','Documentos da empresa',1],['Transporte de carga','Proposta comercial',0],['Pintura industrial','Visita técnica',0]].map(([a,b,e])=>`<li><div>${a}<small>${b}</small></div><button type="button" data-s="${e}" aria-label="${a}: ${S[e]}. Avançar etapa">${S[e]}</button></li>`).join('');f.onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=(+b.dataset.s+1)%3;b.dataset.s=n;b.textContent=S[n];b.setAttribute('aria-label',`${b.closest('li').firstChild.firstChild.textContent}: ${S[n]}. Avançar etapa`)}}
{const b=$$('#tema button'),i=$$('#tema img');b.forEach((e,k)=>e.onclick=()=>{b.forEach((x,n)=>x.setAttribute('aria-pressed',n===k));i.forEach((x,n)=>x.classList.toggle('on',n===k))})}
{const im=$$('#toque img');let n=0;const m=()=>im.forEach((e,i)=>e.style.transform=`translateX(${i<n?-30:i>n?100:0}%)`);m();$('#toque').onclick=()=>{n=(n+1)%im.length;m()}}

const q=$('#q'),achados=$('#achados'),limpa=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ');
const VAZIAS=new Set('um uma o a os as de da do para pra meu minha que quero preciso com e em no na fazer criar ter meus minhas por the to for my need want an quiero necesito mi el la los las una para hacer'.split(' '));
const MAIS=['website company corporate institutional landing restaurant clinic lawyer sitio empresa negocio','sales sell shop store product course event menu checkout order ventas tienda producto curso evento','mobile phone social fitness health aplicacion movil celular red salud','data chart spreadsheet report metrics analytics finance purchasing datos planilla informe metricas finanzas compras','automate automation robot repetitive task integration tarea repetida automatizar integracion correo','portal customer supplier document management stock inventory booking clientes proveedores documentos gestion inventario','interface screen brand redesign color pantalla marca diseno rediseno interfaz','prototype idea startup test ai quick idea prueba prototipo rapido'];
const IND=SERV.map((s,i)=>({n:limpa(s[0]).split(' ').filter(w=>!VAZIAS.has(w)),k:(s[4]+' '+MAIS[i]).split(' ')}));
const acha=t=>{const ps=limpa(t).split(' ').filter(w=>w.length>1&&!VAZIAS.has(w));return IND.map((s,i)=>{let n=0;for(const p of ps){const g=(l,v)=>l.reduce((m,w)=>Math.max(m,w===p?v:p.length>2&&(w.startsWith(p)||(p.startsWith(w)&&w.length>3))?v*.7:0),0);n+=Math.max(g(s.n,3),g(s.k,2))}return[n,i]}).filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,3).map(a=>a[1])};
const vai=i=>{achados.innerHTML='';pedido='';if(mq.matches||calmo){abre(i);setTimeout(()=>itens[i].scrollIntoView({block:'start',behavior:calmo?'auto':'smooth'}),60)}else vaiServ(i);$('.cab',itens[i]).focus({preventScroll:true})};
const PAL=['site','vendas','aplicativo','dashboard','automação','sistema','design','protótipo'];let pedido='';
const mostra=()=>{const t=q.value.trim();achados.innerHTML='';if(limpa(t).trim().length<2){pedido='';pintaHero();return[]}const r=acha(t);pedido=r.length?PAL[r[0]]:'';pintaHero();
 if(r.length)r.forEach(i=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<strong>${SERV[i][0]}</strong><span>${SERV[i][1]}</span>`;b.onclick=()=>vai(i);achados.append(b)});
 else{const a=document.createElement('a');a.href='#contato';a.dataset.pede=`Procurei por "${t}" e quero saber se vocês fazem.`;a.onclick=()=>setTimeout(()=>achados.innerHTML='');a.innerHTML='<strong>Consultar outro serviço</strong><span>Este serviço não está na lista. Envie sua busca para avaliarmos o projeto.</span>';achados.append(a)}return r};
q.addEventListener('input',mostra);q.addEventListener('focus',()=>q.value&&mostra());
$('#busca').addEventListener('submit',e=>{e.preventDefault();const r=mostra();if(r.length)vai(r[0]);else if(!q.value.trim()){$('#servicos').scrollIntoView({behavior:calmo?'auto':'smooth'})}});
addEventListener('pointerdown',e=>!e.target.closest('#busca')&&(achados.innerHTML=''));$('#busca').addEventListener('keydown',e=>{if(e.key==='Escape'){achados.innerHTML='';q.focus()}});

/* ---------- cenas presas à rolagem ----------
   Cada cena recebe de 0 a 1. O valor persegue a rolagem com um pequeno atraso, o que tira os trancos da roda do mouse. */
const suave=v=>(v=lim(v),v*v*(3-2*v)),mix=(a,b,k)=>a+(b-a)*k,trecho=(p,a,b)=>lim((p-a)/(b-a));
const preso=e=>{const r=e.getBoundingClientRect(),t=e.firstElementChild.offsetHeight;return lim((e.classList.contains('heroi')?0:mq.matches?60:68)-r.top<0?0:((e.classList.contains('heroi')?0:mq.matches?60:68)-r.top)/Math.max(1,r.height-t))};
const passa=e=>{const r=e.getBoundingClientRect();return lim((innerHeight-r.top)/(innerHeight+r.height))};


/* VYRO: começa em uma tela e se afasta até mostrar o aplicativo inteiro */
const cvy=$('#cvy'),grade=$('.grade',cvy),colunas=$$('.col',cvy);
const pintaMuro=p=>{const k=1-(1-lim(p/.72))**2.2,e=fino.matches;grade.style.transform=`scale(${mix(e?1.75:1.9,e?.78:1,k)})`;const h=colunas[0].offsetHeight/3;colunas.forEach((c,i)=>{const d=i-3;c.style.transform=`translate3d(0,${d===0?mix(h*.12,-h*.08,p):(i%2?1:-1)*mix(.42,-.3,p)*h}px,0)`})};

/* planilha que vira gráfico */
const DADOS=[['Usam WhatsApp ou Telegram',79],['Têm site próprio',56],['Usam inteligência artificial',17]],quadro=$('#quadro');
quadro.innerHTML=`<div class="malha"></div><div class="cabe">Situação</div><div class="cabe">Empresas</div>`+DADOS.map((d,i)=>`<div class="br${i===1?' dest':''}"></div><div class="nm">${d[0]}</div><div class="vl">${d[1]}%</div>`).join('');
const malha=$('.malha',quadro),cabe=$$('.cabe',quadro),brs=$$('.br',quadro),nms=$$('.nm',quadro),vls=$$('.vl',quadro);
const pintaDado=p=>{const W=quadro.offsetWidth,H=quadro.offsetHeight,est=W<600,ch=est?46:54,c1=est?W*.66:Math.min(W*.46,520),c2=est?W:c1+Math.min(W*.22,240);
 malha.style.cssText=`width:${c2}px;height:${ch*4+1}px;--ch:${ch}px;--c1:${c1}px;--c2:${c2}px;opacity:${1-trecho(p,.12,.34)}`;
 cabe.forEach((e,i)=>{e.style.transform=`translate(${(i?c1:0)+14}px,${(ch-24)/2}px)`;e.style.opacity=1-trecho(p,.08,.24)});
 const passoY=H/3,alt=Math.max(20,Math.min(passoY-52,130)),esc=est?1.6:2.6,larg=W-(est?76:150);
 DADOS.forEach((d,i)=>{const k=suave(trecho(p,.16+i*.05,.5+i*.05)),b=1-(1-trecho(p,.36+i*.07,.78+i*.07))**3;
  const y0=ch*(i+1)+(ch-25)/2,y1=passoY*i;nms[i].style.transform=`translate(${mix(14,0,k)}px,${mix(y0,y1,k)}px)`;
  const top=y1+34,w=larg*d[1]/100*b;brs[i].style.cssText=`height:${alt}px;transform:translate(0,${top}px) scaleX(${w/W||0})`;
  vls[i].style.transform=`translate(${mix(c1+14,w+(est?10:18),k)}px,${mix(y0,top+alt/2-12,k)}px) scale(${mix(1,esc,k)})`})};

let gp=0,gr=0;const graf=v=>{const de=v&&gp>.9?0:gp,t0=performance.now();$$('#abas button').forEach((b,i)=>b.setAttribute('aria-pressed',i===v));cancelAnimationFrame(gr);if(calmo){pintaDado(gp=v);return}const f=t=>{const k=lim((t-t0)/1500);gp=mix(de,v,k);pintaDado(gp);if(k<1)gr=requestAnimationFrame(f)};gr=requestAnimationFrame(f)};$$('#abas button').forEach((b,i)=>b.onclick=()=>graf(i));

/* do rabisco ao site no ar */
const nasce=$('#processo'),obra=$('#obra'),etapas=$$('#etapas li'),camadas=$$('.camada',obra),tracos=$$('.fioc path',obra);
const pintaNasce=p=>{const q=p*4,n=Math.min(3,q|0),f=q-n;tracos.forEach((e,i)=>e.style.setProperty('--t',suave(trecho(q,-.1+i*.07,.25+i*.07))));
 camadas.forEach((e,i)=>e.style.setProperty('--p',suave(trecho(q,i+.84,i+1.2))));$('.codigo',obra).style.setProperty('--s',trecho(q,2,3.2));$('.regua i',obra).style.setProperty('--f',p);
 etapas.forEach((l,i)=>{const on=i===n;l.classList.toggle('on',on);if(on){const s=n<3?trecho(f,.88,1):0,e=n?1-trecho(f,0,.14):0,d=e-s;l.style.setProperty('--q',(d*Math.abs(d)).toFixed(3));l.style.setProperty('--a',Math.abs(d).toFixed(3))}})};

const tempo=$('#tempo');

/* abertura: a rolagem troca a palavra escrita pelos traços */
const PLV={en:{sites:'sites',site:'website',sistemas:'systems',sistema:'system',vendas:'sales',aplicativo:'app','automação':'automation','protótipo':'prototype'},es:{sites:'sitios',site:'sitio',vendas:'ventas',aplicativo:'aplicación','automação':'automatización',design:'diseño','protótipo':'prototipo'}},palavra=p=>PLV[LING()]?.[p]||p;addEventListener('idioma',()=>pintaHero());
const FALA=['logo','sites','apps','sistemas'];let pHero=0;function pintaHero(p){if(p!==undefined)pHero=p;campo.alvo(palavra(pedido||FALA[Math.min(3,pHero*4.200|0)]))}
const CENAS=[[$('#heroi'),preso,pintaHero],[cvy,preso,pintaMuro],[cs,preso,pintaServ],[nasce,preso,pintaNasce],
 [tempo,e=>lim((innerHeight*.92-e.getBoundingClientRect().top)/(innerHeight*.5)),p=>$$('li',tempo).forEach((l,i)=>l.style.setProperty('--p',1-(1-trecho(p,i*.2,.55+i*.2))**3))]].map(([e,m,f])=>({e,m,f,v:null}));
mq.addEventListener('change',()=>{poeProva();const a=Math.max(0,aberto);aberto=-1;abre(a)});
const cenas=()=>{if(mq.matches){abre(0)}else poeProva();if(calmo){pintaHero(0);pintaMuro(1);abre(0);poeProva();return}
 let vivo=false;const anda=()=>{vivo=false;for(const c of CENAS){if(!c.e.offsetParent&&!c.e.offsetHeight)continue;const a=c.m(c.e),v=c.v===null?a:c.v+(a-c.v)*.16,ok=Math.abs(a-v)<.0004,n=ok?a:v;if(n!==c.v){c.v=n;c.f(n)}if(!ok)vivo=true}if(vivo)requestAnimationFrame(anda)};
 const pede=()=>{if(!vivo){vivo=true;requestAnimationFrame(anda)}};addEventListener('scroll',pede,{passive:true});addEventListener('resize',()=>{CENAS.forEach(c=>c.v=null);pede()});document.fonts?.ready.then(()=>{CENAS.forEach(c=>c.v=null);pede()});pede()};

/* etiqueta que acompanha o mouse sobre um projeto */
if(!calmo&&matchMedia('(hover:hover) and (pointer:fine)').matches){const rot=$('#rot');let x=0,y=0,rx=0,ry=0,on=false,roda=false;
 const segue=()=>{rx+=(x-rx)*.2;ry+=(y-ry)*.2;rot.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;roda=on||Math.abs(x-rx)>.5;if(roda)requestAnimationFrame(segue)};
 $$('button.md').forEach(e=>{e.style.cursor='none';e.addEventListener('pointerenter',v=>{on=true;rx=x=v.clientX;ry=y=v.clientY;rot.style.opacity=1;if(!roda){roda=true;segue()}});e.addEventListener('pointermove',v=>{x=v.clientX;y=v.clientY});const sai=()=>{on=false;rot.style.opacity=0};e.addEventListener('pointerleave',sai);e.addEventListener('click',sai)})}

/* ---------- projetos: a imagem da lista vira a capa do projeto ---------- */
const pecas=$('#pecas'),acaso=(i,s)=>{const x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)};
pecas.innerHTML=Array.from({length:50},(_,i)=>{const c=i%5,l=i/5|0;return`<b style="background-position:${c*25}% ${l*100/9}%;--d:${((9-l)*.07+acaso(i,1)*.14).toFixed(2)}s;--x:${((acaso(i,2)-.5)*70).toFixed()}px;--y:${(-50-acaso(i,3)*90).toFixed()}px${i===0?";border-top-left-radius:20px":i===4?";border-top-right-radius:20px":i===45?";border-bottom-left-radius:20px":i===49?";border-bottom-right-radius:20px":""}"></b>`}).join('');
new IntersectionObserver(e=>e[0].isIntersecting&&pecas.classList.remove('solto'),{threshold:.35,root:$('#caso-vyro')}).observe(pecas);
const troca=(de,para,f)=>{if(calmo||!document.startViewTransition)return f();de.style.viewTransitionName='midia';const t=document.startViewTransition(()=>{de.style.viewTransitionName='';para.style.viewTransitionName='midia';f()});const l=()=>para.style.viewTransitionName='';t.finished.then(l,l)};
let origem=null;
$$('[data-caso]').forEach(b=>b.onclick=()=>{const n=b.dataset.caso,d=$(`#caso-${n}`);origem=b.matches('.md')?b:$('.md',b.closest('.pino,.peca'));troca(origem,$('.capa',d),()=>{d.showModal();d.scrollTop=0;rege();raiz.style.overflow='hidden'})});
$$('.caso').forEach(d=>{const n=d.id.slice(5),fecha=()=>{const f=()=>{d.close();raiz.style.overflow='';if(n==='vyro')pecas.classList.add('solto');origem?.focus({preventScroll:true})};d.scrollTop<innerHeight*.6?troca($('.capa',d),origem,f):calmo||!document.startViewTransition?f():document.startViewTransition(f)};
 $('[data-fecha]',d).onclick=fecha;d.addEventListener('cancel',e=>{e.preventDefault();fecha()})});

/* ---------- currículo ---------- */
const EXP=[['Freelancer','Sites, aplicativos e sistemas','desde 2024'],['Assistente de Compras','Engeman','out. 2025 a abr. 2026'],['Estagiário','Engeman','set. a out. 2025'],['Jovem Aprendiz','Engeman','out. 2023 a mai. 2025']];
const FORM=[['Engenharia de Software','Wyden Unifavip','cursando'],['Análise de Dados','Alura','concluído'],['Design UI/UX','Alura','concluído'],['Fundamentos de Design','Alura','concluído']];
const FER='React, Next.js, TypeScript, Node.js, React Native, Flutter, Python, Pandas, PostgreSQL, Supabase, Power BI, Tailwind, Figma e Docker.';
const dl=l=>l.map(([a,b,c])=>`<div><dt>${a}</dt><dd>${b}, ${c}</dd></div>`).join('');{const M=(a,m)=>((a-2023)*12+m-1)/48*100,T=[['Jovem Aprendiz',M(2023,10),M(2025,6),3],['Freelancer',M(2024,1),100,0],['Estagiário',M(2025,9),M(2025,11),2],['Assistente de Compras',M(2025,10),M(2026,5),1]];
$('#tempo').innerHTML='<h3>Experiência</h3><div class="anos"><span>2023</span><span>2024</span><span>2025</span><span>2026</span></div><ul>'+T.map(([n,a,b,k])=>`<li class="${a>50?'dir':''}${k?'':' livre'}" style="--i:${a}%;--w:${b-a}%"><i></i><div><strong>${n}</strong><br><span>${EXP[k][1]}</span><br><span>${EXP[k][2]}</span></div></li>`).join('')+'</ul>'}$('#form').innerHTML=dl(FORM);
const copia=async(b,t)=>{const a=b.dataset.t||(b.dataset.t=b.id==='copia-cv'?'Copiar currículo':'Copiar');let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}b.textContent=ok?'Copiado':'Não foi possível copiar';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=a,1800)};
$('#copia-cv').onclick=e=>copia(e.currentTarget,`Lucas Mateus\nDesenvolvedor full stack e designer de interfaces\nRecife, Pernambuco\n(81) 9 9982-8308, lucasmateus.dasilva@outlook.com\nlinkedin.com/in/lucas-mateus-b8abaa30b\ngithub.com/Lucasmateus-web\n\nExperiência\n${EXP.map(l=>l.join(', ')).join('\n')}\n\nFormação\n${FORM.map(l=>l.join(', ')).join('\n')}\n\nFerramentas\n${FER}\n\nTrabalhos\nCONS.TREIN, https://constrein.vercel.app\nIkaro Karkachi, https://ikarosolutions.vercel.app\nImovLife, plataforma de imóveis\nFluxCode TV, tela inicial para Smart TVs LG\nPainel de compras\nVYRO, rede social em construção`);
$$('[data-copia]').forEach(b=>b.onclick=()=>copia(b,b.dataset.copia));

/* ---------- ferramentas ligadas aos projetos ---------- */
{const V='VYRO',C='CONS.TREIN',F='FluxCode',I='ImovLife',K='Painel de compras',L=[['React Native',V,'aplicativo para iPhone e Android'],['TypeScript',V,'código do aplicativo'],['Supabase',V,'contas, banco de dados e regras de acesso'],['PostgreSQL',V,'27 tabelas do banco de dados'],['Three.js',C,'letreiro, extintor e fogo em 3D'],['JavaScript',F,'linhas e traços da abertura'],['HTML',F,'estrutura das páginas'],['CSS',F,'visual e adaptação ao celular'],['Figma','','desenho de telas'],['React',I,'busca, anúncios e contas'],['Java',I,'regras do servidor, com Spring Boot'],['Next.js','Ikaro Karkachi','site do engenheiro'],['Node.js',K,'leitura das planilhas e alertas'],['Flutter',''],['Python',''],['Pandas',''],['Power BI','Engeman','dashboards da área de compras'],['Tailwind',I,'visual das telas'],['Docker',I,'ambiente do servidor']];
/* duas esteiras que nunca param, em sentidos opostos. Cada uma tem quatro cópias iguais: ao andar uma cópia inteira, volta ao começo sem emenda.
   Só a primeira cópia entra no teclado e no leitor de tela. */
const IC={'React Native':'react','TypeScript':'typescript','Supabase':'supabase','PostgreSQL':'postgresql','Three.js':'threedotjs','JavaScript':'javascript','Figma':'figma','React':'react','Java':'openjdk','Next.js':'nextdotjs','Node.js':'nodedotjs','Flutter':'flutter','Python':'python','Pandas':'pandas','Power BI':'powerbi','Tailwind':'tailwindcss','Docker':'docker','HTML':'html5','CSS':'css3'},u=$('#ferr'),o=$('#onde'),ordem=[0,7,4,1,10,17,12,15,2,5,8,3,18,9,14,16,11,13,6].filter(i=>i<L.length),meio=Math.ceil(ordem.length/2);
u.innerHTML=[ordem.slice(0,meio),ordem.slice(meio)].map(r=>`<div class="volta" style="--t:${r.length*5.5}s">${[0,1,2,3].map(c=>`<ul${c?' aria-hidden="true"':''}>${r.map(i=>`<li><button type="button" data-i="${i}" aria-pressed="false"${c?' tabindex="-1"':''}><svg aria-hidden="true"><use href="#l-${IC[L[i][0]]}"/></svg>${L[i][0]}</button></li>`).join('')}</ul>`).join('')}</div>`).join('');
const bs=$$('button',u);let atual=-1;const mostraF=i=>{if(i===atual)return;atual=i;bs.forEach(b=>{const k=+b.dataset.i;b.classList.toggle('on',k===i||(L[i][1]&&L[k][1]===L[i][1]));b.setAttribute('aria-pressed',k===i)});const[a,p,q]=L[i];o.textContent=p?`${a} no projeto ${p}: ${q}.`.replace('no projeto Engeman','na Engeman'):q?`${a}: ${q}.`:`${a}: ainda sem projeto publicado aqui.`};
u.addEventListener('click',e=>{const b=e.target.closest('button');if(b)mostraF(+b.dataset.i)});u.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;mostraF(+e.target.dataset.i);
 /* pelo teclado, a esteira para e traz a ferramenta escolhida para dentro da tela */
 const v=e.target.closest('.volta'),an=v.getAnimations()[0];if(!an)return;const T=an.effect.getComputedTiming().duration,k=Math.max(0,Math.min(.999,(e.target.offsetLeft-innerWidth*.06)/(v.offsetWidth/4)));an.currentTime=T*(v.matches(':nth-child(2)')?1-k:k)});
u.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!(e.movementX||e.movementY))return;const b=e.target.closest('button');if(b)mostraF(+b.dataset.i)});mostraF(0)}
/* ---------- pausar animações ---------- */
$$('[data-pausa]').forEach(b=>b.onclick=()=>{const p=window.PARADO=!window.PARADO;raiz.classList.toggle('parado',p);$$('[data-pausa]').forEach(x=>x.textContent=p?'Retomar animações':'Pausar animações');$$('video:not([data-trailer])').forEach(v=>p?v.pause():vio.unobserve(v)||vio.observe(v));TRL.forEach(t=>t.q=null);rege()});

/* ---------- contato ---------- */
/* um pedido feito em outra parte da página chega escrito no formulário; o WhatsApp tem um botão só */
document.addEventListener('click',e=>{const a=e.target.closest('[data-pede]');if(!a)return;const t=$('#texto-p');if(!t.value.trim()||t.value===t.dataset.auto)t.value=t.dataset.auto=T(a.dataset.pede);const d=$('dialog[open]');if(d){d.close();raiz.style.overflow=''}},true);
$$('.wz').forEach(b=>{const p=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')};b.addEventListener('pointerenter',p);b.addEventListener('pointerleave',p)});
const zl=()=>$$('[data-zap]').forEach(a=>a.href=zap(T('Olá, Lucas! Vi o seu portfólio e quero conversar.')));zl();addEventListener('idioma',zl);
$('#pedido').addEventListener('submit',e=>{e.preventDefault();const n=$('#nome-p').value.trim(),t=$('#texto-p').value.trim();
 const a=document.createElement('a');a.href=zap(`${T('Olá!')} ${n?`${T('Meu nome é')} ${n}. `:''}${T('Vim pelo site da FluxCode')}${t?`.\n\n${t}`:T(' e quero conversar sobre um projeto.')}`);a.target='_blank';a.rel='noopener';document.body.append(a);a.click();a.remove()});
cenas();
document.fonts.load('600 200px "Host Grotesk"').catch(()=>{}).then(()=>{rodape.alvo('FluxCode');[campo,viva,rodape].forEach(c=>{c.cache={}});rota(true)});
}
