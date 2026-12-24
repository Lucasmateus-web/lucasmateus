/* Passagem entre os dois sites: uma linha elástica cruza a tela, os traços vêm atrás dela e o nome do destino se escreve.
   O lado de onde a pessoa sai fica transparente, então a página dela continua ali até a linha passar. */
{
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),N=36,VIOLETA='#8b7bff',CIANO='#4cc3ff',TINTA='#0e0e13';
window.Porta=class{
 constructor(el,tela){Object.assign(this,{el,tela,x:tela.getContext('2d'),u:new Float32Array(N),v:new Float32Array(N),px:-999,py:-999,sx:-999,sy:-999,qx:0,qy:0,f:0,g:0,ondas:[],nivel:0,med:16,roda:false});
  new ResizeObserver(()=>this.roda&&this.mede()).observe(tela);
  el.addEventListener('pointermove',e=>{if(this.px>-900){this.qx=e.clientX-this.px;this.qy=e.clientY-this.py}this.px=e.clientX;this.py=e.clientY;if(!this.f){this.sx=this.px;this.sy=this.py}this.f=1},{passive:true});
  for(const k of['wheel','touchmove'])el.addEventListener(k,e=>e.preventDefault(),{passive:false})}
 mede(){const w=this.tela.clientWidth,h=this.tela.clientHeight;if(!w||!h)return;const D=Math.min(devicePixelRatio||1,this.nivel?1:2),fo=[1,1.300,1.700][this.nivel];Object.assign(this,{W:w,H:h,D,pe:h>w&&w<861});this.tela.width=w*D;this.tela.height=h*D;
  const c=this.c=(w<700?Math.max(5.600,w/60):Math.max(9,w/140))*fo;this.cy=c*.96;this.nx=Math.ceil(w/c)+1;this.ny=Math.ceil(h/this.cy)+1;this.S=this.pe?h:w;this.A=this.pe?w:h;this.nome()}
 /* letras: do portfólio vêm na posição exata em que estarão na página; da FluxCode, centralizadas */
 nome(){const{W,H,D,nx,ny,c,cy}=this;let ls=this.letras,marca=null,tam;const m=document.createElement('canvas').getContext('2d');
  if(ls)tam=ls[0].t;else{m.font='600 200px "Host Grotesk",sans-serif';m.letterSpacing='-7px';const duas=W<700,t=duas?['Flux','Code']:['FluxCode'],l1=Math.max(...t.map((q,i)=>m.measureText(q).width+(i===t.length-1?112:0))),k=Math.min(W*.86/l1,H*.6/(t.length*168));tam=200*k;const x=(W-l1*k)/2,y=H/2+(t.length>1?-168*k/2:0)+54*k;ls=t.map((q,i)=>({l:q,x,y:y+i*168*k,t:tam,w:600,e:-7*k}));const u=ls[ls.length-1];marca=[x+(m.measureText(u.l).width+4)*k,u.y-32*k,96*k,28*k]}
  const risca=g=>{g.fillStyle='#000';for(const q of ls){g.font=`${q.w} ${q.t}px "Host Grotesk",sans-serif`;g.letterSpacing=(q.e||0)+'px';g.fillText(q.l,q.x,q.y)}};
  const cam=document.createElement('canvas'),corte=document.createElement('canvas');cam.width=corte.width=W*D;cam.height=corte.height=H*D;const g=corte.getContext('2d');g.scale(D,D);risca(g);
  const b=document.createElement('canvas');b.width=nx;b.height=ny;const z=b.getContext('2d',{willReadFrequently:true});z.drawImage(corte,0,0,nx*c*D,ny*cy*D,0,0,nx,ny);const p=z.getImageData(0,0,nx,ny).data,o=new Uint8Array(nx*ny);for(let i=0;i<o.length;i++)o[i]=p[i*4+3]>60?1:0;
  const ys=ls.map(q=>q.y);this.M={cam,y:cam.getContext('2d'),corte,o,marca,P:Math.max(4.600,tam*.043),y0:Math.max(0,Math.min(...ys)-tam*.85),y1:Math.min(H,Math.max(...ys)+tam*.3)}}
 passa(lado,{x,y,letras,troca}){const t=performance.now();Object.assign(this,{lado,letras,troca,px:-999,f:0,g:0,ondas:[],ini:t,tw:t+300,coberto:0,h:0,fio:1,d:lado?1.060:-.060,vd:0,ant:t,med:16});this.u.fill(0);this.mede();
  const q=(this.pe?x:y)/this.A;for(let i=0;i<N;i++)this.v[i]=(lado?-1:1)*this.S*2.600*Math.exp(-((i/(N-1)-q)**2)/.018);this.ondas.push({x,y,f:1.300,t});this.roda=true;
  return new Promise(r=>{this.fim=r;requestAnimationFrame(q=>this.quadro(q))})}
 quadro(t){if(!this.roda)return;requestAnimationFrame(q=>this.quadro(q));if(document.hidden)t=performance.now();
  const bruto=t-this.ant;if(bruto<200)this.med=this.med*.93+bruto*.07;if(this.med>27&&this.nivel<2){this.nivel++;this.med=16;this.mede()}const dt=lim(bruto/1000,0,.032);this.ant=t;
  for(let s=0;s<2;s++){const h=dt/2,a=((this.lado?-.35:1.35)-this.d)*24-this.vd*7;this.vd+=a*h;this.d+=this.vd*h;const L=this.pe?this.py:this.px,Q=this.pe?this.px:this.py,q=this.pe?this.qy:this.qx;
   for(let i=0;i<N;i++){const e=this.u[Math.max(0,i-1)],d=this.u[Math.min(N-1,i+1)],c=i/(N-1);let F=(e+d-2*this.u[i])*900-this.u[i]*70-this.v[i]*5.500-a*this.S*.34*(Math.sin(c*Math.PI)-.5);
    if(this.f){const y=c*this.A-Q,x=L-(this.d*this.S+this.u[i]);F+=Math.exp(-(y*y)/9000-(x*x)/7000)*lim(q,-40,40)*420}this.v[i]+=F*h}
   for(let i=0;i<N;i++)this.u[i]=lim(this.u[i]+this.v[i]*h,-this.S*.24,this.S*.24)}
  this.qx*=.8;this.qy*=.8;this.sx+=(this.px-this.sx)*.16;this.sy+=(this.py-this.sy)*.16;
  const b=(this.lado?Math.max(...this.u):Math.min(...this.u))/this.S+this.d;if(!this.coberto&&((this.lado?b<-.01:b>1.010)||t-this.ini>1300)){this.coberto=t;this.troca()}
  /* nome completo: as linhas engrossam até virar letra cheia, e só então a página aparece */
  const cheio=this.coberto&&t>this.tw+780;if(cheio){this.h=Math.min(1,this.h+dt*4);this.fio=Math.max(0,this.fio-dt*4)}this.g+=((cheio?0:this.f)-this.g)*(cheio?.2:.08);this.pinta(t);
  if(cheio&&this.h>=1&&this.fim){const r=this.fim;this.fim=null;r()}}
 para(){this.roda=false;this.M=null}
 linha(c){const p=lim(c)*(N-1),i=Math.min(N-2,p|0);return this.d*this.S+this.u[i]+(this.u[i+1]-this.u[i])*(p-i)}
 pinta(t){const{x,W,H,D,c,cy,nx,ny,pe,S,A,M,lado}=this,T=t/1000,h=this.h,es=document.documentElement.classList.contains('escuro'),cor=lado?es?'#f2f2f5':'#111114':'#fff',fundo=lado?es?'#131318':'#fff':TINTA,luz=lado&&!es?'#5b48e8':VIOLETA;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.globalAlpha=1;
  this.ondas=this.ondas.filter(o=>t-o.t<1700);const on=this.ondas.map(o=>({x:o.x,y:o.y,r:(t-o.t)*1.150,k:o.f*(1-(t-o.t)/1700)}));
  const pt=i=>{const l=this.d*S+this.u[i],a=i/(N-1)*A;return pe?[a,l]:[l,a]},R=new Path2D,z=lado?S+9:-9;R.moveTo(...pt(0));for(let i=1;i<N-1;i++){const a=pt(i),b=pt(i+1);R.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}R.lineTo(...pt(N-1));if(pe){R.lineTo(W,z);R.lineTo(0,z)}else{R.lineTo(z,H);R.lineTo(z,0)}R.closePath();
  x.fillStyle=fundo;if(this.coberto)x.fillRect(0,0,W,H);else{x.fill(R);if(es){x.strokeStyle=VIOLETA;x.lineWidth=3;x.stroke(R)}}
  if(this.fio>0){const B=[new Path2D,new Path2D,new Path2D],r=W<700?95:190,lc=new Float32Array(pe?nx:ny);for(let i=0;i<lc.length;i++)lc[i]=this.linha(i*(pe?c:cy)/A);const cobre=t>this.tw+240;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const px=i*c,py=j*cy,dl=(pe?py:px)-lc[pe?i:j];if(!this.coberto&&(dl>0)!==!!lado)continue;if(cobre&&M.o[j*nx+i])continue;
   let g=(Math.sin(px*.0062+T*.42)+Math.cos(py*.0085-T*.33)+Math.sin((px+py)*.0043+T*.24))*1.200,l=c*(.27+.17*Math.sin(px*.010-T*.9+py*.007)),w=0;
   const p=Math.exp(-(dl*dl)/2600);if(p>.04){const q=pe?0:1.571;g+=Math.atan2(Math.sin((q-g)*2),Math.cos((q-g)*2))/2*p;l+=c*.2*p}
   if(this.g>.02){const dx=px-this.sx,dy=py-this.sy,q=Math.hypot(dx,dy);if(q<r){w=(1-q/r)**1.500*this.g;const e=Math.atan2(dy,dx)+1.571;g+=Math.atan2(Math.sin((e-g)*2),Math.cos((e-g)*2))/2*Math.min(1,w*1.900)}}
   for(const o of on){const dx=px-o.x,dy=py-o.y,q=Math.hypot(dx,dy)-o.r;if(q>-150&&q<150){const e=Math.exp(-(q*q)/3600)*o.k,b=Math.atan2(dy,dx);g+=Math.atan2(Math.sin((b-g)*2),Math.cos((b-g)*2))/2*Math.min(1,e*1.500);w=Math.max(w,e*.9)}}
   const L=Math.min(c*.62,l+w*c*.3)*this.fio;if(L<.4)continue;const ca=Math.cos(g)*L,sa=Math.sin(g)*L,P=B[w>.22?2:((px*.004+py*.006+T*.06)%2+2)%2>1?1:0];P.moveTo(px-ca,py-sa);P.lineTo(px+ca,py+sa)}
  x.lineCap='round';for(const[b,co,al,lw]of[[0,cor,lado?.2:.24,c*.12],[1,cor,lado?.34:.38,c*.12],[2,luz,1,c*.2]]){x.globalAlpha=al;x.strokeStyle=co;x.lineWidth=Math.max(1,lw);x.stroke(B[b])}x.globalAlpha=1}
  if(t<this.tw)return;
  /* o nome, linha por linha, só dentro do lado que está chegando */
  const y=M.y,P=M.P,n0=Math.floor(M.y0/P),n1=Math.ceil(M.y1/P),meio=(n0+n1)/2,Q=W<700?110:230;y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='source-over';y.clearRect(0,0,M.cam.width,M.cam.height);
  if(h>=1)y.drawImage(M.corte,0,0),y.globalCompositeOperation='source-in',y.fillStyle=cor,y.fillRect(0,0,M.cam.width,M.cam.height);else{y.setTransform(D,0,0,D,0,0);
  if(this.g>.03){const G=y.createRadialGradient(this.sx,this.sy,0,this.sx,this.sy,Q);G.addColorStop(0,luz);G.addColorStop(.45,luz);G.addColorStop(1,cor);y.strokeStyle=G}else y.strokeStyle=cor;y.lineWidth=P*(.56+.7*h);y.lineJoin='round';
  for(let j=n0;j<=n1;j++){let a=lim((t-this.tw-Math.abs(j-meio)*12)/560);if(!a)continue;a=1-(1-a)**4;const y0=(j+.5)*P,esq=j&1,x0=esq?0:W*(1-a),x1=esq?W*a:W;y.beginPath();
   for(let u=x0,p=true;;u=Math.min(x1,u+14)){let d=(Math.sin(u*.011+T*1.500+j*.16)*P*.4+(1-a)*Math.sin(u*.03+j)*P*4)*(1-h);if(this.g>.03){const e=u-this.sx,f=y0-this.sy;d+=f/(Math.abs(f)+20)*Math.exp(-(e*e+f*f)/(Q*Q*.16))*P*2.300*this.g}
    for(const o of on){const f=y0-o.y,w=Math.hypot(u-o.x,f)-o.r;if(w>-160&&w<160)d+=Math.exp(-w*w/4200)*o.k*P*2.200*(f<0?-1:1)*(1-h)}p?y.moveTo(u,y0+d):y.lineTo(u,y0+d);p=false;if(u>=x1)break}y.stroke()}
  y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='destination-in';y.drawImage(M.corte,0,0)}
  x.save();if(!this.coberto)x.clip(R);x.drawImage(M.cam,0,0,W,H);if(M.marca){const[a,b,w,e]=M.marca;x.fillStyle=CIANO;x.beginPath();x.roundRect(a,b,w*lim((t-this.tw-450)/260),e,e/2);x.fill()}x.restore()}
};
}
