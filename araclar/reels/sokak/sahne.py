import bpy, math, random, sys, os, json
from mathutils import Vector
from PIL import Image, ImageDraw, ImageFont, ImageFilter
B=os.path.dirname(os.path.abspath(__file__)); R='/home/user/benfizikyapamiyorum-site/'
A=dict(a.split('=') for a in sys.argv[1:]); K=int(A.get('k',6)); W=int(A.get('w',540)); SP=int(A.get('s',48)); OUT=A.get('o','dene'); T=float(A.get('t',0)); POZ='poz' in A; CAM=A.get('cam','gen')
random.seed(4); import time; T0=time.time(); say=lambda a: print('##',a,round(time.time()-T0,1),flush=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; D=bpy.data
FT=A.get('font',B+'/pjs.ttf')
def mat(ad,col,rough=.6,metal=0,emi=None,guc=0,**k):
    m=D.materials.new(ad); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(*col,1); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    if emi: p.inputs['Emission Color'].default_value=(*emi,1); p.inputs['Emission Strength'].default_value=guc
    for a,v in k.items(): p.inputs[a.replace('_',' ')].default_value=v
    m['duz']=[*col]; return m
class N:
    def __init__(s,m): s.t=m.node_tree; s.p=s.t.nodes['Principled BSDF']
    def y(s,tip,giris=None,**k):
        n=s.t.nodes.new('ShaderNode'+tip)
        for a,v in k.items(): setattr(n,a,v)
        for a,v in (giris or {}).items():
            if isinstance(v,bpy.types.NodeSocket): s.t.links.new(v,n.inputs[a])
            else: n.inputs[a].default_value=v
        return n
    def b(s,a,b): s.t.links.new(a,b)
    def ram(s,f,a,b,c0=0,c1=1): return s.y('MapRange',{'Value':f,'From Min':a,'From Max':b,'To Min':c0,'To Max':c1}).outputs['Result']
def img(yol,veri=False):
    i=D.images.load(yol,check_existing=True); 
    if veri: i.colorspace_settings.name='Non-Color'
    return i
SOK=D.objects.new('sokak',None); sc.collection.objects.link(SOK)
def kutu(x,y,z,dx,dy,dz,m,ana=SOK,bev=0):
    me=D.meshes.new('k'); v=[(sx*dx/2,sy*dy/2,sz*dz/2) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(m); o=D.objects.new('k',me); o.location=(x,y,z); o.parent=ana; sc.collection.objects.link(o)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2
    return o
def sil(x,y,z,r,h,m,ek=None,ana=SOK):
    a=[(r*math.cos(i*math.pi/10),r*math.sin(i*math.pi/10)) for i in range(20)]; me=D.meshes.new('s'); me.from_pydata([(p,q,s*h/2) for s in(-1,1) for p,q in a],[],[(i,(i+1)%20,20+(i+1)%20,20+i) for i in range(20)]+[tuple(range(20,40))]); me.shade_smooth(); me.materials.append(m); o=D.objects.new('s',me); o.location=(x,y,z); o.parent=ana; sc.collection.objects.link(o); return o
# ---- asfalt ----
def yol_mat():
    m=mat('yol',(.09,.09,.1),.9); n=N(m); tc=n.y('TexCoord').outputs['Object']; mp=n.y('Mapping',{'Vector':tc,'Scale':(.42,.42,.42)}).outputs['Vector']
    c=n.y('TexImage',{'Vector':mp},image=img(R+'sahin/asphalt-color.webp')).outputs['Color']; r=n.y('TexImage',{'Vector':mp},image=img(R+'sahin/asphalt-rough.webp',1)).outputs['Color']; nr=n.y('TexImage',{'Vector':mp},image=img(R+'sahin/asphalt-normal.webp',1)).outputs['Color']
    bn=n.y('TexNoise',{'Vector':tc,'Scale':.33,'Detail':5,'Roughness':.55}).outputs['Fac']; lek=n.y('TexNoise',{'Vector':tc,'Scale':1.7,'Detail':8,'Roughness':.7}).outputs['Fac']
    vo=n.y('TexVoronoi',{'Vector':n.y('Mapping',{'Vector':n.y('VectorMath',{0:tc,1:n.y('TexNoise',{'Vector':tc,'Scale':1.2,'Detail':4}).outputs['Color']},operation='ADD').outputs[0],'Scale':(.38,.55,1)}).outputs['Vector'],'Scale':1},feature='DISTANCE_TO_EDGE').outputs['Distance']
    cat=n.ram(vo,.004,.018); hs=n.y('HueSaturation',{'Color':c,'Saturation':.35,'Value':n.ram(lek,.3,.75,.55,1.05)}).outputs['Color']
    ck=n.y('Mix',{0:cat,6:(.008,.008,.009,1),7:hs},data_type='RGBA').outputs[2]
    if K>=2:
        su=n.ram(bn,.47,.555,0,1); su2=n.y('Math',{0:su,1:n.ram(lek,.35,.6,1,.72)},operation='MULTIPLY').outputs[0]
        ck=n.y('Mix',{0:n.ram(su2,0,1,.45,.8),6:ck,7:(.006,.007,.009,1)},data_type='RGBA').outputs[2]
        n.b(n.ram(su2,0,.9,.36,.025),n.p.inputs['Roughness']); g=n.ram(su2,0,.8,.55,.015); n.p.inputs['IOR'].default_value=1.4; n.p.inputs['Specular IOR Level'].default_value=.75
    else: n.b(n.ram(r,0,1,.7,1),n.p.inputs['Roughness']); g=1.; n.p.inputs['Specular IOR Level'].default_value=.3
    nm=n.y('NormalMap',{'Color':nr,'Strength':g}); n.b(nm.outputs[0],n.p.inputs['Normal']); n.b(ck,n.p.inputs['Base Color']); m['duz']=[.32,.34,.36]; return m
YM=yol_mat()
def duzlem(x0,x1,y0,y1,z,m):
    me=D.meshes.new('d'); me.from_pydata([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],[],[(0,1,2,3)]); me.uv_layers.new(); 
    for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)]): me.uv_layers[0].data[i].uv=u
    me.materials.append(m); o=D.objects.new('d',me); o.parent=SOK; sc.collection.objects.link(o); return o
duzlem(-170,40,-5.2,5.2,0,YM)
CZ=mat('cizgi',(.62,.6,.54),.55 if K<2 else .3); n=N(CZ); f=n.y('TexNoise',{'Vector':n.y('TexCoord').outputs['Object'],'Scale':14,'Detail':8,'Roughness':.8}).outputs['Fac']; n.b(n.ram(f,.42,.5),n.p.inputs['Alpha']); CZ['duz']=[.95,.95,.92]
for x in range(-160,40,6): duzlem(x,x+3,1.62,1.75,.004,CZ)
KM=mat('kaldirim',(.25,.24,.23),.85); n=N(KM); mp=n.y('Mapping',{'Vector':n.y('TexCoord').outputs['Object'],'Scale':(.5,.5,.5)}).outputs[0]; br=n.y('TexBrick',{'Vector':n.y('TexCoord').outputs['Object'],'Scale':2.6,'Mortar Size':.012,'Color1':(.3,.28,.26,1),'Color2':(.2,.19,.18,1),'Mortar':(.05,.05,.05,1)}); n.b(br.outputs['Color'],n.p.inputs['Base Color'])
if K>=2: n.p.inputs['Roughness'].default_value=.32
KM['duz']=[.62,.6,.56]
for y in(-1,1): kutu(-65,y*6.55,.07,210,2.7,.16,KM,bev=.02)
# ---- binalar ----
def yazi(ad,w,h,arka,on,boy=.62,neon=False):
    p=f'{B}/t_{abs(hash((ad,w,arka,on)))%10**9}.png'; H=256; Wp=int(H*w/h); i=Image.new('RGB',(Wp,H),arka); d=ImageDraw.Draw(i); f=ImageFont.truetype(FT,int(H*boy)); b=d.textbbox((0,0),ad,font=f); 
    if b[2]-b[0]>Wp*.9: f=ImageFont.truetype(FT,int(H*boy*Wp*.9/(b[2]-b[0]))); b=d.textbbox((0,0),ad,font=f)
    d.text(((Wp-b[2]-b[0])/2,(H-b[3]-b[1])/2),ad,font=f,fill=on); i.save(p); return p
def isikli(ad,yol,guc,duz=(1,.8,.4)):
    m=mat(ad,(0,0,0),.3); n=N(m); t=n.y('TexImage',{'Vector':n.y('TexCoord').outputs['UV']},image=img(yol)).outputs['Color']; n.b(t,n.p.inputs['Emission Color']); n.p.inputs['Emission Strength'].default_value=guc; m['duz']=list(duz); m['tex']=yol; return m
def pano(x,y,z,w,h,m,yon): # yon: -1 → sokağa (+y'den -y'ye) bakar
    me=D.meshes.new('p'); s=-yon; me.from_pydata([(s*w/2,0,-h/2),(-s*w/2,0,-h/2),(-s*w/2,0,h/2),(s*w/2,0,h/2)],[],[(0,1,2,3)]); me.uv_layers.new()
    for i,u in enumerate([(0,0),(1,0),(1,1),(0,1)]): me.uv_layers[0].data[i].uv=u
    me.materials.append(m); o=D.objects.new('p',me); o.location=(x,y,z); o.parent=SOK; sc.collection.objects.link(o); return o
def duvar(c):
    m=mat('duvar',c,.9); n=N(m); g=n.y('NewGeometry').outputs['Position']; tc=n.y('TexCoord').outputs['Object']; a=n.y('TexNoise',{'Vector':n.y('Mapping',{'Vector':tc,'Scale':(1.2,1.2,.25)}).outputs[0],'Scale':1.4,'Detail':9,'Roughness':.72}).outputs['Fac']
    n.b(n.y('Mix',{0:n.ram(a,.35,.72),6:(*[q*.35 for q in c],1),7:(*c,1)},data_type='RGBA').outputs[2],n.p.inputs['Base Color']); n.b(n.y('Bump',{'Height':n.y('TexNoise',{'Vector':tc,'Scale':30,'Detail':6}).outputs['Fac'],'Strength':.35,'Distance':.02}).outputs[0],n.p.inputs['Normal']); return m
DU=[duvar(c) for c in[(.42,.3,.2),(.36,.36,.33),(.5,.42,.3),(.3,.2,.17),(.28,.34,.34)]]
CK=mat('cerceve',(.05,.05,.055),.4,.3); CK['duz']=[.9,.9,.88]; CAMK=mat('camk',(.012,.016,.02),.06); CAMK['duz']=[.45,.6,.7]; DEM=mat('demir',(.04,.045,.05),.45,.7); BZ=mat('sove',(.4,.37,.32),.85)
PEN=[mat('pen%d'%i,(.02,.02,.02),.2,0,c,g) for i,(c,g) in enumerate([((1,.62,.28),2.2),((1,.72,.42),1.2),((.62,.8,1),1.0),((1,.5,.2),.7)])]
for p in PEN: p['duz']=[1,.88,.55]
def vitrin(i,w,h):
    rnd=random.Random(i); q=Image.new('RGB',(1400,640)); d=ImageDraw.Draw(q); ta=[(255,170,86),(255,196,124),(214,228,255),(255,146,90)][i%4]
    for y in range(640): f=max(.16,1-abs(y-120)/520*1.15); d.line((0,y,1400,y),fill=tuple(int(c*f*.55) for c in ta))
    for r in range(5):
        y=230+r*84; x=10
        while x<1390:
            if rnd.random()<.12: x+=rnd.randint(20,60)
            a=rnd.randint(8,26); hh=rnd.randint(30,64); c=rnd.choice([(120,34,26),(24,56,74),(168,120,52),(190,180,160),(36,74,50),(74,42,26),(40,40,44)]); f=.45+.55*(1-r/5); d.rectangle((x,y-hh,x+a,y),fill=tuple(int(v*f) for v in c)); x+=a+rnd.randint(1,5)
        d.rectangle((0,y,1400,y+7),fill=(44,26,14))
    for g in range(3): X=rnd.randint(100,1300); d.ellipse((X-26,250,X+26,310),fill=(20,16,14)); d.rounded_rectangle((X-52,305,X+52,640),30,fill=(22,20,24))
    for x in range(100,1400,240): d.ellipse((x-16,40,x+16,72),fill=(255,250,230)); d.line((x,0,x,42),fill=(20,20,20),width=3)
    p=f'{B}/v_{i}.png'; q=q.filter(ImageFilter.GaussianBlur(1.2)); q.save(p); return p
TAB=[('KİTABEVİ','#0d3b30','#f6cf73'),('KAHVE','#2a1208','#ffd9a0'),('ECZANE','#f3fff6','#0a9b4a'),('PİDE SALONU','#7a1210','#ffe9b0'),('KIRTASİYE','#0b2a55','#ffffff'),('BERBER','#14161a','#ff7a3c'),('TAMİRCİ','#1b1b1b','#ffcf3a'),('ÇAY EVİ','#5a0d12','#ffd77a'),('FIRIN','#3b2108','#ffc36b'),('OPTİK','#081c2c','#7fd4ff'),('MANAV','#0c3a17','#fff2b8'),('SAAT','#161021','#ffb3d1')]
si=0
for y in(-1,1):
    x=30. ; bi=0
    while x>-165:
        w=random.uniform(8,12); kat=random.randint(3,5); h=3.7+kat*3.05; m=random.choice(DU); yb=y*(7.9+5); cx=x-w/2; F=y*7.9
        kutu(cx,yb,h/2,w-.05,10,h,m); kutu(cx,F-y*.12,3.75,w-.1,.35,.22,BZ,bev=.03); kutu(cx,F-y*.15,h-.1,w,.5,.3,BZ,bev=.04)
        ad,ar,on=TAB[si%len(TAB)]; si+=1
        pano(cx,F-y*.03,1.85,w-1.2,2.9,isikli('vit%d'%si,vitrin(si,1,1),1.5,(1,.85,.55)),y)
        for q in range(4): kutu(cx-(w-1.2)/2+q*(w-1.2)/3,F-y*.08,1.85,.08,.12,2.9,CK)
        kutu(cx,F-y*.08,.45,w-1.2,.13,.14,CK)
        tw=min(w-1.6,len(ad)*.62+1); kutu(cx,F-y*.22,3.28,tw+.12,.16,.76,CK,bev=.02); pano(cx,F-y*.315,3.28,tw,.66,isikli('tab%d'%si,yazi(ad,round(tw,2),.66,ar,on),3.2,tuple(int(on[i:i+2],16)/255 for i in(1,3,5))),y)
        if si%2: # sokağa dik ışıklı tabela
            c=on if ar!='#f3fff6' else '#22ff88'; u=isikli('dik%d'%si,yazi(ad[:7],2.3,.55,'#050505',c,.7),6,(1,.5,.3)); kutu(cx+w*.36,F-y*.75,4.75,.12,.62,2.4,CK)
            for s2 in(-1,1):
                o=pano(0,0,0,2.3,.55,u,1); o.location=(cx+w*.36+s2*.065,F-y*.75,4.75); o.rotation_euler=(0,-math.pi/2*1,math.pi/2*s2) if False else (0,0,0); o.matrix_basis=__import__('mathutils').Matrix.Translation(o.location)@__import__('mathutils').Matrix.Rotation(s2*math.pi/2,4,'Z')@__import__('mathutils').Matrix.Rotation(-math.pi/2,4,'Y')
        for k in range(kat):
            z=5.3+k*3.05; nn=int(w//2.6)
            for q in range(nn):
                px=cx-w/2+(q+.5)*w/nn; gl=random.random()<.42; kutu(px,F-y*.02,z,1.35,.1,1.62,BZ); pano(px,F-y*.08,z,1.15,1.42,random.choice(PEN) if gl else CAMK,y); kutu(px,F-y*.1,z,.06,.06,1.42,CK); kutu(px,F-y*.16,z-.84,1.5,.3,.08,BZ,bev=.01)
                if random.random()<.3:
                    kutu(px,F-y*.5,z-1.0,1.9,.95,.1,BZ)
                    for r in range(9): kutu(px-.9+r*.225,F-y*.95,z-.5,.025,.025,.9,DEM)
                    kutu(px,F-y*.95,z-.05,1.9,.05,.05,DEM)
        x-=w; bi+=1
# ---- sokak lambaları, kablolar ----
LM=mat('lamba',(0,0,0),.3,0,(1,.6,.24),60); LM['duz']=[1,.9,.5]
def isik(x,y,z,c,g,tip='POINT',boy=.12,ana=SOK,**k):
    l=D.lights.new('l',tip); l.color=c; l.energy=g; 
    if tip!='AREA': l.shadow_soft_size=boy
    for a,v in k.items(): setattr(l,a,v)
    o=D.objects.new('l',l); o.location=(x,y,z); o.parent=ana; sc.collection.objects.link(o); return o
for i,x in enumerate(range(6,-160,-14)):
    y=-1 if i%2 else 1; sil(x,y*5.6,2.7,.055,5.4,DEM); sil(x,y*5.6,.3,.1,.6,DEM); kutu(x,y*5.05,5.4,.09,1.2,.07,DEM); kutu(x,y*4.5,5.36,.3,.5,.1,DEM,bev=.03); kutu(x,y*4.5,5.3,.22,.4,.03,LM)
    if K>=1 : l=isik(x,y*4.5,5.2,(1,.5,.17),230 if K>=1 else 0,'SPOT',.15,spot_size=2.5,spot_blend=.8)
AMP=mat('ampul',(0,0,0),.3,0,(1,.66,.3),38); AMP['duz']=[1,.85,.4]
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.055); KU=bpy.context.object; KU.data.materials.append(AMP); KU.location.z=-5
for i,x in enumerate(range(-14,-130,-11)):
    for q in range(17):
        u=q/16; z=5.9-1.0*4*u*(1-u); o=D.objects.new('a',KU.data); o.location=(x+(1 if i%2 else -1)*u*3,-7.6+15.2*u,z); o.parent=SOK; sc.collection.objects.link(o)
say('Şahin ')
# ---- Şahin ----
bpy.ops.import_scene.gltf(filepath=B+'/sahin.glb'); yeni=list(bpy.context.selected_objects); kok=[o for o in yeni if o.parent is None]; ARA=D.objects.new('araba',None); sc.collection.objects.link(ARA)
for o in kok: o.parent=ARA
def boya(m,c,kirli=.5):
    n=N(m); tc=n.y('TexCoord').outputs['Object']; p=n.p; p.inputs['Base Color'].default_value=(*c,1); p.inputs['Metallic'].default_value=.0; p.inputs['Coat Weight'].default_value=1; p.inputs['Coat Roughness'].default_value=.035; p.inputs['Roughness'].default_value=.38
    toz=n.y('TexNoise',{'Vector':tc,'Scale':3.2,'Detail':10,'Roughness':.75}).outputs['Fac']; z=n.y('SeparateXYZ',{0:n.y('NewGeometry').outputs['Position']}).outputs[2]; alt=n.ram(z,.18,.75,1,0); t=n.y('Math',{0:alt,1:n.ram(toz,.35,.7)},operation='MULTIPLY').outputs[0]
    n.b(n.y('Mix',{0:n.y('Math',{0:t,1:kirli},operation='MULTIPLY').outputs[0],6:(*c,1),7:(.09,.075,.06,1)},data_type='RGBA').outputs[2],p.inputs['Base Color']); n.b(n.ram(t,0,1,.03,.4),p.inputs['Coat Roughness'])
    if K>=1:
        dm=n.y('TexVoronoi',{'Vector':tc,'Scale':46,'Randomness':1},feature='F1'); h=n.ram(dm.outputs['Distance'],.0,.34,1,0); sec=n.ram(n.y('SeparateColor',{0:dm.outputs['Color']}).outputs[0],.55,.56); hh=n.y('Math',{0:h,1:sec},operation='MULTIPLY').outputs[0]
        if K>=2: n.b(n.y('Bump',{'Height':hh,'Strength':.55,'Distance':.004}).outputs[0],p.inputs['Coat Normal'])
        ciz=n.y('TexNoise',{'Vector':n.y('Mapping',{'Vector':tc,'Scale':(2,60,60)}).outputs[0],'Scale':3,'Detail':3}).outputs['Fac']; n.b(n.ram(ciz,.3,.7,.3,.44),p.inputs['Roughness'])
    m['duz']=list(c)
FAR=[]
for m in D.materials:
    a=m.name
    if not a.startswith('m_'): continue
    p=m.node_tree.nodes.get('Principled BSDF') if m.use_nodes else None
    if p is None: m['duz']=[.8,.8,.8]; continue
    s=p.inputs
    m['duz']=list(s['Base Color'].default_value)[:3]
    if a.split('.')[0] in('m_0_f1f0e9','m_1_f1f0e9','m_5_f1f0e9'): boya(m,(.78,.76,.7))
    elif a.startswith(('m_11','m_8_','m_20')): s['Metallic'].default_value=1; s['Roughness'].default_value=.16; s['Base Color'].default_value=(.6,.6,.62,1); m['duz']=[.75,.75,.77]
    elif a.startswith('m_7_'): s['Roughness'].default_value=.75; s['Base Color'].default_value=(.012,.012,.013,1)
    elif a.startswith('m_12'): s['Base Color'].default_value=(.01,.013,.014,1); s['Roughness'].default_value=.02; s['Alpha'].default_value=.72; s['Coat Weight'].default_value=1; m['duz']=[.4,.55,.65]
    elif a.startswith('m_15') or a.startswith('m_16'): FAR.append(m)
    elif a.startswith('m_13'):
        for l in list(s['Emission Color'].links): m.node_tree.links.remove(l)
        s['Emission Color'].default_value=(1,.32,.03,1); s['Emission Strength'].default_value=1.2; m['duz']=[1,.55,.1]
for m in FAR:
    s=m.node_tree.nodes['Principled BSDF'].inputs
    for l in list(s['Emission Color'].links): m.node_tree.links.remove(l)
    for l in list(s['Base Color'].links): m.node_tree.links.new(l.from_socket,s['Emission Color'])
    s['Emission Color'].default_value=(1,.86,.62,1); s['Emission Strength'].default_value=2.6 if K else 0; m['duz']=[1,.95,.75]
bpy.context.view_layer.update()
say('etmiş')
# park etmiş arabalar
RENK=[(.33,.03,.025),(.03,.1,.16),(.02,.022,.025),(.35,.3,.2),(.04,.12,.09)]
def kopya(x,y,don,c):
    a=D.objects.new('p',None); a.parent=SOK; a.location=(x,y,0); a.rotation_euler[2]=don; sc.collection.objects.link(a); e={}; bm={}
    for o in yeni:
        q=o.copy(); 
        if o.data and any(s.material and s.material.name.split('.')[0] in('m_0_f1f0e9','m_1_f1f0e9','m_5_f1f0e9') or s.material in FAR for s in o.material_slots):
            q.data=o.data.copy()
            for s in q.data.materials: pass
            for i,mm in enumerate(q.data.materials):
                if mm in FAR or mm and mm.name.split('.')[0] in('m_0_f1f0e9','m_1_f1f0e9','m_5_f1f0e9'):
                    if mm.name not in bm:
                        z=mm.copy(); bm[mm.name]=z
                        if mm in FAR: z.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=0
                        else:
                            for nd in z.node_tree.nodes:
                                if nd.type=='MIX' and nd.data_type=='RGBA': nd.inputs[6].default_value=(*c,1)
                            z['duz']=[min(1,v*2.2+.05) for v in c]
                    q.data.materials[i]=bm[mm.name]
        sc.collection.objects.link(q); e[o]=q
    for o,q in e.items(): q.parent=e.get(o.parent,a)
for i,(x,y) in enumerate([(-9.5,4.15),(-16.2,4.2),(-29,4.15),(-13.5,-4.2),(-24,-4.15),(-36,-4.2),(-43,4.2)]): kopya(x,y,0 if y<0 else math.pi,RENK[i%5])
# farlar
if K>=1:
    for y in(-.62,.62):
        o=isik(2.12,y,.66,(1,.84,.6),110,'SPOT',.05,ARA,spot_size=math.radians(62),spot_blend=.75); o.visible_glossy=False; o.rotation_euler=(math.radians(88),0,-math.pi/2)
    bpy.context.view_layer.update()
say('dünya ')
# ---- dünya ----
w=D.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
if K==0: bg.inputs[0].default_value=(.55,.72,.86,1); bg.inputs[1].default_value=.9; l=isik(0,0,40,(1,.97,.9),2.4,'SUN',.3); l.rotation_euler=(.7,.35,0); 
else:
    bg.inputs[0].default_value=(.03,.11,.2,1); bg.inputs[1].default_value=.34; a3=isik(-5.5,3.5,5.2,(1,.55,.22),800,'AREA',ana=ARA); a3.data.size=1.6; a3.rotation_euler=(Vector((0,0,1))-Vector((-5.5,3.5,5.2))).to_track_quat('-Z','Y').to_euler()
    # yumuşak ay ışığı: kaput ve tavan biçimi okunsun
    a=isik(9,-7,7,(.45,.66,1),420,'AREA',ana=ARA); a.data.size=5; a2=isik(5,-9,2.6,(1,.76,.5),260,'AREA',ana=ARA); a2.data.size=4; a2.rotation_euler=(Vector((0,0,.8))-Vector((5,-9,2.6))).to_track_quat('-Z','Y').to_euler(); a.rotation_euler=(Vector((0,0,.7))-Vector((9,-7,7))).to_track_quat('-Z','Y').to_euler()
if K: 
    for q in(a,a2,a3): q.visible_volume_scatter=False
    a2.visible_glossy=a3.visible_glossy=False
if K>=3:
    v=D.materials.new('sis'); v.use_nodes=True; t=v.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); s=t.nodes.new('ShaderNodeVolumeScatter'); s.inputs['Density'].default_value=.0125; s.inputs['Anisotropy'].default_value=.55; s.inputs['Color'].default_value=(.86,.92,1,1); t.links.new(s.outputs[0],o.inputs['Volume']); q=kutu(-65,0,5.5,215,16,13,v,ana=None); q.visible_shadow=False; v['duz']=None if False else [0,0,0]; q.name='SIS'
if K==0:
    for m in D.materials:
        if 'duz' in m:
            c=list(m['duz']); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); b=t.nodes.new('ShaderNodeBsdfDiffuse'); b.inputs[0].default_value=(*c,1); t.links.new(b.outputs[0],o.inputs[0])
if POZ:
    if 'SIS' in D.objects: D.objects['SIS'].hide_render=True
    m=D.materials.new('poz'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); g=t.nodes.new('ShaderNodeNewGeometry'); t.links.new(g.outputs['Position'],e.inputs[0]); t.links.new(e.outputs[0],o.inputs[0]); bpy.context.view_layer.material_override=m
# ---- kamera ----
c=D.cameras.new('c'); cam=D.objects.new('c',c); sc.collection.objects.link(cam); sc.camera=cam; c.sensor_fit='VERTICAL'; c.sensor_height=36
KM={'on':((15.2,-3.1,.8),(.2,-.12,1.5),85),'gen':((10.6,-3.0,.72),(.2,-.28,1.35),58),'yan':((9.5,-9.8,.8),(.1,0,1.3),85),'arka':((-14,-4.6,1.2),(0,.2,1.5),85)}
p,hed,od=KM[CAM]; p=Vector(p); p+=Vector((-.5*T/8,.4*T/8,0)); cam.location=p; cam.rotation_euler=(Vector(hed)-p).to_track_quat('-Z','Y').to_euler(); c.lens=od
if K>=4 and not POZ: c.dof.use_dof=True; c.dof.focus_distance=(Vector((1.9,-.5,.7))-p).length; c.dof.aperture_fstop=1.4/ (2.6 if 'az' in A else 1.6); c.dof.aperture_blades=0
# ---- hareket ----
hz=.5; SOK.location.x=0
def key(o,yolu,i,a,b): 
    for f,vv in((1,a),(2,b)): getattr(o,yolu)[i]=vv; o.keyframe_insert(yolu,index=i,frame=f)
if K>=5 and not POZ:
    key(SOK,'location',0,hz/2,-hz/2)
    for o in yeni:
        if o.name.startswith('TEKER'):
            o.rotation_mode='XYZ'; e=o.rotation_euler.copy(); d=hz/.303
            a=e.y; key(o,'rotation_euler',1,a,a+d)
    for ac in D.actions:
        try:
            for l in ac.layers:
                for st in l.strips:
                    for cb in st.channelbags:
                        for fc in cb.fcurves:
                            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
        except Exception as ex: print(ex)
    sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.5; sc.frame_set(1,subframe=.5)
say('render')
# ---- render ----
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SP if not POZ else 4; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=not POZ; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=6; cy.diffuse_bounces=2; cy.glossy_bounces=4; cy.volume_bounces=0; cy.transparent_max_bounces=8; cy.sample_clamp_indirect=4; cy.sample_clamp_direct=0; cy.use_light_tree=True
cy.volume_max_steps=64; sc.render.resolution_x=W; sc.render.resolution_y=W*16//9; sc.render.filepath=f'{B}/r/{OUT}'
if POZ or 1: sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='32' if POZ else '16'
if 'blend' in A: bpy.ops.wm.save_as_mainfile(filepath=B+'/s.blend')
say('hazır'); bpy.ops.render.render(write_still=True); say('render')
i=D.images.load(f'{B}/r/{OUT}.exr'); import numpy as np
a=np.empty(len(i.pixels),np.float32); i.pixels.foreach_get(a); np.save(f'{B}/r/{OUT}.npy',a.reshape(W*16//9,W,-1)[::-1,:,:3].astype(np.float32))
