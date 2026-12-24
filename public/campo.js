/* Dois desenhos em canvas que formam a identidade da FluxCode.
   Gravura: letras recortadas na fonte, preenchidas por linhas que ondulam com o mouse.
   Campo: uma correnteza de traços ao fundo, com uma Gravura por cima. */
{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),VIOLETA='#8b7bff',CIANO='#4cc3ff';
const LOGO=(x,k)=>{const r=(a,b,w,h,q,c)=>{x.fillStyle=c;x.beginPath();x.roundRect((a-356)*k,(b-378)*k,w*k,h*k,q*k);x.fill()};
 r(356,378,81,330,21,'#fff');r(356,378,281,81,21,'#fff');x.strokeStyle=VIOLETA;x.lineWidth=59*k;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(151*k,162*k);x.lineTo(238.5*k,226.5*k);x.lineTo(151*k,291.5*k);x.stroke();r(648,653,87,44,16,CIANO)};
/* silhuetas das artes dos projetos: largura, altura e desenho */
const cx=(g,...l)=>l.forEach(([x,y,w,h,q=4])=>{g.beginPath();g.roundRect(x,y,w,h,q);g.fill()}),via=(g,s,r)=>g.fill(new Path2D(s),r||'nonzero'),furo=(g,f)=>{g.globalCompositeOperation='destination-out';g.strokeStyle='#fff';g.lineCap='round';g.lineJoin='round';f();g.globalCompositeOperation='source-over'},risco=(g,w,s)=>{g.lineWidth=w;g.stroke(new Path2D(s))};
const FORMAS={
 '#wa':[24,24,g=>via(g,'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z')],
 '#tv':[160,112,g=>{cx(g,[0,0,160,92,11],[46,99,68,11,5.5]);furo(g,()=>cx(g,[9,9,142,74,5]));cx(g,[18,18,62,10,3],[18,34,42,7,3],[18,56,22,18,4],[45,56,22,18,4],[72,56,22,18,4],[99,56,22,18,4],[126,56,17,18,4]);g.beginPath();g.arc(122,33,14,0,7);g.fill()}],
 '#casa':[120,104,g=>{via(g,'M60 0 120 44 111 55 104 50V104H72V70H48V104H16V50L9 55 0 44 21 28.500V8H36V17.500Z');furo(g,()=>{cx(g,[27,56,13,17,2],[80,56,13,17,2]);g.beginPath();g.arc(60,37,9,0,7);g.fill()})}],
 '#caixa':[104,108,g=>{via(g,'M52 0 100 24 52 48 4 24ZM0 31 48 55V108L0 84ZM104 31 56 55V108L104 84Z');furo(g,()=>{risco(g,5,'M28 12 76 36');risco(g,5,'M66 82 78 90 94 62')})}],
 '#raio':[84,112,g=>via(g,'M54 0 0 64H33L22 112 84 42H48L70 0Z')],
 '#chama':[84,112,g=>via(g,'M45 0C55 24 84 38 84 70 84 95 66 112 42 112 18 112 0 95 0 70 0 52 11 43 17 27 22 38 27 43 34 45 38 30 36 14 45 0ZM42 103C54 103 63 95 63 83 63 70 50 65 45 51 38 63 21 70 21 83 21 95 30 103 42 103Z','evenodd')],
 '#tenis':[164,88,g=>{via(g,'M5 12C15 20 31 18 39 5L47 0C56 15 70 27 88 35 104 42 126 42 142 48 156 53 161 60 161 68H1C1 48 2 29 5 12ZM0 74H163C163 83 156 88 146 88H14C5 88 0 83 0 74Z');furo(g,()=>{risco(g,4,'M54 26 64 14');risco(g,4,'M66 35 75 23');risco(g,4,'M79 42 87 31');risco(g,3.5,'M8 55C28 60 46 56 58 45');risco(g,3.5,'M118 67C120 57 127 50 137 48')})}],
 '#pulo':[164,112,g=>{cx(g,[0,82,40,30],[54,60,30,52],[100,88,20,24],[132,70,32,42]);g.beginPath();g.arc(69,17,14,0,7);g.fill();for(const[a,b,q]of[[18,69,4],[26,52,4.500],[36,37,5],[48,25,5.500],[92,20,5],[106,29,5],[120,42,4.500],[133,56,4]]){g.beginPath();g.arc(a,b,q,0,7);g.fill()}}],
 '#filme':[132,112,g=>{cx(g,[0,40,132,72,8]);g.save();g.translate(4,36);g.rotate(-.2);via(g,'M0-16H16L6 0H0ZM24-16H46L36 0H14ZM54-16H76L66 0H44ZM84-16H106L96 0H74ZM114-16H128V0H104Z');g.restore();furo(g,()=>via(g,'M54 58V94L86 76Z'))}],
 '#pagina':[140,112,g=>{cx(g,[0,0,140,15,5],[0,22,88,52,5],[95,22,45,23,5],[95,51,45,23,5],[0,81,60,31,5],[67,81,73,31,5]);furo(g,()=>{cx(g,[8,5,20,5,2.500],[108,5,10,5,2.500],[122,5,10,5,2.500],[10,34,46,7,3],[10,47,32,5,2.500]);g.beginPath();g.arc(18,96,7,0,7);g.fill()})}]};
/* no celular, palavra comprida ocupa duas linhas */
const QUEBRA={'Lucas Mateus':'Lucas|Mateus',sistemas:'siste|mas',sistema:'siste|ma',dashboard:'dash|board',aplicativo:'aplica|tivo','automação':'auto|mação','protótipo':'protó|tipo',design:'de|sign',vendas:'ven|das'};
class Gravura{
 constructor(v,[X,Y,L,A],D,est,base){Object.assign(this,{v,X,Y,L,A,D});const c=this.corte=document.createElement('canvas');c.width=Math.ceil(L*D);c.height=Math.ceil(A*D);const g=c.getContext('2d');g.scale(D,D);
  if(FORMAS[v]){const[w,h,f]=FORMAS[v],k=Math.min(L/w,A/h);g.translate((L-w*k)/2,(A-h*k)/2);g.scale(k,k);g.fillStyle='#fff';f(g);this.P=Math.max(4.200,Math.min(L,A)*.026)}
  else if(v==='logo'){const k=Math.min(L/379,A/330)*.98;g.translate((L-379*k)/2,(A-330*k)/2);LOGO(g,k);this.P=Math.max(5,k*13)}
  else{g.font='600 200px "Host Grotesk",sans-serif';g.letterSpacing='-7px';const ls=est?(QUEBRA[v]||v).split('|'):[v],lw=Math.max(...ls.map(l=>g.measureText(l).width)),k=Math.min(L/lw,A/(ls.length*165+48));g.translate(0,base?A:A/2);g.scale(k,k);g.fillStyle='#fff';ls.forEach((l,i)=>g.fillText(l,-8,(base?-44:54)+(i-(ls.length-1)*(base?1:.5))*165));this.P=Math.max(4.6,k*8.6)}
  this.cam=document.createElement('canvas');this.cam.width=c.width;this.cam.height=c.height;this.y=this.cam.getContext('2d')}
 /* e: 0 a 1 de entrada por linha; s: 0 a 1 de saída */
 desenha(x,t,{ini,s=0,mx,my,g,cor='#fff',luz=VIOLETA,grosso=.58}){const{y,L,A,P,D,X,Y}=this,T=t/1000,n=Math.ceil(A/P),q=mx-X,z=my-Y,R=Math.min(230,Math.max(110,L*.2));if(s>=1)return;
  y.setTransform(D,0,0,D,0,0);y.globalCompositeOperation='source-over';y.clearRect(0,0,L,A);
  if(g>.03&&this.v!=='logo'){const G=y.createRadialGradient(q,z,0,q,z,R*(.4+.6*g));G.addColorStop(0,luz);G.addColorStop(.45,luz);G.addColorStop(1,cor);y.strokeStyle=G}else y.strokeStyle=cor;y.lineWidth=P*grosso*(1-s);y.lineJoin='round';
  for(let j=-2;j<n+2;j++){let a=calmo?1:lim((t-ini-Math.abs(j-n/2)*20)/700);if(!a)continue;a=1-(1-a)**4;const y0=(j+.5)*P,esq=j&1,x0=esq?0:L*(1-a),x1=esq?L*a:L;y.beginPath();
   for(let u=x0,p=true;;u=Math.min(x1,u+12)){let d=Math.sin(u*.011+T*1.5+j*.16)*P*.4+(1-a)*Math.sin(u*.03+j)*P*4;if(g>.03){const e=u-q,f=y0-z;d+=f/(Math.abs(f)+20)*Math.exp(-(e*e+f*f)/(R*R*.16))*P*2.2*g}p?y.moveTo(u,y0+d):y.lineTo(u,y0+d);p=false;if(u>=x1)break}y.stroke()}
  y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='destination-in';y.drawImage(this.corte,0,0);if(this.v==='logo'){y.globalCompositeOperation='source-atop';y.drawImage(this.corte,0,0)}x.drawImage(this.cam,X,Y,L,A)}
}
/* arte de um projeto: uma silhueta gravada, sozinha no fundo colorido. Entra linha por linha quando aparece e cede ao mouse. */
window.Arte=class{
 constructor(tela){Object.assign(this,{tela,x:tela.getContext('2d'),mx:0,my:0,ax:0,ay:0,f:0,g:0,ini:null,vivo:false});const d=tela.dataset;this.a=d.area.split(',').map(Number);this.b=(d.cel||d.area).split(',').map(Number);this.cor=d.cor||'#fff';this.luz=d.luz||'#0e0e13';
  this.mede();new ResizeObserver(()=>{this.mede();this.pinta(performance.now())}).observe(tela);
  new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&this.ini===null)this.ini=calmo?-9e9:performance.now()+120;if(v&&!this.vivo){this.vivo=true;calmo?this.pinta(0):this.anda()}else this.vivo=v},{threshold:.15}).observe(tela);
  const p=tela.parentElement;p.addEventListener('pointermove',e=>{const r=tela.getBoundingClientRect();this.mx=e.clientX-r.left;this.my=e.clientY-r.top;if(!this.f){this.ax=this.mx;this.ay=this.my}this.f=1},{passive:true});p.addEventListener('pointerleave',()=>this.f=0)}
 mede(){const w=this.tela.clientWidth,h=this.tela.clientHeight;if(!w||!h||(w===this.W&&h===this.H))return;const D=Math.min(devicePixelRatio||1,2);Object.assign(this,{W:w,H:h,D});this.tela.width=w*D;this.tela.height=h*D;const[a,b,l,c]=innerWidth<861?this.b:this.a;this.G=new Gravura(this.tela.dataset.forma,[a*w,b*h,l*w,c*h],D,innerWidth<861);if(this.tela.dataset.linha)this.G.P=Math.max(2.600,h*this.tela.dataset.linha)}
 anda(){requestAnimationFrame(t=>{if(!this.vivo)return;if(!document.hidden&&!window.PARADO&&t-(this.ant||0)>30){this.ant=t;this.pinta(t)}this.anda()})}
 pinta(t){if(!this.G||this.ini===null)return;const{x,D}=this;this.ax+=(this.mx-this.ax)*.28;this.ay+=(this.my-this.ay)*.28;this.g+=(this.f-this.g)*.13;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,this.W,this.H);this.G.desenha(x,t,{ini:this.ini,mx:this.ax,my:this.ay,g:this.g,cor:this.cor,luz:this.luz,grosso:'enche'in this.tela.dataset?(this.tela.dataset.forma==='#wa'?.66:.58)+.62*this.g:.6})}
};
window.Campo=class{
 constructor(tela,o={}){Object.assign(this,{tela,x:tela.getContext('2d'),o,nome:'',mx:-999,my:-999,ax:-999,ay:-999,f:0,g:0,vivo:false,cache:{},nivel:0,med:16});
  this.mede();new ResizeObserver(()=>{this.mede();if(calmo)this.pinta(0)}).observe(tela);
  new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!this.vivo){this.vivo=true;this.ant=performance.now();this.anda()}else this.vivo=v}).observe(tela);
  const alvo=o.ouve||tela;alvo.addEventListener('pointermove',e=>{const r=tela.getBoundingClientRect(),k=this.W/r.width||1;this.mx=(e.clientX-r.left)*k;this.my=(e.clientY-r.top)*k;if(!this.f){this.ax=this.mx;this.ay=this.my}this.f=1},{passive:true});
  for(const k of['pointerleave','pointercancel'])alvo.addEventListener(k,()=>this.f=0)}
 mede(){const w=this.tela.clientWidth,h=this.tela.clientHeight;if(!w||!h||(w===this.W&&h===this.H&&!this.velho))return;this.velho=false;const D=Math.min(devicePixelRatio||1,this.nivel?1:w<700?2:1.5);Object.assign(this,{W:w,H:h,D});this.tela.width=w*D;this.tela.height=h*D;
  const c=this.c=(this.o.cel||(w<700?8:Math.max(10,w/126)))*[1,1.3,1.7][this.nivel];this.cy=c*.94;this.nx=Math.ceil(w/c)+1;this.ny=Math.ceil(h/this.cy)+1;this.cache={};const v=this.nome;this.nome='';this.sai=null;if(v)this.alvo(v,true)}
 grava(v){if(this.cache[v])return this.cache[v];const est=this.W<700,[a,b,l,h]=(this.o.area||(()=>[.03,.12,.94,.46]))(est,v),G=new Gravura(v,[a*this.W,b*this.H,l*this.W,h*this.H],this.D,est,this.o.base);
  /* células cobertas pela palavra ficam livres dos traços do fundo */
  const m=document.createElement('canvas');m.width=this.nx;m.height=this.ny;const x=m.getContext('2d',{willReadFrequently:true});x.drawImage(G.corte,G.X/this.c,G.Y/this.cy,G.L/this.c,G.A/this.cy);const p=x.getImageData(0,0,this.nx,this.ny).data;G.m=new Uint8Array(this.nx*this.ny);for(let i=0;i<G.m.length;i++)G.m[i]=p[i*4+3]>70?1:0;return this.cache[v]=G}
 alvo(v,ja){if(v===this.nome)return;const antes=this.nome;this.nome=v;if(!this.W)return;const t=performance.now();if(antes&&this.cache[antes]&&!ja&&!calmo)this.sai={g:this.cache[antes],t,ini:this.ini};this.ini=ja||calmo?-9e9:Math.max(t+(antes?130:0),(this.o.abre?(this.t0||t)+560:0));if(v)this.grava(v);if(calmo)this.pinta(0)}
 anda(){if(calmo){this.pinta(0);return}requestAnimationFrame(t=>{if(!this.vivo)return;if(!document.hidden&&!window.PARADO){const b=t-this.ant;if(b<200)this.med=this.med*.94+b*.06;if(this.med>27&&this.nivel<2){this.nivel++;this.med=16;this.velho=true;this.mede()}this.pinta(t)}this.ant=t;this.anda()})}
 pinta(t){if(!this.W)return;const{x,nx,ny,c,cy,D,H,W}=this,T=t/1000,R=W<700?90:170,corte=this.o.corte??2,G=this.nome?this.grava(this.nome):null,fr=this.o.abre&&!calmo?(this.t0??=t,Math.max(0,t-this.t0-380)*1.900):1e9,M=G&&t>this.ini+260?G.m:null;
  this.ax+=(this.mx-this.ax)*.16;this.ay+=(this.my-this.ay)*.16;this.g+=(this.f-this.g)*.07;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  if(!this.o.liso){const cam=[new Path2D,new Path2D,new Path2D];
  for(let j=0;j<ny;j++){const py=j*cy,sf=py/H>corte?Math.max(0,1-(py/H-corte)/.16):1;if(sf<=0)break;
   for(let i=0;i<nx;i++){if(M&&M[j*nx+i])continue;const px=i*c;if(fr<4e3&&Math.hypot(px-W/2,py-H*.36)>fr)continue;let g=(Math.sin(px*.0068+T*.34)+Math.cos(py*.0092-T*.27)+Math.sin((px+py)*.0046+T*.19))*1.15,l=c*(.28+.2*Math.sin(px*.011-T*.6+py*.006)),w=0;
    if(this.g>.01){const dx=px-this.ax,dy=py-this.ay,d=Math.hypot(dx,dy);if(d<R){w=(1-d/R)**1.4*this.g;const q=Math.atan2(dy,dx)+1.57;g+=Math.atan2(Math.sin((q-g)*2),Math.cos((q-g)*2))/2*Math.min(1,w*1.8)}}
    const L=(l+w*c*.3)*sf;if(L<.5)continue;const ca=Math.cos(g)*L,sa=Math.sin(g)*L,P=cam[w>.22?2:((px*.004+py*.006+T*.05)%2+2)%2>1?1:0];P.moveTo(px-ca,py-sa);P.lineTo(px+ca,py+sa)}}
  for(const[i,cor,al,gr]of[[0,'#fff',.2,.07],[1,'#fff',.32,.07],[2,VIOLETA,1,.16]]){x.globalAlpha=al;x.strokeStyle=cor;x.lineCap=i>1?'round':'butt';x.lineWidth=Math.max(1,c*gr);x.stroke(cam[i])}x.globalAlpha=1}
  const m={mx:this.ax,my:this.ay,g:this.g};if(this.sai){const s=(t-this.sai.t)/300;if(s>=1)this.sai=null;else this.sai.g.desenha(x,t,{...m,ini:this.sai.ini,s:lim(s)})}if(G)G.desenha(x,t,{...m,ini:this.ini});
  if(fr<420){const q=t-this.t0,k=lim(q/220),e=1-lim(fr/260),w=(W<700?64:96)*(1-(1-k)**3)*(1+(1-e)*1.800),h=(W<700?14:20)*e;if(h>.5){x.fillStyle=CIANO;x.beginPath();x.roundRect(W/2-w/2,H*.36-h/2,w,h,h/2);x.fill()}}}
};
}
