module.exports={
 a:{g:4,v:[25],bas:.05,hiz:.85,sure:4.3,koni:false,kam:(t,q)=>({p:[q.x+7.2-t*.35,.75,2.7],l:[q.x-3,1.7,-1],fov:40})},
 b:{g:4,v:[25],bas:.8,hiz:.8,sure:3.4,koni:false,kam:(t,q)=>({p:[q.x-13.2+t*.4,1.7,2.6],l:[q.x+3,1.25,-2],fov:41})},
 c:{g:4,v:[15],bas:3.5,sure:3.9,kam:(t,q,S)=>({p:[S.D+20,2.6,5.5],l:[Math.min(q.x,S.D+8)-3,1.3,-1.2],fov:40})},
 d:{g:4,v:[40],bas:2.4,sure:3.7,kam:(t,q,S)=>({p:[S.D-46+t*2.2,4,4.5],l:[S.D-6,.8,-2],fov:33})},
 e:{g:4,v:[25],bas:2.95,sure:4.6,kam:(t,q,S)=>({p:[S.D+7.5-Math.max(0,t-3.3)*.25,1,3.4],l:[Math.max(q.x-2,S.D-22),1.4,-1],fov:44})},
 f:{g:5,v:[25],bas:3.3,hiz:1.35,sure:4.3,kam:(t,q,S)=>({p:[S.D+33,2.3,5.2],l:[Math.min(q.x,S.D+22)-3,1.3,-1.2],fov:36})}
};
