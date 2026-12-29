// BFY · Şahin şehirde — film katmanı: mercek bulanıklığı, 180° örtücü bulanıklığı, ışık taşması, renk, kenar kararması, gren
export function filmKur(T, R) {
  const sahne = new T.Scene(), kam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const m0 = new T.Mesh(g); m0.frustumCulled = false; sahne.add(m0);
  const mk = (un, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), vertexShader: 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'precision highp float;varying vec2 u;' + f });
  const rt = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, ...o });
  let ana = null, yari = rt(), dof = rt(), W = 4, H = 4, msN = -1; const inis = [0, 1, 2, 3, 4].map(() => rt()), cikis = [0, 1, 2, 3].map(() => rt());
  const DER = 'uniform sampler2D tD;uniform vec2 uNF;float uz(vec2 p){float z=texture2D(tD,p).r*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}';
  const on = mk({ tC: null, tD: null, uNF: new T.Vector2(), uO: 7, uK: 1, px: new T.Vector2() }, DER + 'uniform sampler2D tC;uniform float uO,uK;uniform vec2 px;void main(){vec4 c=texture2D(tC,u);float d=uz(u);float k=clamp(uK*(d-uO)/d,-uK*.5,uK);k=sign(k)*max(0.,abs(k)-.35);if(c.a<.5)k=0.;gl_FragColor=vec4(min(c.rgb,vec3(14.)),k);}');
  const dm = mk({ tY: null, px: new T.Vector2(), uEn: 1 }, 'uniform sampler2D tY;uniform vec2 px;uniform float uEn;void main(){vec4 o=texture2D(tY,u);vec3 c=o.rgb;float t=1.;float a=0.;float r=.6;float yay=0.;a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*2.4;for(int i=0;i<44;i++){a+=2.39996;r+=1./r;float q=r/9.5*uEn;vec4 s=texture2D(tY,u+vec2(cos(a),sin(a))*q*px);float w=smoothstep(q-1.,q+.6,abs(s.a));if(s.a>o.a)w=min(w,smoothstep(q-1.,q+.6,abs(o.a)));c+=s.rgb*w;t+=w;yay=max(yay,w*step(s.a,-.2));}gl_FragColor=vec4(c/t,max(abs(o.a),yay));}');
  const ind = mk({ tC: null, px: new T.Vector2(), uE: 0 }, 'uniform sampler2D tC;uniform vec2 px;uniform float uE;vec3 a(vec2 o){return min(texture2D(tC,u+o*px).rgb,vec3(30.));}void main(){vec3 c=a(vec2(0.))*.25+(a(vec2(-1.,-1.))+a(vec2(1.,-1.))+a(vec2(-1.,1.))+a(vec2(1.,1.)))*.125+(a(vec2(-1.8,0.))+a(vec2(1.8,0.))+a(vec2(0.,1.8))+a(vec2(0.,-1.8)))*.0625;if(uE>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uE*.6,uE*1.8,l);}gl_FragColor=vec4(c,1.);}');
  const cik = mk({ tC: null, tA: null, px: new T.Vector2() }, 'uniform sampler2D tC,tA;uniform vec2 px;vec3 a(vec2 o){return texture2D(tC,u+o*px).rgb;}void main(){vec3 c=a(vec2(0.))*.25+(a(vec2(-1.,0.))+a(vec2(1.,0.))+a(vec2(0.,1.))+a(vec2(0.,-1.)))*.125+(a(vec2(-1.,-1.))+a(vec2(1.,-1.))+a(vec2(-1.,1.))+a(vec2(1.,1.)))*.0625;gl_FragColor=vec4(c*.9+texture2D(tA,u).rgb,1.);}');
  const son = mk({ tC: null, tY: null, tB: null, tD: null, uNF: new T.Vector2(), uTers: new T.Matrix4(), uOnce: new T.Matrix4(), uHiz: 0, uFilm: 1, uDof: 1, uT: 0, uBoy: new T.Vector2(), uP: 1 }, DER + `uniform sampler2D tC,tY,tB;uniform mat4 uTers,uOnce;uniform float uHiz,uFilm,uDof,uT,uP;uniform vec2 uBoy;
    float r1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec4 al(vec2 p){vec4 c=texture2D(tC,p);if(uDof>.5){vec4 y=texture2D(tY,p);c.rgb=mix(c.rgb,y.rgb,smoothstep(.15,.9,y.a));}return c;}
    vec3 ton(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec4 c=al(u);
      if(uHiz>0.&&c.a>.5){float z=texture2D(tD,u).r;vec4 q=uTers*vec4(vec3(u,z)*2.-1.,1.);vec4 o=uOnce*vec4(q.xyz/q.w,1.);vec2 v=(u-(o.xy/o.w*.5+.5))*uHiz;float l=length(v*uBoy)/uBoy.y;v*=min(1.,.045/max(l,1e-5));if(l*uBoy.y>.8){float j=r1(gl_FragCoord.xy+fract(uT)*91.)-.5;vec3 t=c.rgb;float w=1.;for(int i=0;i<10;i++){float f=(float(i)+.5+j)/10.-.5;vec4 s=al(u+v*f);float k=step(.5,s.a);t+=s.rgb*k;w+=k;}c.rgb=t/w;}}
      vec3 x=c.rgb*uP;vec3 b=texture2D(tB,u).rgb*uP;
      if(uFilm>0.){x+=b*.115*uFilm;float L=dot(x,vec3(.3,.55,.15));float g=clamp(1.-L*3.4,0.,1.)*uFilm;x=x*(1.+g*vec3(-.26,.03,.24))+g*vec3(0.,.0016,.0036);x*=1.+clamp(L*1.2,0.,1.)*vec3(.13,0.,-.16)*uFilm;}else x+=b*.02;
      vec3 y=pow(ton(x),vec3(1./2.2));
      if(uFilm>0.){vec3 k=clamp((y-.022)*1.045,0.,1.);k+=(k-.42)*.2*clamp(1.-abs(k-.5)*1.7,0.,1.);float m=dot(k,vec3(.33));k=mix(vec3(m),k,1.12);vec2 d=(u-.5)*vec2(min(1.25,uBoy.x/uBoy.y),1.);k*=1.-.52*pow(clamp(length(d)-.24,0.,1.),1.55)*1.9;float n=r1(gl_FragCoord.xy+fract(uT*7.31)*517.)+r1(gl_FragCoord.yx+fract(uT*3.7)*311.)-1.;k+=n*.021*(1.08-m);y=mix(y,k,uFilm);}
      gl_FragColor=vec4(y+(r1(gl_FragCoord.xy)-.5)/255.,1.);}`);
  const cizdir = (m, h) => { m0.material = m; R.setRenderTarget(h); R.render(sahne, kam); };
  const VP = new T.Matrix4(), once = new T.Matrix4(); let ilk = true;
  return {
    boyut(w, h, ms) { W = w; H = h; if (msN !== ms) { ana?.dispose(); ana?.depthTexture?.dispose(); ana = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: ms, depthTexture: new T.DepthTexture(w, h, T.UnsignedIntType), minFilter: T.LinearFilter, magFilter: T.LinearFilter }); msN = ms; } else ana.setSize(w, h); const a = w >> 1 || 1, b = h >> 1 || 1; yari.setSize(a, b); dof.setSize(a, b); inis.forEach((r, i) => r.setSize(Math.max(1, w >> i + 1), Math.max(1, h >> i + 1))); cikis.forEach((r, i) => r.setSize(Math.max(1, w >> i + 1), Math.max(1, h >> i + 1))); ilk = true; },
    sifirla() { ilk = true; },
    ciz(sc, cam, dt, { odak, sinema, OZ, kal, t }) {
      R.setRenderTarget(ana); R.clear(); R.render(sc, cam); VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); if (ilk) { once.copy(VP); ilk = false; }
      const dofVar = OZ.mercek > 0 && (kal < 2 || sinema > .5), px = Math.min(W, H) / 1080 * .5;
      if (dofVar) { const o = on.uniforms, K = (sinema * 30 + (1 - sinema) * 5) * px * OZ.mercek * (H > W ? 1.25 : 1); o.tC.value = ana.texture; o.tD.value = ana.depthTexture; o.uNF.value.set(cam.near, cam.far); o.uO.value = odak; o.uK.value = K; cizdir(on, yari); dm.uniforms.tY.value = yari.texture; dm.uniforms.px.value.set(2 / W, 2 / H); dm.uniforms.uEn.value = K; cizdir(dm, dof); }
      let k = dofVar ? dof.texture : ana.texture; inis.forEach((r, i) => { ind.uniforms.tC.value = k; ind.uniforms.px.value.set(1 / (W >> i || 1), 1 / (H >> i || 1)); ind.uniforms.uE.value = i ? 0 : .8; cizdir(ind, r); k = r.texture; });
      for (let i = 3; i >= 0; i--) { cik.uniforms.tC.value = k; cik.uniforms.tA.value = inis[i].texture; cik.uniforms.px.value.set(1.2 / (W >> i + 2 || 1), 1.2 / (H >> i + 2 || 1)); cizdir(cik, cikis[i]); k = cikis[i].texture; }
      const s = son.uniforms; s.tC.value = ana.texture; s.tY.value = dof.texture; s.tB.value = k; s.tD.value = ana.depthTexture; s.uTers.value.copy(VP).invert(); s.uOnce.value.copy(once); s.uHiz.value = OZ.hareket && dt > 0 ? Math.min(1.6, (1 / 60) / dt) * OZ.hareket : 0; s.uFilm.value = OZ.film; s.uDof.value = dofVar ? 1 : 0; s.uT.value = t; s.uBoy.value.set(W, H); s.uP.value = OZ.malzeme ? 1.85 : 1; cizdir(son, null); once.copy(VP);
    }
  };
}
