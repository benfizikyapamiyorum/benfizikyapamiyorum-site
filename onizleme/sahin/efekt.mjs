import * as T from '../../bfy-three.module.min.js';
import {TireSmoke} from '../../bfy-tire-smoke.mjs?v=20261113-grip1';
function glow(stops){const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);stops.forEach(([p,v])=>g.addColorStop(p,v));q.fillStyle=g;q.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;}
// Sparks: one additive Points draw with a fixed pool.
export class Sparks{
 constructor(scene,n=90){this.n=n;this.cursor=0;this.life=new Float32Array(n);this.vel=new Float32Array(n*3);
  const g=this.geometry=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));
  this.mesh=new T.Points(g,new T.PointsMaterial({size:.13,map:glow([[0,'#ffffff'],[.3,'#ffffffcc'],[1,'#ffffff00']]),toneMapped:false,vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));this.mesh.frustumCulled=false;this.mesh.visible=false;this.mesh.renderOrder=3;scene.add(this.mesh);}
 emit(x,y,z,vx,vz,count){const p=this.geometry.attributes.position;for(let k=0;k<count;k++){const i=this.cursor;this.cursor=(i+1)%this.n;this.life[i]=.35+Math.random()*.4;p.setXYZ(i,x+(Math.random()-.5)*1.6,y+Math.random()*.3,z+(Math.random()-.5)*.4);this.vel[i*3]=vx*.75+(Math.random()-.5)*5;this.vel[i*3+1]=1+Math.random()*3.6;this.vel[i*3+2]=vz*.75+(Math.random()-.5)*5;}this.mesh.visible=true;}
 update(dt){if(!this.mesh.visible)return;const p=this.geometry.attributes.position,c=this.geometry.attributes.color;let any=false;for(let i=0;i<this.n;i++){if(this.life[i]<=0){c.setXYZ(i,0,0,0);continue;}any=true;this.life[i]-=dt;this.vel[i*3+1]-=9.8*dt;p.setXYZ(i,p.getX(i)+this.vel[i*3]*dt,Math.max(.03,p.getY(i)+this.vel[i*3+1]*dt),p.getZ(i)+this.vel[i*3+2]*dt);const a=Math.max(0,Math.min(1,this.life[i]*2.6));c.setXYZ(i,a,a*a*.62,a*a*a*.16);}p.needsUpdate=c.needsUpdate=true;this.mesh.visible=any;}
 reset(){this.life.fill(0);this.mesh.visible=false;}
 dispose(){this.mesh.removeFromParent();this.geometry.dispose();this.mesh.material.dispose();}
}
// Soft billowing tyre smoke: a smooth cloud texture and a light level that follows the scene.
function cloudy(s,tint,strength){
 const c=document.createElement('canvas');c.width=c.height=96;const q=c.getContext('2d');
 for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*20,x=48+Math.cos(a)*r,y=48+Math.sin(a)*r,w=16+(i*7%9),g=q.createRadialGradient(x,y,0,x,y,w);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(0,0,96,96);}
 s.texture.dispose();s.texture=new T.CanvasTexture(c);const u=s.material.uniforms;u.cloud.value=s.texture;u.tint={value:new T.Vector3(...tint)};
 s.material.fragmentShader=`uniform sampler2D cloud;uniform vec3 tint;varying float opacity;void main(){float a=texture2D(cloud,gl_PointCoord).a*opacity*${strength};if(a<.006)discard;gl_FragColor=vec4(tint,a);}`;s.material.needsUpdate=true;
 const quality=s.setQuality.bind(s);s.setQuality=high=>{quality(high);u.maxSize.value=high?170:110;};u.maxSize.value=170;
 // Air dragged along by the car carries the smoke for a moment before it hangs over the road.
 s.wind=[0,0];const spawn=s.spawn.bind(s),step=s.update.bind(s);
 s.spawn=(x,z,power)=>{const i=s.cursor%s.limit;spawn(x,z,power);s.velocity[i*3]+=s.wind[0]*.62;s.velocity[i*3+2]+=s.wind[1]*.62;};
 s.update=(dt,contacts,vx=0,vz=0)=>{s.wind[0]=vx;s.wind[1]=vz;const k=Math.exp(-Math.min(.04,dt)*1.9);for(let i=0;i<s.capacity;i++){s.velocity[i*3]*=k;s.velocity[i*3+2]*=k;}step(dt,contacts);};
 s.setNight=dark=>u.tint.value.set(...tint).multiplyScalar(dark?.30:1);return s;
}
export function makeSmoke(scene){return cloudy(new TireSmoke(scene),[.80,.82,.83],'.80');}
// Earth-coloured dust for wheels on the grass, sharing the smoke implementation.
export function makeDust(scene){return cloudy(new TireSmoke(scene,64),[.50,.43,.31],'.70');}
// Exhaust flame hangs from the tail pipe of the Şahin body.
export function makeFlame(body){
 const group=new T.Group();group.position.set(-2.36,.31,.58);body.add(group);
 // Soft billboards look like burning gas from every camera angle.
 const map=glow([[0,'#fffbe6'],[.16,'#ffd27a'],[.42,'#ff7a1ecc'],[.72,'#d8380e55'],[1,'#a0200000']]),core=glow([[0,'#ffffff'],[.3,'#9fd0ffdd'],[1,'#2f7dff00']]);
 const puff=(tex,x,size)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));s.position.x=x;s.scale.set(size,size,1);s.userData.size=size;group.add(s);return s;};
 puff(map,-.10,.34);puff(map,-.30,.27);puff(map,-.48,.18);puff(core,-.04,.17);group.visible=false;let pop=0;
 return{pop(){pop=.13;},update(dt,boost){pop=Math.max(0,pop-dt);group.visible=boost||pop>0;if(group.visible){const s=(boost?1.25:.8);group.scale.x=boost?.8+Math.random()*.5:.5;for(const p of group.children){const k=p.userData.size*s*(.75+Math.random()*.5);p.scale.set(k,k,1);}}}};
}
// Wind and nitro hiss from one shared noise loop, routed through the engine limiter and mute.
export class Wind{
 constructor(engine){this.engine=engine;this.ready=false;}
 start(){const c=this.engine.context;if(this.ready||!c||!this.engine.limiter)return;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  this.source=c.createBufferSource();this.source.buffer=b;this.source.loop=true;const lane=(type,f,q)=>{const n=c.createBiquadFilter(),g=c.createGain();n.type=type;n.frequency.value=f;n.Q.value=q;g.gain.value=0;this.source.connect(n);n.connect(g);g.connect(this.engine.limiter);return g;};
  this.wind=lane('bandpass',520,.5);this.hiss=lane('highpass',2600,.4);this.rumble=lane('lowpass',95,.9);this.source.start();this.ready=true;}
 update(speed,boost,rough){if(!this.ready)return;const t=this.engine.context.currentTime,s=Math.min(1,speed/62);this.wind.gain.setTargetAtTime(s*s*.20,t,.12);this.hiss.gain.setTargetAtTime(boost?.11:0,t,boost?.04:.12);this.rumble.gain.setTargetAtTime(rough*.9,t,.04);}
}
// Translucent best-run car. One shared material; geometry is reused from the Şahin.
export function makeGhost(source){
 // Everything shares one material, so positions are merged into a single draw call.
 const points=[],v=new T.Vector3();source.updateMatrixWorld(true);const inv=source.matrixWorld.clone().invert(),m=new T.Matrix4();
 source.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.visible||o.material?.transparent)return;const p=o.geometry.attributes.position,index=o.geometry.index,n=index?index.count:p.count;m.multiplyMatrices(inv,o.matrixWorld);for(let i=0;i<n;i++){v.fromBufferAttribute(p,index?index.getX(i):i).applyMatrix4(m);points.push(v.x,v.y,v.z);}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));const ghost=new T.Mesh(g,new T.MeshBasicMaterial({color:'#8fdcff',transparent:true,opacity:.10,depthWrite:false,blending:T.AdditiveBlending}));ghost.visible=false;return ghost;
}
export function buzz(pattern,on=true){if(on)try{navigator.vibrate?.(pattern);}catch{}}
