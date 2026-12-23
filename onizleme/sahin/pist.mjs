import * as T from '../../bfy-three.module.min.js';
// Tightest bend is about 47 m; the former layout had a 10 m kink right before the grid.
export const POINTS=[[0,0],[120,0],[283,2],[383,104],[366,252],[235,355],[63,371],[-109,330],[-244,222],[-294,66],[-248,-85],[-175,-140],[-101,-120],[-55,-47]];
export function makeTrack(){
 const curve=new T.CatmullRomCurve3(POINTS.map(([x,z])=>new T.Vector3(x,0,z)),true,'catmullrom',.5);curve.arcLengthDivisions=3000;curve.updateArcLengths();const length=curve.getLength();
 const N=1024,table=new Float32Array(N);for(let i=0;i<N;i++){const a=curve.getTangentAt((i/N+.002)%1),b=curve.getTangentAt((i/N-.002+1)%1);table[i]=Math.atan2(b.x*a.z-b.z*a.x,b.x*a.x+b.z*a.z)/(.004*length);}
 const curvatureAt=s=>{const u=((s%length)+length)%length/length*N,i=Math.floor(u)%N,f=u-Math.floor(u);return table[i]*(1-f)+table[(i+1)%N]*f;};
 return{curve,length,curvatureAt};
}
