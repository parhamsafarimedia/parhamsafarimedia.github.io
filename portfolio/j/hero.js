/* Hero: one Reel, taken apart. Four panes of glass in real perspective: the room, the doctor, the motion graphics and the titles.
   Every picture on them comes from the Reel itself. Scrolling closes the Reel and flies it into the ring of covers. */
(()=>{
const c=document.getElementById('lc'),v=document.getElementById('hv'),hero=document.querySelector('.hero'),chips=[...document.querySelectorAll('.hero .lay')];
const g=c&&c.getContext('webgl2',{premultipliedAlpha:true,antialias:true,alpha:true});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!g){hero&&hero.classList.add('flat');return}
const VS=`#version 300 es
in vec2 a;uniform mat3 R;uniform vec2 V,C;uniform float H,D,F;uniform vec3 O;uniform vec2 S;out vec2 p;out float fl;
void main(){p=a;vec3 q=vec3(O.xy+a*S,O.z);if(F>.5)q.y=-1.11-q.y;q=R*q;float w=(D-q.z)/D;fl=q.y;
gl_Position=vec4((C.x/V.x*2.-1.)*w+q.x*H*2./V.x,(1.-C.y/V.y*2.)*w+q.y*H*2./V.y,0.,w);}`;
const FS=`#version 300 es
precision highp float;in vec2 p;in float fl;out vec4 o;uniform int K;uniform float A,U,X,F,T;uniform vec2 S;uniform sampler2D t;
float sd(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
const vec2 B=vec2(.28125,.5);
vec3 sky(float y){return mix(mix(vec3(.40,.60,1.),vec3(.075,.22,.78),ss(.60,.80,y)),vec3(.012,.035,.2),ss(.78,1.,y));}
void main(){vec2 q=p*S;vec2 uv=vec2(p.x+.5,.5-p.y);vec4 k=vec4(0.);
float d=sd(q,B,.042),px=fwidth(q.y)*.75,ins=ss(px,-px,d);
if(K==0){ // glass. U: how far the stack is open, X: light band on the foot
 vec2 e=vec2(.0008,0.);vec2 n=normalize(vec2(sd(q+e.xy,B,.042)-sd(q-e.xy,B,.042),sd(q+e.yx,B,.042)-sd(q-e.yx,B,.042))+1e-6);
 float L=pow(max(dot(n,normalize(vec2(-.62,.78))),0.),1.6),L2=pow(max(dot(n,normalize(vec2(.7,-.7))),0.),2.);
 float rim=ss(px*2.6,0.,abs(d+px*1.3)),bev=exp(min(d,0.)/.011)*ins;
 float st=q.x*.8+q.y*.62-T;float sheen=(ss(-.09,0.,st)*ss(.05,0.,st)+.6*ss(.075,.095,st)*ss(.135,.105,st))*ins;
 float y=uv.y,band=ss(.56,.86,y)*X;
 vec3 col=vec3(.62,.76,1.)*(.045+.05*ss(.4,-.5,q.x-q.y))*U*ins+vec3(.8,.9,1.)*sheen*.075*U;
 float al=(.055*U+sheen*.05*U)*ins;
 vec3 bc=sky(y);float ba=band*.9*ins;col=col*(1.-ba)+bc*ba;al=al+ba*(1.-al);
 float r=rim*(.26+.95*L+.55*L2)*mix(.35,1.,U)+bev*(.1+.42*L+.24*L2)*U;
 col+=mix(vec3(.66,.8,1.),vec3(1.),L)*r;al=min(1.,al+r*.9);k=vec4(col,al);}
else if(K==1){vec4 x=texture(t,uv);float sh=0.;k=vec4(mix(x.rgb*vec3(.93,.96,1.02),sky(uv.y),ss(.60,.84,uv.y)*.97),1.)*ins;}
else if(K==2){vec2 u=vec2(uv.x*.5,uv.y);float m=ss(.05,.95,texture(t,vec2(.5+uv.x*.5,uv.y)).r);if(uv.x<.003||uv.x>.997)m=0.;
 vec3 x=texture(t,vec2(clamp(u.x,.002,.498),u.y)).rgb;m*=ss(0.,-.004,d-.0)*1.;
 x=mix(x,x*vec3(.62,.78,1.12)+vec3(.0,.02,.1),ss(.61,.76,uv.y)*.85);k=vec4(x*m,m);}
else if(K==3){float m=0.;vec2 w=vec2((q.x-U)/.5625+.5,.48-q.y);for(int i=-2;i<=2;i++)m+=textureLod(t,vec2(clamp(.5+w.x*.5,.575,.93),clamp(w.y,.03,.97))+vec2(float(i)*.004,0.),6.).r;m*=.2*ins;k=vec4(vec3(.01,.03,.12)*m,m)*.34*X;} // her soft shadow on the wall
else if(K==4){k=texture(t,uv);}                                  // picture with its own outline
else if(K==5){float m=(textureLod(t,uv,5.).a+textureLod(t,uv,5.7).a)*.5;k=vec4(vec3(.0,.012,.08)*m,m)*.55;}   // the shadow under it
else if(K==6){float m=texture(t,uv).a;float w=ss(.16,.0,abs(uv.x-.5-X*2.6));vec3 x=mix(mix(vec3(.02,.21,.55),vec3(.30,.62,1.),U-1.),mix(vec3(.07,.60,1.),vec3(.86,.96,1.),U-1.),w);k=vec4(x*m,m);}
else if(K==7){float m=textureLod(t,uv,4.).a*.5+textureLod(t,uv,5.2).a*.7;k=vec4(vec3(.10,.42,1.)*m*.55,m*.10);}      // glow behind the logo
float a2=A;if(F>.5)a2*=.30*ss(-.80,-.545,fl);o=k*a2;}`;
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.bindAttribLocation(P,0,'a');g.linkProgram(P);g.useProgram(P);
const u={};for(const n of 'R V C H D F O S K A U X T t'.split(' '))u[n]=g.getUniformLocation(P,n);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform1i(u.t,0);
const an=g.getExtension('EXT_texture_filter_anisotropic');
const tex=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);for(const[k,z]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,z);return t};
let ready=0,seen=-1;const TX={};
const M=1.36,pic=n=>new Promise(r=>{let i=new Image;i.onload=()=>{if(n!=='plate'){const k=document.createElement('canvas');k.width=Math.round(i.width*M);k.height=Math.round(i.height+i.width*(M-1));k.getContext('2d').drawImage(i,i.width*(M-1)/2,i.width*(M-1)/2);i=k}const t=TX[n]=tex();g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);r()};i.onerror=r;i.src=`h/${n}.webp`});
const VT=tex();g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);
const film=()=>{if(v.readyState<2||v.currentTime===seen)return;seen=v.currentTime;g.bindTexture(g.TEXTURE_2D,VT);try{g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,v);g.generateMipmap(g.TEXTURE_2D);ready|=1}catch{}};

const lim=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),ss=(a,b,t)=>{const x=lim(t,a,b);return x*x*x*(x*(6*x-15)+10)},mix=(a,b,k)=>a+(b-a)*k;
let W=0,Hh=0,dpr=1,mx=0,my=0,tx=0,ty=0,t0=0,last=0,on=true,wd=false;
const size=()=>{const w=c.clientWidth,h=c.clientHeight,d=Math.min(innerWidth<901?2:1.75,devicePixelRatio||1);if(w===W&&h===Hh&&d===dpr)return;W=w;Hh=h;dpr=d;c.width=Math.round(w*d);c.height=Math.round(h*d);wd=w>900};
/* where each pane stands when the Reel is open: depth, and what rides on it */
// on a phone the stack is composed for the room it has: wide and deep in a low one, stepping down in a high one
let tall=0;const Z=()=>wd?[-.40,0,.66,1.02]:[mix(-.36,-.24,tall),0,mix(.46,.34,tall),mix(.80,.62,tall)];
const draw=(ms,pf,force)=>{size();film();if(!ready)return;
const cyc=(ms/1000)%15,O=force??(calm?1:(ss(.9,3.3,cyc)-ss(12.4,14.5,cyc))),o=O*(1-ss(0,.42,pf));
tx+=(mx-tx)*.06;ty+=(my-ty)*.06;
const box=c.parentElement.parentElement.querySelector('.stage').getBoundingClientRect(),cr=c.getBoundingClientRect();
tall=lim(box.height/box.width,.95,1.6);
// fit the stack, as it stands now, into the space beside the name
const by=mix(-.10,wd?-.585:mix(-.60,-.5,tall),o),bp=mix(0,.05,o),st=i=>ss(0,1,lim(o,[0,0,.1,.18][i],[.8,.85,.93,1][i])),z=Z(),D=z.map((d,i)=>d*st(i)+(i-1)*.004),L=wd?[0,0,0,0]:[mix(.03,.05,tall),0,mix(-.12,-.45,tall),mix(-.17,-.53,tall)].map((d,i)=>d*st(i));
let x0=9,x1=-9,y0=9,y1=-9;D.forEach((d,i)=>{for(const a of[-.292,.292])for(const b0 of[-.52,.52]){const b=b0+L[i];const x=Math.cos(by)*a+Math.sin(by)*d,y=Math.sin(bp)*Math.sin(by)*a+Math.cos(bp)*b-Math.sin(bp)*Math.cos(by)*d,w=5.2/(5.2+Math.cos(bp)*Math.sin(by)*a-Math.sin(bp)*b-Math.cos(bp)*Math.cos(by)*d);x0=Math.min(x0,x*w);x1=Math.max(x1,x*w);y0=Math.min(y0,y*w);y1=Math.max(y1,y*w)}});
const lab=wd?24:20;let H=Math.min(box.width/(x1-x0),(box.height-lab)/(y1-y0)),X=mix(box.left+box.width*(wd?.6:.5),wd?box.right-x1*H:box.left+(box.width-(x1+x0)*H)/2,ss(0,.5,o))-cr.left,Y=box.top+lab+(box.height-lab-(y1-y0)*H)/2+y1*H-cr.top;
let yaw=by+(Math.sin(ms/2600)*.02+tx*.05)*(wd?1:.6),pit=bp+Math.sin(ms/3300)*.008+ty*.035;
let al=1;const to=hero.target&&hero.target();
if(pf>0&&to){const f=ss(.08,.94,pf),y2=to.top+to.height/2-cr.top;X=mix(X,to.left+to.width/2-cr.left,f);Y=mix(Y,y2,f)-Math.sin(f*Math.PI)*Hh*.05;H=mix(H,to.height,f);yaw=yaw*(1-f)+Math.sin(f*Math.PI)*.55;pit*=1-f;al=1-ss(.93,1,pf)}
const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),R=[cy,sp*sy,-cp*sy,0,cp,sp,sy,-sp*cy,cp*cy];
g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
if(al<=0)return;
g.uniformMatrix3fv(u.R,false,R);g.uniform2f(u.V,W,Hh);g.uniform2f(u.C,X,Y);g.uniform1f(u.H,H);g.uniform1f(u.D,5.2);g.uniform1f(u.T,.05+Math.sin(ms/2400)*.16+yaw*.5);
const q=(k,t,x,y,z,w,h,a,U=1,X=0)=>{if(a<=.003)return;g.bindTexture(g.TEXTURE_2D,t||VT);g.uniform1i(u.K,k);g.uniform3f(u.O,x,y+oy,z);g.uniform2f(u.S,w,h);g.uniform1f(u.A,a*al);g.uniform1f(u.U,U);g.uniform1f(u.X,X);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
const pc=(k,t,x,y,z,w,h,a,X=0)=>q(k,t,x,y,z,w*M,h+w*(M-1),a,1,X);
let oy=0;const PX=.6,PY=1.04,e=st(2),e3=st(3),l2=ss(.55,1,e),l3=ss(.5,1,e3),fly=1-ss(.0,.5,pf);
const glass=(z,U,a,X)=>{q(0,0,0,0,z-.016*U,PX,PY,a*.55*U,U,0);q(0,0,0,0,z,PX,PY,a,U,X)};
const world=()=>{oy=L[0];
 if(TX.plate){q(0,0,0,0,D[0]-.02*o,PX,PY,.6*o,1,0);q(1,TX.plate,0,0,D[0],PX*1,PY,1,1,0);q(3,VT,0,0,D[0]+.001,PX,PY,1,.03+.05*o,mix(.55,1,o));q(0,0,0,0,D[0]+.002,PX,PY,1,o*.9,0)}
 oy=L[1];glass(D[1],o,1,.92);if(ready&1)q(2,VT,0,0,D[1]+.045*o+.001,.5625,1,1);
  oy=L[2];glass(D[2],l2,l2,.30*l2);
 if(TX.logo){const w=mix(.285,.43,l2),h=w*254/854,x=mix(0,.012,l2),y=mix(-.045,.115,l2),zz=D[2]+.05*l2+.002;pc(7,TX.logo,x,y,zz-.001,w,h,e);q(6,TX.logo,x,y,zz,w*M,h+w*(M-1),1,1+l2,Math.sin(ms/2100)*.3)}
 if(TX.b1&&TX.b2&&l2>.01){const s=mix(.12,.24,l2),k=ss(.3,1,l2),w1=Math.sin(ms/1500)*.007,w2=Math.sin(ms/1900+2)*.007;pc(5,TX.b2,-.095,.29,D[2]+.004,s,s,k*.7);pc(5,TX.b1,.125,-.215,D[2]+.004,s,s,k*.7);pc(4,TX.b2,mix(-.14,-.11,l2),mix(.1,.325,l2)+w1,D[2]+.10*l2,s,s,k);pc(4,TX.b1,mix(-.10,.11,l2),mix(-.05,-.18,l2)+w2,D[2]+.075*l2,s,s,k)}
 oy=L[3];glass(D[3],e3,l3,.55*l3);
 if(TX.title){const w=mix(.4625,.545,e3),h=w*488/888,y=mix(-.2005,-.125,e3);pc(5,TX.title,.01,y-.03,D[3]+.003,w,h,e3*.8);pc(4,TX.title,0,y,D[3]+.05*e3+.003,w,h,1)}
};
if(fly>0&&wd){g.uniform1f(u.F,1);const k=al;al*=fly;world();al=k}
g.uniform1f(u.F,0);world();
/* names of the layers, each on the corner of its own pane */
const ca=ss(.72,1,o)*(1-ss(0,.12,pf));chips.forEach((b,i)=>{const lx=i>1||wd&&i?-.27:i?-.27:wd?.085:.0,ly=.5+(wd?.028:.03)+L[i],zz=D[i],a=cy*lx+sy*zz,y1=sp*sy*lx+cp*ly-sp*cy*zz,z1=-cp*sy*lx+sp*ly+cp*cy*zz,k=5.2/(5.2-z1);
b.style.opacity=ca;b.style.transform=`translate(${Math.min(innerWidth-14-b.offsetWidth-box.left,cr.left-box.left+X+a*H*k).toFixed(1)}px,${(cr.top-box.top+Y-y1*H*k).toFixed(1)}px) translateY(-100%)`});
};
c.at=(s,pf=0,o)=>draw(s*1000,pf,o);
let pf=0;const where=()=>hero.progress?hero.progress():0;
let nap=false;hero.wake=()=>{if(nap&&on){nap=false;if(!calm)v.play().catch(()=>{});requestAnimationFrame(loop)}};
const loop=n=>{if(!on)return;if(hero.classList.contains('off')){nap=true;v.pause();return}if(!t0)t0=n;pf=where();if(!c.hold)draw(n-t0,pf);if(calm&&(ready&1))return;requestAnimationFrame(loop)};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on){if(!calm)v.play().catch(()=>{});if(!w||!last){last=1;requestAnimationFrame(loop)}}else{v.pause();if(!calm){c.width=c.height=1;W=0}}}).observe(c);
Promise.all(['plate','logo','title','b1','b2'].map(pic)).then(()=>{ready|=2;if(calm)requestAnimationFrame(loop)});
if(calm)v.addEventListener('loadeddata',()=>requestAnimationFrame(loop));
})();
