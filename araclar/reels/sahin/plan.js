// it(t,s): araba durduktan sonra kamera yavaşça yaklaşmayı sürdürür, görüntü hiç donmaz
module.exports={
 a:{g:4,v:[25],bas:.15,sure:2.3,koni:false,kam:(t,q)=>({p:[q.x+8.4-t*.8,.62,2.9-t*.15],l:[q.x-3,1.55,-1],fov:41})},
 h:{g:4,v:[25],bas:1.5,sure:2.1,koni:false,kam:(t,q)=>({p:[q.x+.9-t*.9,.5,5.6],l:[q.x-1.6+t*.1,1.15,-1],fov:52})},
 b:{g:4,v:[25],bas:.3,sure:3.3,koni:false,kam:(t,q)=>({p:[q.x-14.6+t*.75,1.9-t*.1,2.9],l:[q.x+3,1.25,-2],fov:41})},
 c:{g:4,v:[15],bas:3.5,sure:4.4,kam:(t,q,S)=>{const y=Math.max(0,t-2.6);return {p:[S.D+20.5-t*.25-y*.7,2.6-y*.16,5.5-y*.2],l:[Math.min(q.x,S.D+8)-3,1.3,-1.2],fov:40}}},
 d:{g:4,v:[40],bas:2.4,sure:4.2,kam:(t,q,S)=>({p:[S.D-46+t*2.6,4-t*.12,4.5],l:[S.D-6,.8,-2],fov:33})},
 e:{g:4,v:[25],bas:2.95,sure:5.1,kam:(t,q,S)=>{const y=Math.max(0,t-2.8);return {p:[S.D+7.8-t*.1-y*.45,1.02,3.4+y*.12],l:[Math.max(q.x-2,S.D-22),1.4,-1],fov:44}}},
 f:{g:5,v:[25],bas:3.3,hiz:1.35,sure:5.1,kam:(t,q,S)=>{const y=Math.max(0,t-3.4);return {p:[S.D+34-t*.35-y*.3,2.3-y*.08,5.2],l:[Math.min(q.x,S.D+23)-2,1.3,-1.4],fov:39}}}
};
