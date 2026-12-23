export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const GEARS=[0,48,83,122,167,225];
export function drivetrain(speed,throttle=0,previousGear=0){
 const kmh=Math.max(0,speed)*3.6;let gear=1;
 if(previousGear>=1&&previousGear<=5){gear=previousGear;while(gear<5&&kmh>GEARS[gear]+2)gear++;while(gear>1&&kmh<GEARS[gear-1]-5)gear--;}else while(gear<5&&kmh>GEARS[gear])gear++;
 const low=gear===1?0:GEARS[gear-1]*.70;
 const rpm=clamp(gear===1&&kmh<8?950+throttle*1900:1600+(kmh-low)/(GEARS[gear]-low)*5000,900,6800);
 return {gear,rpm};
}
// Dynamic bicycle with saturated, combined-slip axle forces. Game-tuned values,
// not measured Sahin tyre data. Longitudinal and lateral forces share mu * Fz.
// References: code.eng.buffalo.edu/dat/sites/tire/tire.html and MathWorks
// Combined Slip Wheel 2DOF. World forward is +x; positive yaw turns toward +z.
export const steeringAngle=c=>{const sliding=c.driftIntent>0||Math.abs(c.slipAngle)>.10;return c.steer*(sliding?.50:.52)/(1+(sliding?.008:.0055)*c.v*c.v);};
export function makeDriver(id,lane,s=0){return{id,lane,s,v:0,vy:0,yaw:0,steer:0,time:0,done:false,finishTime:null,contacts:0,hit:0,impact:0,damage:0,yawRate:0,direction:1,autoReverse:false,driftIntent:0,gear:1,rpm:950,accel:0,spin:0,rearWheelSpeed:0,frontSkid:0,rearSkid:0,slipAngle:0,drifting:false,driftScore:0,driftChain:0,driftGrace:0,scrape:0,nitro:.35,boosting:false,tow:0,rng:id*7919+54,mistake:0,nextMistake:9+id*4,laneV:0,braking:false,slide:0,slideDir:0};}
export function resetSlip(c){c.vy=0;c.yawRate=0;c.spin=0;c.rearWheelSpeed=c.v/.303;c.frontSkid=c.rearSkid=c.slipAngle=0;c.accel=0;c.driftIntent=0;c.drifting=false;c.driftChain=0;c.driftGrace=0;c.slide=0;}
// Direction changes require a near stop, including sideways movement.
export function setDirection(c,direction){if(c.done||Math.hypot(c.v,c.vy)>.6)return false;c.direction=direction<0?-1:1;c.autoReverse=false;c.v=0;resetSlip(c);c.gear=c.direction<0?-1:1;return true;}
// Pedal reverse starts only after stopping; the same mapped throttle feeds audio.
// Explicit D/R selection keeps the conventional gas-to-drive control available.
export function resolvePedals(c,input){
 const gas=clamp(input.gas||0,0,1),brake=clamp(input.brake||0,0,1),stopped=Math.hypot(c.v,c.vy)<.1;
 if(input.handbrake)return c.autoReverse?{...input,gas:0,brake:Math.max(gas,brake)}:input;
 if(gas&&brake)return{...input,gas:0,brake};
 if(brake&&!c.autoReverse&&stopped&&setDirection(c,-1))c.autoReverse=true;
 if(!c.autoReverse)return input;
 if(gas&&stopped&&setDirection(c,1))return input;
 return{...input,gas:brake,brake:gas};
}
function advance(c,dt,curvature,length,laps){
 const along=(c.v*Math.cos(c.yaw)-c.vy*Math.sin(c.yaw))/clamp(1-curvature*c.lane,.45,1.55),across=c.v*Math.sin(c.yaw)+c.vy*Math.cos(c.yaw);
 c.yaw+=(c.yawRate-curvature*along)*dt;c.yaw=Math.atan2(Math.sin(c.yaw),Math.cos(c.yaw));c.lane+=across*dt;c.s+=along*dt;
 c.scrape=0;
 if(Math.abs(c.lane)>13.2){
  // Kinetic energy is lost with the impact angle: a glancing touch slides along
  // the rail, a head-on hit stops the car.
  const side=Math.sign(c.lane),outward=across*side,impact=Math.max(0,outward);c.lane=side*13.2;
  if(outward>0){
   const track=c.v*Math.cos(c.yaw)-c.vy*Math.sin(c.yaw),angle=Math.atan2(impact,Math.max(.1,Math.abs(track)));
   if(Math.abs(track)<2.5||angle>.95){c.v=0;resetSlip(c);}
   else{
    const kept=Math.max(.2,1-angle*.75)-Math.min(.02,dt*.5),along2=track*kept,rebound=-side*Math.min(2.2,impact*.22);
    c.yaw*=.55;c.yawRate*=.3;c.v=along2*Math.cos(c.yaw)+rebound*Math.sin(c.yaw);c.vy=-along2*Math.sin(c.yaw)+rebound*Math.cos(c.yaw);if(c.direction>0)c.v=Math.max(0,c.v);
    c.scrape=Math.min(1,.25+impact/8);
   }
   if(c.hit===0&&impact>2.2){c.contacts++;c.impact=impact;c.damage=clamp(c.damage+.012+impact*.009,0,1);c.hit=.6;}
  }
 }
 if(c.s>=length*laps){c.s=length*laps;c.done=true;c.finishTime=c.time;}
}
export function combinedForce(x,y,limit){const scale=Math.min(1,limit/Math.max(.001,Math.hypot(x,y)));return{x:x*scale,y:y*scale};}
function integrate(c,input,dt,curvature,length,laps){
 c.time+=dt;c.hit=Math.max(0,c.hit-dt);
 const throttle=clamp(input.gas||0,0,1),brake=clamp(input.brake||0,0,1),hand=clamp(input.handbrake||0,0,1),steer=clamp(input.steer||0,-1,1);
 // Turning the wheel takes time, especially on a keyboard; countersteer is quicker.
 const countersteering=c.steer*steer<0,steerRate=countersteering?3.6:steer===0?2.8:2.0;
 c.steer+=clamp(steer-c.steer,-steerRate*dt,steerRate*dt);
 const mass=1100,lf=1.18,lr=1.30,wb=lf+lr,offroad=Math.abs(c.lane)>7.4,mu=offroad?.48:1.05;
 if(c.direction<0){
  const braking=Math.max(brake,hand),speed=Math.abs(c.v),acceleration=(braking?0:throttle)*3.1*(1-c.damage*.2)*(offroad?.55:1)-braking*10-(speed>.001?.35+speed*.035:0);
  c.v=-clamp(speed+acceleration*dt,0,6);const rate=c.v/wb*Math.tan(steeringAngle(c));c.yawRate+=(rate-c.yawRate)*(1-Math.exp(-dt*12));c.vy+=(lr*rate-c.vy)*(1-Math.exp(-dt*12));
  if(Math.abs(c.v)<.05&&(!throttle||braking)){c.v=0;c.vy=0;c.yawRate=0;}c.gear=-1;c.rpm=950+Math.abs(c.v)*360+throttle*500;c.spin=c.frontSkid=c.rearSkid=c.slipAngle=0;c.drifting=false;c.driftChain=0;c.rearWheelSpeed=c.v/.303;
  advance(c,dt,curvature,length,laps);return;
 }
 c.driftIntent=hand&&c.v>5?.85:Math.max(0,c.driftIntent-dt);
 const aid=clamp(input.stability||0,0,1),power=Math.hypot(c.v,c.vy);
 // Aided drift: handbrake + turn starts it; keeping gas and direction holds it.
 if(aid&&hand&&Math.abs(steer)>.25&&c.v>10&&!offroad&&c.slide<=0){c.slide=.55;c.slideDir=Math.sign(steer);}
 if(c.slide>0){const hold=!offroad&&(c.hit===0||c.impact<5)&&power>8&&brake===0&&(hand>0||(throttle>0&&(input.driver??steer)*c.slideDir>.12));c.slide=hold?Math.min(.75,c.slide+dt*2):Math.max(0,c.slide-dt*1.3);c.driftIntent=Math.max(c.driftIntent,Math.min(.3,c.slide));}
 const delta=steeringAngle(c),cs=Math.cos(delta),sn=Math.sin(delta);
 const transfer=clamp(c.accel,-9,7)*mass*.46/wb;
 const frontLoad=mass*9.81*lr/wb-transfer,rearLoad=mass*9.81*lf/wb+transfer;
 const af=Math.atan2(c.vy+lf*c.yawRate,Math.max(3,c.v))-delta;
 const ar=Math.atan2(c.vy-lr*c.yawRate,Math.max(3,c.v));
 const lowSpeed=clamp(c.v/3,0,1),frontLimit=mu*frontLoad*(c.driftIntent>0||Math.abs(c.slipAngle)>.10?1:1.08);
 // Rear grip falls past the peak slip angle and with locked rear wheels.
 const rearLimit=mu*rearLoad*1.10*(1-(c.driftIntent>0?.08:0)*clamp((Math.abs(ar)-.10)/.5,0,1))*(1-hand*.68);
 const rearLateral=-rearLimit*Math.tanh(76000*ar/Math.max(1,rearLimit))*lowSpeed;
 // Reserve rear grip for cornering. A brief handbrake tap deliberately releases this assistance.
 const available=Math.sqrt(Math.max(0,rearLimit*rearLimit-rearLateral*rearLateral));
 const requested=throttle*mass*(6.4-3.5*Math.min(1,c.v/68))*(1-c.damage*.2)*(1-hand)*(1-brake);
 const drive=c.driftIntent>0?requested:Math.min(requested,available*(c.v<3&&Math.abs(c.steer)<.2?1.18:.88));
 const front=combinedForce(-brake*mass*8.7,-frontLimit*Math.tanh(60000*af/frontLimit)*lowSpeed,frontLimit);
 const rear=combinedForce(drive-brake*mass*4.5-hand*mass*6,rearLateral,rearLimit);
 const demandRatio=drive/Math.max(1,Math.sqrt(Math.max(0,rearLimit*rearLimit-rear.y*rear.y)));
 const spinTarget=hand?0:clamp((demandRatio-1)*.9,0,1.5);
 c.spin+=(spinTarget-c.spin)*(1-Math.exp(-dt*(spinTarget>c.spin?12:7)));
 // Slipstream lowers air drag; nitro is a deliberate arcade force.
 const tow=clamp(input.tow||0,0,1),wantBoost=!!input.boost&&throttle>0&&!brake&&!hand&&c.v>4;
 c.boosting=wantBoost&&c.nitro>(c.boosting?0:.08);c.tow=tow;
 c.nitro=clamp(c.nitro+dt*(c.boosting?-.42:.018+tow*.07),0,1);
 const drag=.28+.00058*c.v*c.v*(1-tow*.45)+(offroad?.40+c.v*.075:0)-(c.boosting?(offroad?1.2:4.6*(1-c.v/95)):0)-tow*.5;
 const ax=(rear.x+front.x*cs-front.y*sn)/mass+c.vy*c.yawRate-drag;
 const ay=(rear.y+front.y*cs+front.x*sn)/mass-c.v*c.yawRate;
 const angular=(lf*(front.y*cs+front.x*sn)-lr*rear.y)/1550;
 if(c.v<2){const rate=c.v/wb*Math.tan(delta);c.yawRate+=(rate-c.yawRate)*(1-Math.exp(-dt*12));c.vy+=(lr*rate-c.vy)*(1-Math.exp(-dt*12));}
 else{c.yawRate=clamp(c.yawRate+angular*dt,-3.5,3.5);c.vy=clamp(c.vy+ay*dt,-35,35);}
 // Modest stability assistance only when the driver lifts or countersteers; never follows the road.
 if(!hand&&c.v>3){const counter=steer*c.vy>0&&Math.abs(steer)>.12,esc=c.driftIntent===0&&c.slide<=0?clamp(input.stability||0,0,1):0,settle=(counter?1.8:c.driftIntent===0?1.15:0)+esc*4;if(esc&&Math.abs(c.vy)>c.v*.05)c.vy*=Math.exp(-dt*3*esc);const gripYaw=mu*9.81/Math.max(3,c.v),target=clamp(c.v/wb*Math.tan(delta),-gripYaw,gripYaw);c.yawRate+=(target-c.yawRate)*(1-Math.exp(-dt*settle));}
 if(c.slide>0&&c.v>4){
  const slip=Math.atan2(c.vy,c.v),goal=-c.slideDir*Math.min(.52,c.slide*.85),path=(input.line??curvature)*power;
  c.yawRate+=(clamp(path+(slip-goal)*3.4,-2.4,2.4)-c.yawRate)*(1-Math.exp(-dt*11));
  // Turn the velocity towards the chosen line, within extra grip a real tyre would not have.
  const turn=clamp((path-(ay+c.v*c.yawRate)/power)*.75,-7/power,7/power)*dt,vx=c.v;c.v-=c.vy*turn;c.vy+=vx*turn;
  const push=(throttle*(1-hand)*5.4+1.2)*dt;c.v+=push*Math.cos(slip);c.vy+=push*Math.sin(slip);
 }
 c.v=clamp(c.v+ax*dt,0,74);c.accel+=(ax-c.accel)*(1-Math.exp(-dt*6));
 if(c.v<.1&&Math.abs(c.vy)<.15){c.vy=0;c.yawRate=0;}
 // Separate body heading from its velocity: countersteering catches a slide.
 advance(c,dt,curvature,length,laps);
 c.slipAngle=Math.atan2(c.vy,Math.max(.5,c.v));
 c.frontSkid=clamp((Math.abs(af)-.07)*3+clamp(brake*mass*8.7/frontLimit-1,0,1)*clamp(c.v/5,0,1),0,1);
 c.rearSkid=clamp(Math.max(c.spin*.95,(Math.abs(ar)-.055)*3,hand*clamp(c.v/5,0,1)),0,1);
 c.rearWheelSpeed=hand?0:(c.v+c.spin*Math.max(7,c.v))/.303;
 c.drifting=!offroad&&(c.hit===0||c.slide>0)&&c.v>5&&Math.abs(c.slipAngle)>.11&&Math.abs(c.slipAngle)<1.25&&c.rearSkid>.15;
 if(c.drifting){const points=Math.hypot(c.v,c.vy)*Math.min(.85,Math.abs(c.slipAngle))*dt*12;c.driftScore+=points;c.nitro=clamp(c.nitro+points/1600,0,1);c.driftChain+=points;c.driftGrace=.7;}
 else{c.driftGrace=Math.max(0,c.driftGrace-dt);if(c.driftGrace===0||offroad||c.hit>0)c.driftChain=0;}
 const transmission=drivetrain(c.v,throttle,c.gear);c.gear=transmission.gear;
 const targetRpm=clamp(Math.max(transmission.rpm,throttle*(c.v<3?3300:0))+c.spin*2400,950,6800);
 c.rpm+=(targetRpm-c.rpm)*(1-Math.exp(-dt*(targetRpm>c.rpm?5:8)));

}
export function stepDriver(c,input,dt,curvature,length,laps=2){
 if(c.done||dt<=0)return;dt=clamp(dt,0,.04);
 // Bounded substeps keep tyre saturation stable on both 30 Hz and 120 Hz screens.
 const steps=Math.ceil(dt*120),h=dt/steps;
 for(let i=0;i<steps&&!c.done;i++)integrate(c,input,h,curvature,length,laps);
}
const rand=c=>{c.rng=(c.rng*1664525+1013904223)>>>0;return c.rng/4294967296;};
// Rivals use the inside of bends, look for a free side to pass, and now and then run wide.
export function planRival(c,cars,curvatureAt,dt){
 const near=curvatureAt(c.s+22),player=cars[0];
 let lane=[0,-2.4,2.2,-.8][c.id]??0;if(Math.abs(near)>.004)lane=Math.sign(near)*(3.6-c.id*.7);
 const ahead=cars.filter(o=>o!==c&&!o.done&&o.s>c.s&&o.s-c.s<20&&Math.abs(o.lane-c.lane)<2.5).sort((a,b)=>a.s-b.s)[0];
 if(ahead)lane=clamp(ahead.lane+(ahead.lane>0?-3.4:3.4),-5.4,5.4);
 else{const beside=cars.find(o=>o!==c&&!o.done&&Math.abs(o.s-c.s)<5.5&&Math.abs(o.lane-lane)<2.3);if(beside)lane=clamp(beside.lane+(c.lane>=beside.lane?2.6:-2.6),-5.6,5.6);}
 // Never drive into the car in front: match its speed until there is room.
 const blocker=cars.find(o=>o!==c&&!o.done&&o.s>c.s&&o.s-c.s<6+Math.max(0,c.v-o.v)*.9&&Math.abs(o.lane-c.lane)<2);c.cap=blocker?Math.max(4,blocker.v-(blocker.s-c.s<5.2?1.5:0)):Infinity;
 c.nextMistake-=dt;c.mistake=Math.max(0,c.mistake-dt);
 if(c.nextMistake<=0&&Math.abs(near)>.006&&c.v>20){c.mistake=1.5;c.nextMistake=13+rand(c)*16;}
 if(c.mistake>0)lane=-Math.sign(near||1)*6.4;
 c.targetLane=lane;
 // A gentle rubber band keeps the field in sight without teleporting anybody.
 const gap=player.s-c.s;c.band=1+clamp(gap/260,-.13,.10);
 return c;
}
export function stepRival(c,dt,curvature,length,pace=1,laps=2){
 if(c.done)return;c.time+=dt;c.hit=Math.max(0,c.hit-dt);
 const p=pace*(c.band||1)*(c.mistake>0?.80:1),turn=Math.abs(curvature),target=Math.min(c.cap??Infinity,57*p,Math.sqrt(7.4*p/Math.max(.001,turn)));
 const change=clamp((target-c.v)*3,-9.5,(6.1-3.7*Math.min(1,c.v/60))*p);c.braking=change<-2.5;
 c.v+=change*dt;c.v=Math.max(0,c.v);
 const wanted=clamp((c.targetLane-c.lane)*1.5,-3.4,3.4)*Math.min(1,c.v/12);c.laneV=(c.laneV||0)+(wanted-(c.laneV||0))*(1-Math.exp(-dt*5));
 c.lane+=c.laneV*dt;c.s+=c.v*dt;
 Object.assign(c,drivetrain(c.v,c.v<target?1:.2,c.gear));
 if(c.s>=length*laps){c.s=length*laps;c.done=true;c.finishTime=c.time;}
}
export function resolveContact(a,b){
 if(a.done||b.done)return false;
 const ds=Math.abs(a.s-b.s),dl=Math.abs(a.lane-b.lane);if(ds>4.1||dl>1.86)return false;
 const dir=a.lane===b.lane?(a.id>b.id?1:-1):Math.sign(a.lane-b.lane),fresh=a.hit===0&&b.hit===0;
 // Overlap is always separated, so cars never drive through one another.
 const push=(1.87-dl)*(ds>3?.12:.5);a.lane=clamp(a.lane+dir*push,-13.2,13.2);b.lane=clamp(b.lane-dir*push,-13.2,13.2);
 const back=a.s<b.s?a:b,front=back===a?b:a,closing=back.v-front.v;
 if(ds>2.6&&closing>0){const mean=(back.v+front.v)*.5;back.v=Math.max(0,mean-closing*.1);front.v=mean+closing*.05;}
 const impact=Math.hypot(closing,(a.vy+(a.laneV||0))-(b.vy+(b.laneV||0)));
 // Leaning on a neighbour is not a crash.
 if(!fresh||impact<1.6)return false;
 a.impact=b.impact=Math.max(.8,impact);
 if(ds<=2.6){a.v*=.975;b.v*=.965;}
 const damage=.008+Math.min(.10,Math.abs(closing)*.004);a.damage=clamp((a.damage||0)+damage,0,1);b.damage=clamp((b.damage||0)+damage,0,1);a.hit=b.hit=.6;a.contacts++;b.contacts++;return true;
}
// 0..1 when tucked in behind another car at speed.
export function slipstream(c,cars){
 let best=0;if(c.v<18||c.direction<0)return 0;
 for(const o of cars){if(o===c||o.done)continue;const d=o.s-c.s;if(d<4.5||d>30)continue;const side=Math.abs(o.lane-c.lane);if(side<2)best=Math.max(best,(1-side/2)*(1-(d-4.5)/25.5));}
 return Math.min(1,best*1.5);
}
// Optional driving aid. level: 0 off, .55 light, 1 full. Returns a new input.
export function applyAssist(c,input,level,curvatureAt){
 if(!level||c.direction<0||c.done)return input;
 const v=c.v,off=Math.abs(c.lane)>7.2,out={...input,stability:level};
 const k=curvatureAt(c.s+Math.max(4,v*.32)),goal=clamp(c.lane,-3.2,3.2),sliding=input.handbrake||c.slide>0||c.driftIntent>.2;
 const yawGoal=Math.atan((goal-c.lane)/Math.max(12,v*.9)),path=c.yaw+Math.atan2(c.vy,Math.max(3,v)),kappa=k+(yawGoal-path)*1.7/Math.max(7,v*.42);out.line=kappa+(input.steer||0)*.002;out.driver=input.steer||0;
 const own=clamp((Math.atan(2.48*kappa)+.0030*v*v*kappa)*(1+.0055*v*v)/.52,-1,1),user=input.steer||0;
 const weight=level*(sliding?.25:1)*(1-Math.min(1,Math.abs(user))*(level>.9?.45:.8));
 out.steer=clamp(user+own*weight,-1,1);
 if(!sliding&&v>9){let over=-9;for(let d=0;d<=95;d+=9.5){const vc2=7.8/Math.max(.0012,Math.abs(curvatureAt(c.s+d)));over=Math.max(over,v-Math.sqrt(vc2+2*5*d));}
  const slack=level>.9?0:2.2;if(over>slack-1){out.gas=Math.min(out.gas,over>slack?0:.5);if(over>slack){out.brake=Math.max(out.brake||0,clamp((over-slack)*.22,.1,.6));out.boost=false;}}}
 if(off&&v>16)out.boost=false;
 return out;
}
export function standings(cars){return[...cars].sort((a,b)=>a.done&&b.done?a.finishTime-b.finishTime:a.done?-1:b.done?1:b.s-a.s);}
