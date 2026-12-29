import {Vegetation} from '../bfy-drive-vegetation.mjs?v=20261113-real1';
import {batchStaticMeshes} from '../bfy-mesh-batch.mjs';
import * as T from '../bfy-three.module.min.js';
import {makeTrack} from './pist.mjs?v=20261223-1';
import {HDRLoader} from '../bfy-hdr-loader.mjs';
export function buildWorld(renderer){
 let isNight=false,hdrSky=null;const scene=new T.Scene();scene.background=new T.Color('#c4d0cc');scene.fog=new T.Fog('#c4d0cc',180,900);
 const {curve,length,curvatureAt}=makeTrack();
 const sample=s=>{const u=((s%length)+length)%length/length,p=curve.getPointAt(u),t=curve.getTangentAt(u).normalize(),n=new T.Vector3(-t.z,0,t.x),a=curve.getTangentAt((u+.002)%1),b=curve.getTangentAt((u-.002+1)%1);const curvature=Math.atan2(b.x*a.z-b.z*a.x,b.x*a.x+b.z*a.z)/(.004*length);return{p,t,n,curvature};};
 const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;scene.add(o);return o;};
 const box=(x,y,z,w,h,d,m)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
 const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const grass=mat('#485c38'),asphalt=mat('#373d3c'),white=mat('#deded0'),red=mat('#a74c37'),steel=mat('#929d9a',.36,.6);
 // Fine asphalt grain with worn rubber streaks, repeated in metres along the road.
 const cv=document.createElement('canvas');cv.width=cv.height=512;const q=cv.getContext('2d');q.fillStyle='#515756';q.fillRect(0,0,512,512);let seed=203;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<26000;i++){const c=60+Math.floor(rnd()*65);q.fillStyle=`rgba(${c},${c+2},${c},.35)`;q.fillRect(rnd()*512,rnd()*512,rnd()*2+1,rnd()*2+1);}
 for(const x of [130,170,330,370]){q.fillStyle='#17202018';q.fillRect(x,0,9,512);}const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());asphalt.map=tex;asphalt.color.set('#b7bab5');
 const gc=document.createElement('canvas');gc.width=gc.height=256;const gq=gc.getContext('2d');gq.fillStyle='#87976b';gq.fillRect(0,0,256,256);for(let i=0;i<14000;i++){gq.fillStyle=rnd()>.5?'#c1ba8b35':'#28432645';gq.fillRect(rnd()*256,rnd()*256,1+rnd()*5,1+rnd()*3);}const gt=new T.CanvasTexture(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(400,400);gt.colorSpace=T.SRGBColorSpace;grass.map=gt;grass.color.set('#91a37b');
 const ribbon=(offset,width,material,y=.015,segments=900)=>{const p=[],uv=[],idx=[];for(let i=0;i<=segments;i++){const at=sample(i/segments*length);for(const edge of [-1,1]){const v=at.p.clone().addScaledVector(at.n,offset+edge*width/2);p.push(v.x,y,v.z);uv.push((edge+1)*.5,i/segments*length/16);}if(i<segments){const j=i*2;idx.push(j,j+1,j+2,j+1,j+3,j+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,material);};
 ribbon(0,15,asphalt);for(const s of [-1,1])ribbon(s*6.8,.15,white,.025);
 // A narrow granular shoulder and worn kerbs add depth with static geometry only.
 const sc=document.createElement('canvas');sc.width=sc.height=128;const sqc=sc.getContext('2d');sqc.fillStyle='#888778';sqc.fillRect(0,0,128,128);for(let i=0;i<2600;i++){sqc.fillStyle=i%2?'#3f45434d':'#dfd5b65c';sqc.fillRect(rnd()*128,rnd()*128,1+rnd()*2,1+rnd()*2);}const st=new T.CanvasTexture(sc);st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(1,12);st.colorSpace=T.SRGBColorSpace;const shoulder=mat('#8b8c7d');shoulder.map=st;for(const side of [-1,1])ribbon(side*8.18,.65,shoulder,.008);
 const dummy=new T.Object3D();
 function instances(geometry,material,transforms){const o=new T.InstancedMesh(geometry,material,transforms.length);transforms.forEach((v,i)=>{dummy.position.set(v.x,v.y,v.z);dummy.rotation.set(0,v.angle||0,0);dummy.scale.set(v.sx||1,v.sy||1,v.sz||1);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);});o.receiveShadow=true;scene.add(o);return o;}
 const lines=[],kerbs=[[],[]],rails=[],lamps=[];
 for(let d=0;d<length;d+=6){const a=sample(d),angle=-Math.atan2(a.t.z,a.t.x);if(Math.floor(d/6)%2===0)lines.push({x:a.p.x,y:.027,z:a.p.z,angle});for(const side of [-1,1]){let p=a.p.clone().addScaledVector(a.n,side*7.45);kerbs[Math.floor(d/6)%2].push({x:p.x,y:.06,z:p.z,angle});p=a.p.clone().addScaledVector(a.n,side*14.4);rails.push({x:p.x,y:.72,z:p.z,angle});}}
 instances(new T.BoxGeometry(3,.012,.10),white,lines);for(let k=0;k<2;k++)instances(new T.BoxGeometry(6,.10,.8),k?white:red,kerbs[k]);const railProfile=new T.Shape();[[-.175,-.055],[-.11,.025],[0,-.035],[.11,.025],[.175,-.055],[.175,-.075],[.11,.005],[0,-.055],[-.11,.005],[-.175,-.075]].forEach(([y,z],i)=>i?railProfile.lineTo(y,z):railProfile.moveTo(y,z));railProfile.closePath();const railGeo=new T.ExtrudeGeometry(railProfile,{depth:6.15,bevelEnabled:false,steps:1});railGeo.rotateY(Math.PI/2);railGeo.rotateX(Math.PI/2);railGeo.translate(-3.075,0,0);
 // Rail and post share one shape; the circuit is split so that pieces outside the view are skipped.
 const postGeo=new T.BoxGeometry(.12,.9,.16).toNonIndexed().translate(0,-.29,0),railFlat=railGeo.index?railGeo.toNonIndexed():railGeo,guard=new T.BufferGeometry();
 for(const [name,size] of [['position',3],['normal',3],['uv',2]]){const a=railFlat.attributes[name].array,b=postGeo.attributes[name].array,data=new Float32Array(a.length+b.length);data.set(a);data.set(b,a.length);guard.setAttribute(name,new T.BufferAttribute(data,size));}
 for(let i=0,step=Math.ceil(rails.length/10);i<rails.length;i+=step)instances(guard,steel,rails.slice(i,i+step));
 const trees=[];
 for(let i=0;i<260;i++){const a=sample(rnd()*length),side=rnd()>.5?1:-1,dist=19+rnd()*85,p=a.p.clone().addScaledVector(a.n,side*dist);if(p.x>-10&&p.x<200&&p.z>20&&p.z<160)continue;trees.push({x:p.x,z:p.z,scale:.75+rnd()*.65,angle:rnd()*Math.PI*2});}
 const vegetation=new Vegetation(scene,trees);
 // Lake inside the circuit and distant wooded mountain silhouettes.
 const water=mat('#397a89',.28,.30);water.envMapIntensity=.45;const lake=mesh(new T.CircleGeometry(90,80).rotateX(-Math.PI/2),water,115,-.065,125);lake.scale.z=.64;
 const terrain=new T.PlaneGeometry(4000,4000,128,128).rotateX(-Math.PI/2),tp=terrain.attributes.position;for(let i=0;i<tp.count;i++){const x=tp.getX(i),z=tp.getZ(i),r=Math.hypot(x-60,z-70),fade=T.MathUtils.smoothstep(r,480,850),h=(80+Math.sin(x*.008+z*.004)*45+Math.sin(z*.012-x*.003)*31+Math.sin(x*.021)*Math.cos(z*.017)*14)*fade;tp.setY(i,h-.12);}terrain.computeVertexNormals();// Broad colour variation breaks repetition without another texture or draw call.
 const colors=[];const tint=new T.Color();for(let i=0;i<tp.count;i++){const x=tp.getX(i),z=tp.getZ(i),v=.86+.09*Math.sin(x*.017+z*.009)+.05*Math.sin(z*.055);tint.setRGB(v,v,v*.96);colors.push(tint.r,tint.g,tint.b);}terrain.setAttribute('color',new T.Float32BufferAttribute(colors,3));grass.vertexColors=true;
 // Fade the tiny normal detail with distance; distant hills retain a quiet surface.
 grass.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nfloat terrainFar = smoothstep(80.0, 350.0, length(vViewPosition));\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.105, 0.068) * vColor.rgb, terrainFar);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(nonPerturbedNormal, normal, 1.0 - smoothstep(15.0, 75.0, length(vViewPosition))));');};
 mesh(terrain,grass);
 // Paddock, windows, garage bays and a viewing stand along the main straight.
 const wall=mat('#d1ccbd'),roof=mat('#485657'),windowMat=new T.MeshStandardMaterial({color:'#395665',metalness:.35,roughness:.19,emissive:'#f6be68',emissiveIntensity:.03});
 box(125,3.5,-26,95,7,13,wall);box(125,7.1,-26,98,.25,15,roof);
 for(let i=0;i<12;i++){box(82+i*7.7,2,-19.44,5.3,3.7,.04,roof);box(82+i*7.7,5.7,-19.42,6.1,1.4,.05,windowMat);}
 for(let i=0;i<5;i++)box(170, .4+i*.55,28+i*1.5,70,.4,2.0,steel);
 const poolCanvas=document.createElement('canvas');poolCanvas.width=poolCanvas.height=128;const poolQ=poolCanvas.getContext('2d'),poolG=poolQ.createRadialGradient(64,64,0,64,64,64);poolG.addColorStop(0,'#ffe5a04a');poolG.addColorStop(.45,'#ffe5a026');poolG.addColorStop(1,'#ffe5a000');poolQ.fillStyle=poolG;poolQ.fillRect(0,0,128,128);const poolMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(poolCanvas),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 const emissive=new T.MeshBasicMaterial({color:'#fce3a1'});
 for(let d=15;d<length;d+=55){const a=sample(d),p=a.p.clone().addScaledVector(a.n,-10);box(p.x,4.5,p.z,.12,9,.12,steel);const light=box(p.x,9,p.z,1.4,.10,.6,emissive);lamps.push(light);const pool=mesh(new T.PlaneGeometry(20,16).rotateX(-Math.PI/2),poolMat,a.p.x,.045,a.p.z);lamps.push(pool);}
 function sign(text,s,lane,width=12){const a=sample(s),p=a.p.clone().addScaledVector(a.n,lane);const c=document.createElement('canvas');c.width=1024;c.height=160;const ctx=c.getContext('2d');ctx.fillStyle='#19352d';ctx.fillRect(0,0,1024,160);ctx.fillStyle='#f4e6ba';ctx.font='700 68px Arial';ctx.textAlign='center';ctx.fillText(text,512,105);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const o=mesh(new T.PlaneGeometry(width,width/6.4),new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8}),p.x,4.9,p.z);o.rotation.y=-Math.atan2(a.t.z,a.t.x)+Math.PI/2;o.material.side=T.FrontSide;const back=o.clone();back.material=o.material;back.rotation.y+=Math.PI;back.position.addScaledVector(a.t,-.025);scene.add(back);return o;}
 const gate=sample(0);for(const side of [-1,1]){const p=gate.p.clone().addScaledVector(gate.n,side*8.6);box(p.x,3,p.z,.35,6,.35,steel);}const gantry=box(0,6,0,.3,.3,17.5,steel);gantry.rotation.y=-Math.atan2(gate.t.z,gate.t.x);sign('54 BFY 54  /  START',0,0,15);
 const black=mat('#172021');for(let j=0;j<14;j++)for(let k=0;k<3;k++){const a=sample(k*.7);const p=a.p.clone().addScaledVector(a.n,-6.5+j);const o=box(p.x,.035,p.z,.7,.015,1,(j+k)%2?black:white);o.rotation.y=-Math.atan2(a.t.z,a.t.x);}
 for(let d=130;d<length;d+=170)sign('VİRAJ  ››',d,-10,4);
 const hemi=new T.HemisphereLight('#cce4ed','#3b463a',.6);scene.add(hemi);
 const sun=new T.DirectionalLight('#ffdfac',3);sun.position.set(60,90,-70);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:250});sun.shadow.normalBias=.022;sun.shadow.bias=-.0001;scene.add(sun,sun.target);
 // Large bright sky panels produce restrained paint reflections without downloaded HDR assets.
 const env=new T.Scene();env.background=new T.Color('#819494');const em=new T.MeshBasicMaterial({color:new T.Color(3,2.8,2.4)});const panel=new T.Mesh(new T.PlaneGeometry(60,30),em);panel.position.set(0,25,-20);panel.lookAt(0,0,0);env.add(panel);const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(env,.04).texture;pm.dispose();panel.geometry.dispose();em.dispose();
 const sky=document.createElement('canvas');sky.width=1024;sky.height=512;const sq=sky.getContext('2d'),grad=sq.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#638ea5');grad.addColorStop(.55,'#b8cbd0');grad.addColorStop(1,'#d4d7c8');sq.fillStyle=grad;sq.fillRect(0,0,1024,512);sq.filter='blur(18px)';for(let i=0;i<35;i++){sq.fillStyle='#fff6e526';sq.beginPath();sq.ellipse(rnd()*1024,80+rnd()*200,50+rnd()*130,8+rnd()*16,0,0,7);sq.fill();}const skyTex=new T.CanvasTexture(sky);skyTex.colorSpace=T.SRGBColorSpace;
 const sunOffset=new T.Vector3(75,42,-65);
 function theme(night){isNight=night;scene.background=night?new T.Color('#0c192b'):(hdrSky||skyTex);scene.backgroundIntensity=night?.3:hdrSky?1:.85;scene.backgroundRotation.y=.7;scene.environmentRotation.y=.7;scene.fog.color.set(night?'#142030':'#b8bdb3');scene.fog.near=night?120:150;scene.fog.far=night?650:1100;hemi.intensity=night?.24:.55;sun.intensity=night?.25:2.1;sun.color.set(night?'#a9caff':'#ffe3bc');scene.environmentIntensity=night?.12:1.0;windowMat.emissiveIntensity=night?1:.03;lamps.forEach(o=>o.visible=night);renderer.toneMappingExposure=night?1.1:1.0;vegetation.theme(night);}
 const loader=new T.TextureLoader(),anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const roadMap=async(file,slot,color=false)=>{const t=await loader.loadAsync(file);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,16/3);t.anisotropy=anisotropy;if(color)t.colorSpace=T.SRGBColorSpace;return()=>{asphalt[slot]=t;asphalt.color.set('#ffffff');asphalt.normalScale.set(.28,.28);asphalt.roughness=.93;asphalt.needsUpdate=true;};};
 const grassMap=async(file,slot,color=false)=>{const t=await loader.loadAsync(file);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1300,1300);t.anisotropy=anisotropy;if(color)t.colorSpace=T.SRGBColorSpace;return()=>{grass[slot]=t;grass.color.set('#819481');grass.normalScale.set(.15,.15);grass.roughness=1;grass.needsUpdate=true;};};
 const ready=Promise.allSettled([
  vegetation.load(renderer).then(()=>vegetation.theme(isNight)),grassMap('sahin/grass-color.webp','map',true),grassMap('sahin/grass-normal.webp','normalMap'),
  roadMap('sahin/asphalt-color.webp','map',true),roadMap('sahin/asphalt-normal.webp','normalMap'),roadMap('sahin/asphalt-rough.webp','roughnessMap'),
  // Reflections come from a small HDR file, the visible sky from a sharp JPEG with the tone curve already applied (three.js skips it for sRGB skies).
  new HDRLoader().loadAsync('sahin/gok.hdr').then(t=>()=>{t.mapping=T.EquirectangularReflectionMapping;scene.environment?.dispose();scene.environment=t;}),
  loader.loadAsync('sahin/gok.jpg').then(t=>()=>{t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;hdrSky=t;})
  // Everything is applied together, so each surface is compiled once instead of after every file.
 ]).then(results=>{results.forEach(r=>typeof r.value==='function'&&r.value());theme(isNight);return results.every(r=>r.status==='fulfilled');});
 const cc=document.createElement('canvas');cc.width=cc.height=64;const cq=cc.getContext('2d'),cg=cq.createRadialGradient(32,32,5,32,32,32);cg.addColorStop(0,'#0000009c');cg.addColorStop(.55,'#00000065');cg.addColorStop(1,'#00000000');cq.fillStyle=cg;cq.fillRect(0,0,64,64);const contactMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(cc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 const contactShadows=new T.InstancedMesh(new T.PlaneGeometry(5.1,2.65).rotateX(-Math.PI/2),contactMat,4);contactShadows.frustumCulled=false;contactShadows.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(contactShadows);
 function updateContacts(cars){for(let i=0;i<cars.length;i++){dummy.position.set(cars[i].position.x,.032,cars[i].position.z);dummy.rotation.set(0,cars[i].rotation.y,0);dummy.scale.set(1,1,1);dummy.updateMatrix();contactShadows.setMatrixAt(i,dummy.matrix);}contactShadows.instanceMatrix.needsUpdate=true;}
 // Spectators on the stand: one instanced draw call, skipped where they would be a few pixels.
 let crowd=[];
 {const people=[],tones=[];for(let row=0;row<5;row++)for(let i=0;i<62;i++){if(rnd()<.22)continue;people.push({x:137+i*1.08+rnd()*.4,y:1.0+row*.55,z:28+row*1.5,sx:.8+rnd()*.3,sy:.8+rnd()*.35,sz:1});tones.push(['#c8493d','#e9d9a8','#2f5d78','#f2f2ec','#3d4a3e','#d8a23a','#7b2d3a'][Math.floor(rnd()*7)]);}
  const bodies=instances(new T.CapsuleGeometry(.23,.5,2,6),mat('#ffffff',.9),people),heads=instances(new T.SphereGeometry(.14,6,5),mat('#c99a7c',.8),people.map(p=>({x:p.x,y:p.y+.62*p.sy,z:p.z})));const c=new T.Color();tones.forEach((v,i)=>bodies.setColorAt(i,c.set(v)));bodies.receiveShadow=heads.receiveShadow=false;crowd=[bodies,heads];}
 batchStaticMeshes(scene,new Set([...lamps,contactShadows]));
 theme(false);return{scene,curve,length,sample,curvatureAt,theme,sun,sunOffset,ready,updateContacts,updateVisuals:(camera,now)=>{const near=(camera.position.x-170)**2+(camera.position.z-31)**2<330*330;for(const o of crowd)o.visible=near;vegetation.update(camera,now);},lamps,setQuality:high=>vegetation.setQuality(high),dispose:()=>vegetation.dispose()};
}
