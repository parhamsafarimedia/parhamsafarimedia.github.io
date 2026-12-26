/* Dandelions: the meadow of the film grows out of its frame. Real 3D heads, every seed on its own, moved by the pointer and the scroll.
   At the end of the section one head comes towards the viewer until its white opens the next section. */
(()=>{
const K=document.querySelector('.kaf');if(!K)return;const cv=document.createElement('canvas');cv.className='dn';cv.setAttribute('aria-hidden','true');
const g=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:true,alpha:true});if(!g)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HEAD=`#version 300 es
precision highp float;uniform vec2 V,C;uniform float F;uniform vec3 E;
vec4 view(vec3 q){float w=(F-q.z-E.z)/F;vec2 c=C+E.xy;return vec4(((q.x-c.x)+(C.x-V.x*.5)*w)*2./V.x,-((q.y-c.y)+(C.y-V.y*.5)*w)*2./V.y,w*(-.2)+.0,w);}
`;
// one seed: a brown foot, a thin stalk and an umbrella of hairs
const SV=HEAD+`in vec4 a;in vec4 p0;in vec4 ax;in vec4 st;out float v,t,al,li,br;out vec2 s;flat out float md;uniform float W;
vec3 at(float t,float f,float th){if(f<0.)return vec3(0.,mix(.13,.71,t),0.);float b=th-.34*t*t;float r=.35*t;return vec3(cos(f)*sin(b)*r,.70+cos(b)*r,sin(f)*sin(b)*r);}
void main(){vec3 y=normalize(ax.xyz),x=normalize(cross(y,vec3(.31,.2,.93))),z=cross(x,y);mat3 M=mat3(x,y,z);
float f=a.z,h=fract(sin(a.z*91.7+st.w*37.3)*43758.5);float ff=f<0.?f:f+st.w*6.28+(h-.5)*.16,th=1.12+(h-.5)*.36;
vec3 P=at(a.x,ff,th),Q=at(a.x+.06,ff,th);P.y-=st.z*.70;Q.y-=st.z*.70;P=M*P*p0.w+p0.xyz;Q=M*Q*p0.w+p0.xyz;
vec3 e=vec3(C+E.xy,F-E.z);vec3 n=normalize(cross(Q-P,e-P)+1e-6);float w=max(.05,(F-P.z-E.z)/F);
float ww=(f<0.?.0085+.022*smoothstep(.2,.06,a.x):.0052*(1.-.55*a.x))*p0.w,mn=.62*W*w,b=ax.w;float k=max(ww,mn)+b;
vec4 q=view(P+n*a.y*k);gl_Position=q;v=a.y;t=a.x;al=st.x*min(1.,ww/mn)*mix(1.,ww/(ww+b)*2.2,step(.01,b));al=max(al,.0);s=C+(P.xy-C)/max(.05,(F-P.z)/F);md=st.y;
vec3 L=normalize(vec3(.45,-.8,.42));li=clamp(.62+.42*dot(y,L)+.10*(1.-abs(y.z)),0.,1.15);br=f<0.?smoothstep(.24,.05,a.x):0.;}`;
const SF=`#version 300 es
precision highp float;in float v,t,al,li,br;in vec2 s;flat in float md;out vec4 o;uniform vec4 B,X;uniform float R,Z;
void main(){float m=1.;if(md<1.5){vec2 d=max(abs(s-X.xy)-X.zw,0.);m=smoothstep(4.,46.,length(d));}if(md<1.5){vec2 d=abs(s-B.xy)-B.zw+R;float k=length(max(d,0.))+min(max(d.x,d.y),0.)-R;m*=md<.5?step(0.,k):smoothstep(-64.,-16.,k);}
float a=al*(1.-v*v)*m*(1.-.25*t);vec3 c=mix(vec3(.52,.62,.92),vec3(1.,.985,.95),li);c=mix(c,vec3(.45,.32,.2),br);a=mix(a,min(1.,a*1.5),br)*(1.-br*Z);o=vec4(c*a,a);}`;
// stems, hearts, glow and the last white
const PV=HEAD+`in vec4 a;in vec2 b;out vec2 u;out float z;uniform highp int K;void main(){u=b;z=a.w;if(K==3)gl_Position=vec4(a.xy,0.,1.);else gl_Position=view(a.xyz);}`;
const PF=`#version 300 es
precision highp float;in vec2 u;in float z;out vec4 o;uniform highp int K;uniform vec4 T;uniform vec2 V;
void main(){float r=length(u);if(K==0){float e=1.-smoothstep(1.-z,1.,abs(u.x));float n=sqrt(max(0.,1.-u.x*u.x));vec3 c=mix(vec3(.10,.14,.16),vec3(.52,.60,.42),n*(.35+.65*smoothstep(1.,-.1,u.y)));c+=vec3(.55,.66,.5)*pow(max(0.,1.-abs(u.x-.42)*2.6),3.)*.35*(1.-u.y);float a=e*T.x*smoothstep(1.,.82,u.y);o=vec4(c*a,a);}
else if(K==1){float a=(1.-smoothstep(.86,1.,r))*T.x;float n=sqrt(max(0.,1.-r*r));float d=.8+.2*sin(u.x*26.)*sin(u.y*26.);vec3 c=mix(vec3(.13,.10,.07),vec3(.62,.50,.34),n*d*(.6-.4*u.y));o=vec4(c*a,a);}
else if(K==2){float a=(.05+.20*smoothstep(.25,.9,r))*(1.-smoothstep(.86,1.04,r))*T.x;vec3 c=mix(vec3(.50,.62,1.),vec3(1.,.98,.94),smoothstep(.7,-.8,u.y-u.x*.4));o=vec4(c*a,a);}
else{vec2 q=(gl_FragCoord.xy/V-T.xy)*vec2(V.x/V.y,1.);float a=smoothstep(T.z*2.6,T.z*2.6-1.3,length(q)*1.);a=T.z<=0.?0.:max(a,smoothstep(.72,1.,T.z));vec3 c=vec3(.966,.97,.974);o=vec4(c*a,a);}}`;
const mk=(vs,fs)=>{const p=g.createProgram();[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]].forEach(([k,s])=>{const h=g.createShader(k);g.shaderSource(h,s);g.compileShader(h);g.attachShader(p,h)});g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p)+g.getShaderInfoLog(g.getAttachedShaders(p)[0])+g.getShaderInfoLog(g.getAttachedShaders(p)[1]);const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const n=g.getActiveUniform(p,i).name;u[n]=g.getUniformLocation(p,n)}return{p,u}};
const VH=()=>self.VH?self.VH():innerHeight;const S=mk(SV,SF),P=mk(PV,PF),small=()=>innerWidth<901,N=small()?104:168,HA=small()?17:25,FLY=70;
K.classList.add('d3');K.append(cv);
// the shape of one seed
const vb=[],ib=[];const rib=(f,n)=>{const s=vb.length/4;for(let i=0;i<=n;i++)vb.push(i/n,-1,f,0,i/n,1,f,0);for(let i=0;i<n;i++){const k=s+i*2;ib.push(k,k+1,k+2,k+2,k+1,k+3)}};rib(-1,5);for(let i=0;i<HA;i++)rib(i/HA*6.2832+.001,3);
const VA=g.createVertexArray();g.bindVertexArray(VA);const buf=(t,d,u)=>{const b=g.createBuffer();g.bindBuffer(t,b);g.bufferData(t,d,u||g.STATIC_DRAW);return b};
buf(g.ARRAY_BUFFER,new Float32Array(vb));let l=g.getAttribLocation(S.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);buf(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ib));
const MAX=N*7+FLY,D=new Float32Array(MAX*12),DB=buf(g.ARRAY_BUFFER,D,g.DYNAMIC_DRAW);['p0','ax','st'].forEach((n,i)=>{l=g.getAttribLocation(S.p,n);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,48,i*16);g.vertexAttribDivisor(l,1)});
const VP=g.createVertexArray();g.bindVertexArray(VP);const PB=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,PB);l=g.getAttribLocation(P.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,24,0);l=g.getAttribLocation(P.p,'b');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,24,16);g.bindVertexArray(null);
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(20261225);
const dirs=[...Array(N)].map((_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),f=i*2.39996;return[r*Math.cos(f),y,r*Math.sin(f)]}).filter(d=>!(d[1]>.93)).sort((a,b)=>a[2]-b[2]);
// where the heads stand: x, y in the section; r radius; z depth; b softness; m 0 behind the film, 2 in front of it
let on=false,W=0,H=0,dpr=1,heads=[],box=[0,0,0,0],txt=[0,0,0,0],rad=0,F=1500,goal=0,fly=[],ready=false;
const place=()=>{const k=K.getBoundingClientRect(),b=K.querySelector('.box').getBoundingClientRect(),st=K.querySelector('.film').getBoundingClientRect();W=K.clientWidth;H=K.offsetHeight;dpr=Math.min(devicePixelRatio||1,1.6,Math.sqrt(5.2e6/(W*H)));
if(on||calm)fit();const L=b.left-k.left,T=b.top-k.top,R=L+b.width,B=T+b.height,bw=b.width,gx=L;box=[(L+R)/2,(T+B)/2,bw/2,b.height/2];rad=parseFloat(getComputedStyle(K.querySelector('.box')).borderRadius)||0;F=Math.max(1100,W*1.05);
const f=st.bottom-k.top;let q;
if(small()){const h=H-f,u=W/390;q=[[.50*W,f+h*.40,64*u,-90,0,2],[.86*W,f+h*.34,58*u,-40,0,2],[.16*W,f+h*.47,76*u,30,0,2],[.69*W,f+h*.66,92*u,80,0,2],[1.0*W,f+h*.86,96*u,170,0,2],[.01*W,f+h*.98,86*u,190,0,2]];goal=3}
else{const u=Math.min(1.25,Math.max(.62,gx/222));q=[[L*.80,T+b.height*.20,86*u,-190,0,0],[R+(W-R)*.38,T+b.height*.10,80*u,-230,0,0],[L*.42,T+b.height*.52,126*u,0,0,2],[R+(W-R)*.52,T+b.height*.47,146*u,10,0,2],[L*.98,B+(f-B)*.18,84*u,60,0,2],[R+(W-R)*.10,B+(f-B)*.30,92*u,70,0,2]];goal=3}
const old=heads;const tt=K.querySelector('.t>div').getBoundingClientRect();txt=[tt.left-k.left+tt.width/2,tt.top-k.top+tt.height/2,tt.width/2,tt.height/2];heads=q.map((a,i)=>{const w=(F-a[3])/F;return[box[0]+(a[0]-box[0])*w,box[1]+(a[1]-box[1])*w,a[2]*w,a[3],a[4],a[5],a[0]]}).map((a,i)=>({x:a[0],y:a[1],r:a[2],sx:a[6],z:a[3],b:a[4],m:a[5],i,dx:0,dy:0,vx:0,vy:0,ph:i*1.7,on:old[i]?old[i].on:new Float32Array(dirs.length).fill(1),back:old[i]?old[i].back:new Float32Array(dirs.length),next:1+rnd()*3,tw:rnd()*6,w0:(1.55+1.25*hs1(i*3.1+1))/Math.sqrt(Math.max(.6,a[2]/85)),zt:.10+.13*hs1(i*5.7+2),sd:hs1(i*9.3+5)*900,nx:0,nv:0,ny:0,mv:0}));ready=true};
const fit=()=>{const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
// The wind. Slow noise that every place feels at its own moment: gusts cross the meadow from left to right, and each head answers with its own weight,
// so no two of them ever move together.
const hs1=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)},ns=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return hs1(i)*(1-u)+hs1(i+1)*u};
const gust=(x,z,t,y=0)=>{const a=ns(t*.21-x*.0024-z*.0058+y*.0031+4.3),b=ns(t*.34-x*.0041-y*.0036+31.9);return 34*Math.pow(Math.max(0,a-.52)/.48,1.4)-16*Math.max(0,.34-b)};
const air=[0,0];let tm=0,blow=0,px=-1e4,py=0,lt=0;
const rot=(d,h)=>{const a=h.dx/h.r*.34+h.nx,b=h.dy/h.r*.34+h.ny,c=h.tw+.5*(ns(tm*.07+h.sd)-.5);let x=d[0]*Math.cos(c)+d[2]*Math.sin(c),z=-d[0]*Math.sin(c)+d[2]*Math.cos(c),y=d[1];const x2=x*Math.cos(a)-y*Math.sin(a);y=x*Math.sin(a)+y*Math.cos(a);x=x2;const y2=y*Math.cos(b)-z*Math.sin(b);z=y*Math.sin(b)+z*Math.cos(b);return[x,y2,z]};
const release=(h,i,gx=0,gy=0)=>{if(fly.length>=FLY||h.on[i]<.9)return;const d=rot(dirs[i],h);h.on[i]=0;h.back[i]=tm+5+rnd()*5;fly.push({x:h.x+h.dx+d[0]*h.r*.7,y:h.y+h.dy+d[1]*h.r*.7,z:h.z+d[2]*h.r*.7,s:h.r,a:d,vx:d[0]*26+gx,vy:d[1]*18-8+gy,vz:d[2]*20,al:1,b:h.b,m:0,ph:rnd()*9,r:rnd(),t:0})};
const seed0=()=>{for(let i=0;i<(small()?9:16);i++)fly.push({x:rnd()*W,y:H*(.1+.85*rnd()),z:-260+rnd()*300,s:50+rnd()*46,a:[rnd()-.5,-1,rnd()-.5],vx:14,vy:-5,vz:0,al:1,b:0,m:0,ph:rnd()*9,r:rnd(),t:9,home:1})};
const sim=dt=>{tm+=dt;air[0]*=Math.exp(-dt*2.2);air[1]*=Math.exp(-dt*2.2);
for(const h of heads){const q=h.r/110,g0=gust(h.x,h.z,tm,h.y),own=40*(ns(tm*(.23+.11*hs1(h.sd))+h.sd)-.5)+15*(ns(tm*(.71+.3*hs1(h.sd+1))+h.sd*1.7)-.5),wl=h.r*.40,wx=wl*Math.tanh((g0+own+air[0]*.5)*q/wl),wy=(10*(ns(tm*.29+h.sd*2.3)-.5)+air[1]*.12+g0*.10)*q,k=h.w0*h.w0,c=2*h.zt*h.w0;
// the stem is a spring, the head on top of it a second, looser one that follows late
h.vx+=(k*(wx-h.dx)-c*h.vx)*dt;h.vy+=(k*1.7*(wy-h.dy)-c*1.6*h.vy)*dt;h.dx+=h.vx*dt;h.dy+=h.vy*dt;const k2=k*2.6;h.nv+=(k2*(h.vx/h.r*.42+(ns(tm*.41+h.sd*3.1)-.5)*.16-h.nx)-1.5*h.w0*h.nv)*dt;h.nx+=h.nv*dt;h.mv+=(k2*(h.vy/h.r*.5+(ns(tm*.33+h.sd*4.7)-.5)*.14-h.ny)-1.7*h.w0*h.mv)*dt;h.ny+=h.mv*dt;const M=h.r*.5;h.dx=Math.max(-M,Math.min(M,h.dx));
if(tm>h.next&&blow<=0){h.next=tm+2.5+rnd()*5;const i=rnd()*dirs.length|0;if(dirs[i][1]<.4)release(h,i,20,-10)}
for(let i=0;i<h.on.length;i++)if(h.on[i]<1&&tm>h.back[i])h.on[i]=Math.min(1,h.on[i]+dt*.5)}
fly=fly.filter(f=>{f.t+=dt;const w=(10+30*f.r)+gust(f.x,f.z,tm,f.y)*(.5+f.r*.7)+14*(ns(tm*.3+f.ph*7)-.5)+air[0]*2.2;f.vx+=(w-f.vx)*dt*.9;f.vy+=(-13+15*Math.sin(tm*.7+f.ph*1.7)+air[1]*1.2-f.vy)*dt*.9;f.vz+=(9*Math.sin(tm*.5+f.ph)-f.vz)*dt*.6;f.x+=f.vx*dt;f.y+=f.vy*dt;f.z+=f.vz*dt;
const T=[f.vx*.008+.22*Math.sin(tm*.8+f.ph),-1,.3*Math.sin(tm*.6+f.ph*2)];for(let i=0;i<3;i++)f.a[i]+=(T[i]-f.a[i])*dt*1.1;
if(f.x>W+140||f.y<-120||f.x<-160){if(!f.home)return false;f.x=-90-rnd()*90;f.y=H*(.25+.75*rnd());f.vx=14}return true})};
const inst=()=>{let n=0;const put=(x,y,z,s,a,b,al,md,free,r)=>{if(n>=MAX)return;const o=n++*12;D[o]=x;D[o+1]=y;D[o+2]=z;D[o+3]=s;D[o+4]=a[0];D[o+5]=a[1];D[o+6]=a[2];D[o+7]=b;D[o+8]=al;D[o+9]=md;D[o+10]=free;D[o+11]=r};
const sf=[...fly].sort((a,b)=>a.z-b.z);let q=0;const hs=[...heads].sort((a,b)=>a.z-b.z),B=blow>0?Math.max(0,Math.min(1,(blow-.3)/.4)):0;
for(const h of hs){while(q<sf.length&&sf[q].z<h.z){const f=sf[q++];put(f.x,f.y,f.z,f.s,f.a,f.b,.62*Math.min(1,(f.t+.6)),f.m,1,f.r)}
const e=h.i===goal?B*B:0;for(let i=0;i<dirs.length;i++){if(h.on[i]<=0)continue;const w=hs1(i+h.i*200),j=(.020+Math.min(.07,Math.abs(h.vx)*.0012))*Math.sin(tm*(1.1+2.9*w)+w*40),d=rot(dirs[i],h);d[0]+=j;d[1]+=j*(w-.5)*1.6;d[2]-=j*.7;const k=h.r*e*1.5,s=h.r*(.55+.45*h.on[i]);put(h.x+h.dx+d[0]*k,h.y+h.dy+d[1]*k,h.z+d[2]*k,s,d,h.b,(d[2]<0?.46:.60)*h.on[i],h.m,0,(i*.618)%1)}}
while(q<sf.length){const f=sf[q++];put(f.x,f.y,f.z,f.s,f.a,f.b,.62*Math.min(1,(f.t+.6)),f.m,1,f.r)}return n};
const parts=()=>{const o=[],R=[],quad=(k,h,s,w)=>{const b=o.length/6;for(const[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])o.push(h.x+h.dx+a*s,h.y+h.dy+c*s,h.z,w,a,c);R.push([k,b,h])};
for(const h of[...heads].sort((a,b)=>a.z-b.z)){const b=o.length/6,n=14,ex=h.x+(h.x<W/2?-1:1)*-h.r*.10+Math.sin(h.ph*3)*h.r*.25,ey=box[1]+(H+70-box[1])*(F-h.z)/F,w=h.r*.052+h.b*.8;for(let i=0;i<=n;i++){const t=i/n,q=1-t,x=(h.x+h.dx)*q*q+(h.x*.7+ex*.3)*2*q*t+ex*t*t,y=(h.y+h.dy)*(1-t)+ey*t,ww=w*(1+.35*t);for(const s of[-1,1])o.push(x+s*ww,y,h.z,.25+h.b*.07,s,t)}R.push([0,b,h,(n+1)*2]);quad(1,h,h.r*.15+h.b*.5,0);quad(2,h,h.r*1.06+h.b,0)}
return[new Float32Array(o),R]};
const draw=()=>{if(!ready)return;g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
let ex=0,ey=0,ez=0,wh=0;const cx=box[0],cy=box[1],G=heads[goal];if(blow>0){const e=Math.min(1,blow/.66),s=e*e*(3-2*e);const vy=H-VH()/2,vx=W/2;ez=(F-G.z)*(1-1/(1+13*Math.pow(s,2.2)));const w=(F-G.z-ez)/F,a=Math.min(1,s*1.5),k=a*a*(3-2*a);
// the camera moves so that the head comes to the middle of the screen
const tx=G.x+(vx-G.x)*k,ty=G.y+(vy-G.y)*k;ex=(G.x+G.dx)-(tx-W/2+(W/2-cx)*1)*w-cx-(cx-W/2)*0;ey=(G.y+G.dy)-(ty-cy)*w-cy;ex=(G.x+G.dx)-(tx-cx)*w-cx;wh=Math.max(0,Math.min(1,(blow-.33)/.17))}
const U=u=>{g.uniform2f(u.V,W,H);g.uniform2f(u.C,cx,cy);g.uniform1f(u.F,F);g.uniform3f(u.E,ex,ey,ez)};
const[pd,R]=parts();g.useProgram(P.p);U(P.u);g.bindVertexArray(VP);g.bindBuffer(g.ARRAY_BUFFER,PB);g.bufferData(g.ARRAY_BUFFER,pd,g.DYNAMIC_DRAW);const fade=blow>0?1-Math.max(0,Math.min(1,(blow-.3)/.1)):1;
// heads that stand behind the film are cut by its frame
const clip=h=>{if(h.m||blow>0){g.disable(g.SCISSOR_TEST);return[[0,0,W,H]]}const L=box[0]-box[2],r=box[0]+box[2];return h.sx<box[0]?[[0,0,L,H]]:[[r,0,W-r,H]]};
for(const k of[0,2,1])for(const[t,b,h,n]of R){if(t!==k)continue;const c=clip(h)[0];g.enable(g.SCISSOR_TEST);g.scissor(c[0]*dpr,c[1]*dpr,c[2]*dpr,c[3]*dpr);g.uniform1i(P.u.K,t);g.uniform4f(P.u.T,(t===0?(h.b?.5:1):t===1?.9:1)*(t===2?1:fade),0,0,0);g.drawArrays(g.TRIANGLE_STRIP,b,n||4)}
g.disable(g.SCISSOR_TEST);const n=inst();g.useProgram(S.p);U(S.u);g.uniform1f(S.u.W,1/Math.min(dpr,1.5));g.uniform4f(S.u.B,...(blow>0?[-1e5,0,1,1]:box));g.uniform4f(S.u.X,...(blow>0?[-1e5,0,1,1]:txt));g.uniform1f(S.u.R,rad);g.uniform1f(S.u.Z,1-fade);g.bindVertexArray(VA);g.bindBuffer(g.ARRAY_BUFFER,DB);g.bufferSubData(g.ARRAY_BUFFER,0,D,0,n*12);g.drawElementsInstanced(g.TRIANGLES,ib.length,g.UNSIGNED_SHORT,0,n);
if(wh>0){g.useProgram(P.p);g.bindVertexArray(VP);g.bindBuffer(g.ARRAY_BUFFER,PB);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,0,0,1,-1,0,0,0,0,-1,1,0,0,0,0,1,1,0,0,0,0]),g.DYNAMIC_DRAW);g.uniform1i(P.u.K,3);g.uniform2f(P.u.V,cv.width,cv.height);g.uniform4f(P.u.T,.5,VH()/2/H,wh,0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}g.bindVertexArray(null)};
let run=0;const loop=t=>{run=0;if(!on)return;if(small()&&blow<=0&&t-lt<30){run=requestAnimationFrame(loop);return}const dt=Math.min(.04,(t-lt)/1000||.016);lt=t;sim(dt);draw();run=requestAnimationFrame(loop)};
const start=()=>{if(on&&!run&&!calm)run=requestAnimationFrame(loop)};
const lay=()=>{const f=!ready;if(K.offsetHeight===H&&K.clientWidth===W&&!f)return;place();if(f){{const h=heads[1];dirs.forEach((d,i)=>{if(d[0]*.8-d[1]*.5>.25&&rnd()<.62){h.on[i]=0;h.back[i]=1e9}})}seed0();for(let i=0;i<60;i++)sim(.05)}draw()};
new ResizeObserver(lay).observe(K);lay();
new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on){fit();draw();start()}else if(!calm)cv.width=cv.height=1},{rootMargin:'50% 0px'}).observe(K);
K.addEventListener('blow',e=>{blow=e.detail>=1?0:e.detail;cv.classList.toggle('up',blow>0);if(!run)draw()});
if(!calm){let ls=scrollY,lx=0,ly=0,le=0;addEventListener('scroll',()=>{const d=scrollY-ls;ls=scrollY;if(on)air[1]=Math.max(-60,Math.min(60,air[1]-d*.18))},{passive:true});
const wind=(x,y,vx,vy,n)=>{for(const h of heads){const d=Math.hypot(x-h.x-h.dx,y-h.y-h.dy);if(d>h.r*1.25)continue;h.vx+=vx*.35;h.vy+=vy*.18;let c=[];for(let i=0;i<dirs.length;i++){if(h.on[i]<1)continue;const q=rot(dirs[i],h);if(q[2]<-.2)continue;c.push([Math.hypot(h.x+h.dx+q[0]*h.r-x,h.y+h.dy+q[1]*h.r-y),i])}c.sort((a,b)=>a[0]-b[0]);c.slice(0,n).forEach(q=>release(h,q[1],vx*.5+10,vy*.4-12))}};
K.addEventListener('pointermove',e=>{const r=K.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,n=performance.now(),dt=Math.max(8,n-le);const vx=Math.max(-260,Math.min(260,(x-lx)/dt*260)),vy=Math.max(-260,Math.min(260,(y-ly)/dt*260));if(dt>40){if(dt<400){air[0]+=vx*.05;wind(x,y,vx,vy,Math.hypot(vx,vy)>50?2:0)}lx=x;ly=y;le=n}},{passive:true});
K.addEventListener('pointerdown',e=>{const r=K.getBoundingClientRect();wind(e.clientX-r.left,e.clientY-r.top,90,-50,7)},{passive:true})}
cv.at=()=>heads.map(h=>[h.dx/h.r,h.dy/h.r,h.nx]);cv.test=(s,b)=>{on=false;fit();for(let i=0;i<s*25;i++)sim(.04);blow=b||0;cv.classList.toggle('up',blow>0);draw()};
})();
