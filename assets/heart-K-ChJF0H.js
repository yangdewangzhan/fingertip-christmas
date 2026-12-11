import{W as Le,d as ne,af as _e,z as ke,n as x,E as Ee,J as De,K as We,U as Ne,V as ye,G as Ye,C as xe,p as re,O as Ue,M as Ve,g as Xe,c as je,m as v,b as se,o as m,A as le,q as ce,N as Oe,_ as He,Z as Je,Q as Ke,Y as Qe,y as Ze,aI as $e}from"./sceneMotion-DBlmB_Xk.js";const c=document.querySelector(".scene"),T=new Le({canvas:c,antialias:!0,alpha:!0,powerPreference:"high-performance"});T.setPixelRatio(Math.min(devicePixelRatio,1.7));T.setClearColor(0,0);T.outputColorSpace=ne;T.toneMapping=_e;T.toneMappingExposure=1.1;const D=new ke;D.background=new x("#050307");const y=new Ee(39,1,.1,100);y.position.set(0,.12,7.7);const j=new De(T);j.addPass(new We(D,y));const Me=new Ne(new ye(1,1),.14,.58,.47);j.addPass(Me);const f=new Ye;f.rotation.set(-.035,.2,-.015);D.add(f);const U=document.createElement("canvas");U.width=U.height=128;const ue=U.getContext("2d"),W=ue.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"#fff0d2bb");W.addColorStop(.24,"#ffd07878");W.addColorStop(.62,"#f35d3f35");W.addColorStop(1,"#ec433100");ue.fillStyle=W;ue.fillRect(0,0,128,128);const de=new xe(U);de.colorSpace=ne;const Se=new re({side:Ue,depthTest:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
        varying vec3 vDirection;
        void main() {
          vDirection=position;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
        varying vec3 vDirection;
        uniform float uTime;
        float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        void main() {
          vec3 d=normalize(vDirection);
          vec2 uv=vec2(atan(d.x,-d.z),asin(d.y));
          vec2 q=(uv-vec2(0.,-.06))*vec2(.8,1.);
          float center=exp(-length(q)*3.7);
          float fold=.075*sin(q.x*5.+uTime*.055)+.035*sin(q.x*13.-uTime*.035);
          float veil=exp(-pow((q.y-fold+.06)/.15,2.))*exp(-abs(q.x)*1.15);
          vec2 cell=floor(uv*vec2(155.,92.));
          float grain=hash(cell);
          float stars=step(.9935,grain)*exp(-length(fract(uv*vec2(155.,92.))-.5)*37.)*3.;
          float warm=step(.9992,hash(floor(uv*vec2(69.,43.)+31.)))
            *exp(-length(fract(uv*vec2(69.,43.)+31.)-.5)*22.)*2.;
          vec3 color=vec3(.003,.002,.003)
            +center*vec3(.006,.003,.002)
            +veil*vec3(.012,.006,.004)
            +stars*vec3(.29,.23,.18)
            +warm*vec3(.18,.13,.09);
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),O=new Ve(new Xe(78,48,32),Se);O.renderOrder=-2;O.frustumCulled=!1;D.add(O);const B=132e3,be=new Float32Array(B*3),Ce=new Float32Array(B*3),Ae=new Float32Array(B*3),Te=new Float32Array(B),ze=new Float32Array(B);let $=61937;const a=()=>($=Math.imul($,1664525)+1013904223>>>0,$/4294967296),Fe=t=>{const e=Math.sin(t);return{x:16*e*e*e,y:13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+6}},E=8192,_=[],A=new Float32Array(E+1);let N=null;for(let t=0;t<=E;t++){const e=Fe(t/E*Math.PI*2);_.push(e),N&&(A[t]=A[t-1]+Math.hypot(e.x-N.x,e.y-N.y)),N=e}const et=A[E],tt=new x("#ffddb0"),at=new x("#ffca7a"),ot=new x("#fff2d5"),it=new x("#db394b"),C=new je;for(let t=0;t<B;t++){const e=a()*et;let r=0,s=E;for(;r+1<s;){const l=r+s>>1;A[l]<e?r=l:s=l}const i=(e-A[r])/Math.max(1e-5,A[s]-A[r]),o={x:v.lerp(_[r].x,_[s].x,i),y:v.lerp(_[r].y,_[s].y,i)},n=a()<.22,u=n?.89+.11*Math.sqrt(a()):.12+.83*Math.sqrt(a()),h=(a()<.62?1:-1)*(n?.8+.22*a():Math.sqrt(Math.max(.025,1-u*u))*(.76+.25*a()));C.set(o.x*u+(a()-.5)*.036,o.y*u+(a()-.5)*.036,h*10.4).multiplyScalar(.112),C.y-=.055,be.set([C.x,C.y,C.z],t*3),Ce.set([(a()-.5)*7.2,(a()-.5)*5.3,(a()-.5)*5.2],t*3),Te[t]=a()*Math.PI*2,ze[t]=.7+.67*a()+.34*Math.pow(a(),3);const G=Math.pow(u,1.7),S=v.clamp((C.y+1.15)/2.5,0,1),b=tt.clone().lerp(at,.2+S*.28+a()*.17).lerp(ot,Math.pow(a(),5)*.73+G*.1).lerp(it,(1-S)*.17+(C.z<-.24?.12:0));b.multiplyScalar(.5),b.toArray(Ae,t*3)}const I=new se;I.setAttribute("position",new m(be,3));I.setAttribute("aSeedPosition",new m(Ce,3));I.setAttribute("color",new m(Ae,3));I.setAttribute("aPhase",new m(Te,1));I.setAttribute("aSize",new m(ze,1));const d=new re({transparent:!0,depthWrite:!1,blending:le,uniforms:{uTime:{value:0},uReveal:{value:0},uSpeed:{value:1},uPointScale:{value:1},uBeat:{value:0},uColorPhase:{value:0}},vertexShader:`
        attribute vec3 color;
        attribute vec3 aSeedPosition;
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform float uReveal;
        uniform float uSpeed;
        uniform float uPointScale;
        uniform float uBeat;
        uniform float uColorPhase;
        varying vec3 vTint;
        varying float vSparkle;
        varying float vDepth;
        varying float vFacing;
        void main() {
          float time = uTime * uSpeed;
          float wobble = .006 * sin(time * 1.7 + aPhase * 2.) * sin(time * .73 + aPhase);
          float reveal = smoothstep(0.,1.,uReveal);
          float approach = 1.-reveal;
          vec3 seed = aSeedPosition;
          float swirl = uTime*1.35+aPhase*2.;
          seed.xy = mat2(cos(swirl),-sin(swirl),sin(swirl),cos(swirl))*seed.xy;
          vec3 point = mix(seed,position,reveal);
          point += vec3(cos(swirl)*.20,sin(swirl*1.27)*.16,sin(swirl)*.22)*approach;
          point += vec3(sin(time+aPhase)*.08,cos(time*.8+aPhase)*.08,sin(time*.6-aPhase)*.08)*(1.-reveal);
          point.x *= 1. + uBeat * .26 + wobble;
          point.y *= 1. + uBeat * .34 + wobble;
          point.z *= 1. + uBeat * .28;
          float breathing = sin(time * 2. + aPhase * 3. + position.x * 2.4) * .018;
          point += normalize(position + vec3(.001)) * breathing;
          vec4 view = modelViewMatrix * vec4(point, 1.);
          gl_Position = projectionMatrix * view;
          float depth = clamp((point.z + .8) / 1.5, 0., 1.);
          vDepth = depth;
          vec3 normal = normalize(vec3(point.x*.48,point.y*.40,point.z*1.4)+vec3(.001));
          vec3 light = normalize(mat3(viewMatrix)*vec3(-.46,.64,.72));
          vec3 viewNormal = normalize(mat3(viewMatrix*modelMatrix)*normal);
          vFacing = smoothstep(-.18,.64,viewNormal.z);
          float diffuse = .46 + .60*max(0.,dot(viewNormal,light)) + .12*max(0.,dot(viewNormal,vec3(.45,.18,-.8)));
          vec3 warmTint=vec3(1.,.83,.56);
          vec3 whiteTint=vec3(1.,.96,.87);
          vec3 redTint=vec3(1.,.105,.12);
          vec3 phaseTint=uColorPhase<1. ? mix(warmTint,whiteTint,uColorPhase) : mix(whiteTint,redTint,uColorPhase-1.);
          vTint = color * phaseTint * diffuse;
          vSparkle = .48 + .52 * pow(.5 + .5 * sin(time * 2.5 + aPhase * 4. + position.y * 5.), 8.);
          gl_PointSize = clamp(aSize * uPointScale * (10.2 / -view.z) * (1. + uBeat * .16), 1.9, 17.);
        }
      `,fragmentShader:`
        varying vec3 vTint;
        varying float vSparkle;
        varying float vDepth;
        varying float vFacing;
        void main() {
          vec2 point = gl_PointCoord - .5;
          float radius = length(point) * 2.;
          if (radius > 1.) discard;
          float center = exp(-radius * radius * 17.);
          float aura = exp(-radius * radius * 4.8);
          float crisp = 1. - smoothstep(.27, 1., radius);
          vec3 color = vTint * (crisp * .63 + center * (1. + vSparkle * .5) + aura * .22);
          float alpha = (crisp * .56 + aura * .07 + center * .48)
            * (.64 + vDepth * .26) * (.30 + .70*vFacing) * vSparkle;
          gl_FragColor = vec4(color, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),Re=new ce(I,d);Re.renderOrder=2;f.add(Re);const P=new se,V=new re({transparent:!0,depthWrite:!1,blending:Oe,uniforms:{photoAtlas:{value:null},atlasGrid:{value:new ye(1,1)},uPointScale:{value:1},uBeat:{value:0},uTime:{value:0},uColorPhase:{value:0},uReveal:{value:0}},vertexShader:`
        attribute float aSize;
        attribute float aPhase;
        attribute float aPhotoIndex;
        attribute vec3 aSeedPosition;
        uniform vec2 atlasGrid;
        uniform float uPointScale;
        uniform float uBeat;
        uniform float uTime;
        uniform float uReveal;
        varying vec2 vAtlasBase;
        varying float vReveal;
        void main() {
          vec2 cell=vec2(mod(aPhotoIndex,atlasGrid.x),floor(aPhotoIndex/atlasGrid.x));
          vAtlasBase=cell/atlasGrid;
          vReveal=smoothstep(0.,1.,uReveal);
          vec3 point=mix(aSeedPosition,position,vReveal);
          point.xy*=1.+uBeat*.12;
          point.z*=1.+uBeat*.20;
          point+=normalize(position+vec3(.001))*sin(uTime*1.8+aPhase)*.01;
          vec4 view=modelViewMatrix*vec4(point,1.);
          gl_Position=projectionMatrix*view;
          gl_PointSize=clamp(aSize*uPointScale*(8.5/-view.z),4.,19.);
        }
      `,fragmentShader:`
        uniform sampler2D photoAtlas;
        uniform vec2 atlasGrid;
        uniform float uColorPhase;
        varying vec2 vAtlasBase;
        varying float vReveal;
        void main() {
          float radius=length((gl_PointCoord-.5)*2.);
          if(radius>1.) discard;
          vec2 uv=vAtlasBase+(vec2(.035)+gl_PointCoord*.93)/atlasGrid;
          vec4 photo=texture2D(photoAtlas,uv);
          float disc=1.-smoothstep(.84,1.,radius);
          float rim=1.-smoothstep(.015,.085,abs(radius-.88));
          vec3 warm=vec3(1.,.88,.68);
          vec3 red=vec3(1.,.72,.62);
          vec3 tint=mix(warm,red,clamp(uColorPhase*.5,0.,1.));
          vec3 photograph=pow(max(photo.rgb,vec3(.001)),vec3(1.24));
          vec3 color=photograph*tint+vec3(1.,.76,.48)*rim*.035;
          float alpha=photo.a*disc*.72+rim*.075;
          gl_FragColor=vec4(color,alpha*step(.025,vReveal));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),g=new ce(P,V);g.visible=!1;g.renderOrder=1;f.add(g);let p=null;function pe(t){const e=document.createElement("canvas"),r=Math.ceil(Math.sqrt(t.length)),s=Math.ceil(t.length/r),i=128;e.width=r*i,e.height=s*i;const o=e.getContext("2d");t.forEach((l,M)=>{const w=M%r,z=Math.floor(M/r),q=w*i,Z=z*i,he=Math.max((i-8)/l.width,(i-8)/l.height),ve=l.width*he,fe=l.height*he;o.save(),o.beginPath(),o.arc(q+i/2,Z+i/2,i*.45,0,Math.PI*2),o.clip(),o.drawImage(l,q+(i-ve)/2,Z+(i-fe)/2,ve,fe),o.restore(),o.beginPath(),o.arc(q+i/2,Z+i/2,i*.455,0,Math.PI*2),o.strokeStyle="rgba(255,232,197,.88)",o.lineWidth=2.3,o.stroke()}),p==null||p.dispose(),p=new xe(e),p.colorSpace=ne,p.flipY=!1,p.generateMipmaps=!0,p.minFilter=Ze,V.uniforms.photoAtlas.value=p,V.uniforms.atlasGrid.value.set(r,s);const n=Math.min(1800,Math.max(1600,t.length*48)),u=new Float32Array(n*3),h=new Float32Array(n*3),G=new Float32Array(n),S=new Float32Array(n),b=new Float32Array(n);for(let l=0;l<n;l++){const M=a()*Math.PI*2,w=Fe(M),z=.2+.77*Math.sqrt(a()),q=(a()<.62?1:-1)*Math.sqrt(Math.max(.025,1-z*z))*(.78+.32*a());u.set([w.x*z*.112,w.y*z*.112-.055,q],l*3),h.set([(a()-.5)*7,(a()-.5)*5,(a()-.5)*5],l*3),G[l]=1.55+a()*.42,S[l]=a()*Math.PI*2,b[l]=Math.floor(a()*t.length)}P.setAttribute("position",new m(u,3)),P.setAttribute("aSeedPosition",new m(h,3)),P.setAttribute("aSize",new m(G,1)),P.setAttribute("aPhase",new m(S,1)),P.setAttribute("aPhotoIndex",new m(b,1)),P.setDrawRange(0,n),P.computeBoundingSphere(),g.visible=!0,c.dataset.photoParticles=String(n)}function nt(){const t=document.createElement("canvas");t.width=640,t.height=400;const e=t.getContext("2d"),r=e.createLinearGradient(0,0,0,400);r.addColorStop(0,"#27345f"),r.addColorStop(.57,"#d982ae"),r.addColorStop(1,"#f3c6c6"),e.fillStyle=r,e.fillRect(0,0,640,400),e.fillStyle="#f9e9d2",e.beginPath(),e.arc(440,106,39,0,Math.PI*2),e.fill(),e.fillStyle="#26304a",e.beginPath(),e.moveTo(0,265),e.lineTo(127,170),e.lineTo(239,266),e.lineTo(374,145),e.lineTo(640,285),e.lineTo(640,400),e.lineTo(0,400),e.fill(),e.fillStyle="#f6d6cf",e.beginPath(),e.arc(307,218,57,0,Math.PI*2),e.fill(),e.fillStyle="#e9a5b6",e.beginPath(),e.ellipse(310,352,104,108,0,Math.PI,Math.PI*2),e.fill(),e.fillStyle="#594559",e.beginPath(),e.arc(307,206,59,Math.PI,Math.PI*2),e.fill(),e.fillStyle="#fff0d5";for(let s=0;s<36;s++){const i=s*83%640,o=28+s*47%155;e.globalAlpha=.25+s*17%60/100,e.beginPath(),e.arc(i,o,s%7===0?2.8:1.3,0,Math.PI*2),e.fill()}return e.globalAlpha=1,t}document.querySelector("#photo-files").addEventListener("change",async t=>{const e=Array.from(t.target.files||[]).slice(0,8);if(!e.length)return;const r=await Promise.all(e.map(s=>new Promise((i,o)=>{const n=new Image;n.onload=()=>i(n),n.onerror=o,n.src=URL.createObjectURL(s)})));pe(r)});const Be=new URLSearchParams(location.search).has("embed"),me=Be?null:nt();me&&pe([me]);const te=new He({map:de,color:"#ffd078",transparent:!0,opacity:.09,blending:le,depthWrite:!1}),H=new Je(te);H.scale.set(3,2.6,1);H.position.z=-1.4;f.add(H);const J=3600,Ie=new Float32Array(J*3),F=new Float32Array(J*3),rt=new x("#ffd99f"),st=new x("#e8494e");for(let t=0;t<J;t++)Ie.set([(a()-.5)*18,-1.7-a()*1.2,-1-a()*8],t*3),rt.clone().lerp(st,a()*.72).toArray(F,t*3);const ee=F.slice(),K=new se;K.setAttribute("position",new m(Ie,3));K.setAttribute("color",new m(F,3));const ae=new ce(K,new Ke({size:.045,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1,blending:le}));D.add(ae);let k;const lt=new $e,we=document.querySelector("#heartbeat"),ct=document.querySelector("#heartbeat-value");we.addEventListener("input",()=>{const t=Number(we.value);d.uniforms.uSpeed.value=t,ct.value=t<.88?"舒缓":t>1.2?"轻快":"自然"});let Q=!1,oe=0,ie=0,R=-.055,X=.3,ge=0,Y=0,L=0;window.addEventListener("message",async t=>{if(!Be||t.origin!==window.location.origin||t.source!==window.parent)return;const e=t.data;if((e==null?void 0:e.type)==="rotate"&&(X+=Number(e.yaw)||0,R=v.clamp(R+(Number(e.pitch)||0),-.66,.66)),(e==null?void 0:e.type)==="flight"&&(Y=e.enabled?1:0,Y&&!k&&(k=Qe(y,de))),(e==null?void 0:e.type)==="reset"&&(R=-.055,X=.3,Y=0),(e==null?void 0:e.type)!=="sync-photos"||!Array.isArray(e.photos))return;const r=++ge,s=e.photos.filter(n=>typeof(n==null?void 0:n.url)=="string"),i=await Promise.all(s.map(n=>new Promise(u=>{const h=new Image;h.onload=()=>u(h),h.onerror=()=>u(null),h.src=n.url})));if(r!==ge)return;const o=i.filter(Boolean);c.dataset.albumPhotos=String(o.length),o.length?pe(o):(p==null||p.dispose(),p=null,V.uniforms.photoAtlas.value=null,P.setDrawRange(0,0),g.visible=!1,c.dataset.photoParticles="0"),c.dataset.photoSource=o.length?"album":"sample"});c.addEventListener("pointerdown",t=>{Q=!0,oe=t.clientX,ie=t.clientY,c.setPointerCapture(t.pointerId)});c.addEventListener("pointermove",t=>{Q&&(X+=(t.clientX-oe)*.007,R=v.clamp(R+(t.clientY-ie)*.006,-.66,.66),oe=t.clientX,ie=t.clientY)});const ut=()=>{Q=!1};c.addEventListener("pointerup",ut);c.addEventListener("pointercancel",()=>{Q=!1});let Pe=0;const Ge=()=>{const t=lt.getElapsedTime(),e=t*d.uniforms.uSpeed.value%1.43,r=Math.exp(-Math.pow((e-.17)/.078,2)),s=.6*Math.exp(-Math.pow((e-.4)/.102,2)),i=Math.min(1,r+s),o=i*i,n=Math.max(0,Math.min(.06,t-Pe));Pe=t,L+=(Y-L)*(1-Math.exp(-n*3.7)),d.uniforms.uTime.value=t,d.uniforms.uBeat.value+=(o-d.uniforms.uBeat.value)*(1-Math.exp(-n*(o>d.uniforms.uBeat.value?23:8.5)));const u=t<4.25?0:t<5.7?(t-4.25)/1.45:Math.min(2,1+(t-5.7)/.72),h=v.smoothstep(t,.25,2.7);d.uniforms.uColorPhase.value=u,d.uniforms.uReveal.value=h,g.material.uniforms.uTime.value=t,g.material.uniforms.uPointScale.value=d.uniforms.uPointScale.value,g.material.uniforms.uBeat.value=d.uniforms.uBeat.value,g.material.uniforms.uColorPhase.value=u,g.material.uniforms.uReveal.value=h,c.dataset.beat=d.uniforms.uBeat.value.toFixed(3),c.dataset.elapsed=t.toFixed(2),c.dataset.colorPhase=u.toFixed(2),c.dataset.rotationX=f.rotation.x.toFixed(3),c.dataset.rotationY=f.rotation.y.toFixed(3),f.rotation.y+=(X+t*.045-f.rotation.y)*.025,f.rotation.x+=(R+Math.sin(t*.2)*.12-f.rotation.x)*.025,f.scale.setScalar(1-.44*L);const S=29*Math.tan(v.degToRad(y.fov*.5));k==null||k(t,0,L,S*Math.min(y.aspect,1)),c.dataset.birds=L.toFixed(3),O.position.copy(y.position),Se.uniforms.uTime.value=t;const b=new x("#ffd184").lerp(new x("#f3424d"),v.clamp(u/2,0,1));te.color.copy(b),te.opacity=.08+o*.1,H.scale.set(3+o*.22,2.6+o*.18,1),ae.rotation.y=t*.009,ae.rotation.x=Math.sin(t*.1)*.018;const l=v.smoothstep(u,1,2);for(let M=0;M<J;M++){const w=M*3;F[w]=v.lerp(ee[w],.78,l),F[w+1]=v.lerp(ee[w+1],.055,l),F[w+2]=v.lerp(ee[w+2],.08,l)}K.attributes.color.needsUpdate=!0,j.render(),requestAnimationFrame(Ge)};function qe(){const t=Math.max(1,c.clientWidth),e=Math.max(1,c.clientHeight);y.aspect=t/e,y.fov=t/e<.68?54:39,y.updateProjectionMatrix(),T.setSize(t,e,!1),j.setSize(t,e),d.uniforms.uPointScale.value=Math.min(devicePixelRatio,1.7)*Math.max(1,e/800),Me.strength=t<650?.28:.34}window.addEventListener("resize",qe,{passive:!0});qe();Ge();
