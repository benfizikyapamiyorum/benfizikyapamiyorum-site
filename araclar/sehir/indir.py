"""Overture Maps verisini indirir. python3 araclar/sehir/indir.py <klasör> "transportation|segment|id,geometry,names,class,subclass,subtype,access_restrictions,road_flags" "buildings|building|id,geometry,height,num_floors,names" "base|infrastructure|id,geometry,names,class" "base|land_use|id,geometry,names,class" "base|land|id,geometry,class,subtype" """
import pyarrow.dataset as ds,pyarrow.compute as pc,pyarrow.fs as fs,os,time,sys
from urllib.parse import urlparse
t=time.time();u=urlparse(os.environ['HTTPS_PROXY']); px={'scheme':u.scheme,'host':u.hostname,'port':u.port}
if u.username: px.update(username=u.username,password=u.password or '')
f=fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=px,tls_ca_file_path='/root/.ccr/ca-bundle.crt') if 'tls_ca_file_path' in (fs.S3FileSystem.__init__.__doc__ or '') else fs.S3FileSystem(anonymous=True,region='us-west-2',proxy_options=px)
def al(tema,tip,kol,b):
    d=ds.dataset(f'overturemaps-us-west-2/release/2026-12-16.0/theme={tema}/type={tip}/',filesystem=f,format='parquet'); B=lambda k: pc.field('bbox',k)
    return d.to_table(columns=kol,filter=(B('xmin')>b[0])&(B('xmax')<b[2])&(B('ymin')>b[1])&(B('ymax')<b[3]))
import pyarrow.parquet as pq
K=sys.argv.pop(1); os.makedirs(K,exist_ok=True)
b=(30.335,40.750,30.385,40.785)
for a in sys.argv[1:]:
    tema,tip,kol=a.split('|'); T=al(tema,tip,kol.split(','),b); pq.write_table(T,f'{K}/{tip}.parquet'); print(tip,T.num_rows,round(time.time()-t),flush=True)
