/* Aurora Break: deterministic fixed-step simulation, no DOM dependency. */
(function(root,factory){const levels=typeof module==="object"?require("./levels.js"):root.AURORA_LEVELS||AURORA_LEVELS;const api=factory(levels);if(typeof module==="object")module.exports=api;else root.AuroraCore=api;})(globalThis,function(data){
"use strict";
const W=640,H=480,DT=1/60,R=6,BASE=104,EXPANDED=160,PY=434,PH=12,MIN=210,MAX=520;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function makeBricks(index){const g=data.grid;return data.levels[index].rows.flatMap((row,y)=>[...row].flatMap((type,x)=>type==="."?[]:[{id:y*10+x,type,x:g.x+x*(g.width+g.gapX),y:g.y+y*(g.height+g.gapY),w:g.width,h:g.height,hp:type==="S"?Infinity:type==="2"?2:1,alive:true}]))}
function makeBall(x,y,vx,vy){return {x,y,vx,vy,r:R}}
function speed(ball,target){const mag=Math.hypot(ball.vx,ball.vy)||1;const v=clamp(target??mag,MIN,MAX);ball.vx=ball.vx/mag*v;ball.vy=ball.vy/mag*v}
class Game{
 constructor(){this.reset()}
 reset(){this.level=0;this.score=0;this.lives=3;this.elapsed=0;this.ticks=0;this.loadLevel(0)}
 loadLevel(index){this.level=index;this.bricks=makeBricks(index);this.paddle={x:W/2,w:BASE,y:PY,h:PH};this.expand=0;this.drops=[];this.serve()}
 serve(){this.state="ready";this.balls=[makeBall(this.paddle.x,PY-R-2,0,0)]}
 remaining(){return this.bricks.filter(b=>b.alive&&b.type!=="S").length}
 move(x){if(["won","lost","clear","paused"].includes(this.state))return;this.paddle.x=clamp(x,this.paddle.w/2+4,W-this.paddle.w/2-4);if(this.state==="ready")this.balls[0].x=this.paddle.x}
 launch(){if(this.state!=="ready")return;this.state="playing";const b=this.balls[0];b.vx=125+this.level*10;b.vy=-Math.sqrt((260+this.level*25)**2-b.vx*b.vx)}
 toggle(){if(this.state==="playing"){this.state="paused"}else if(this.state==="paused"){this.state="playing"}else if(this.state==="ready")this.launch()}
 next(){if(this.state==="clear"&&this.level<data.levels.length-1)this.loadLevel(this.level+1)}
 catchDrop(type){if(type==="E"){this.expand=8;this.paddle.w=EXPANDED;this.paddle.x=clamp(this.paddle.x,EXPANDED/2+4,W-EXPANDED/2-4)}else if(type==="M"&&this.balls.length&&this.balls.length<3){const source=this.balls[0],v=clamp(Math.hypot(source.vx,source.vy),MIN,MAX);for(const theta of [-.65,.65]){if(this.balls.length>=3)break;const angle=Math.atan2(source.vy,source.vx)+theta;let vx=v*Math.cos(angle),vy=v*Math.sin(angle);if(Math.abs(vy)<v*.35)vy=(vy<0?-1:1)*v*.35;const b=makeBall(source.x,source.y,vx,vy);speed(b,v);this.balls.push(b)}}}
 hit(brick){if(!brick.alive||brick.type==="S")return;brick.hp--;if(brick.hp===0){brick.alive=false;this.score+=brick.type==="2"?200:100;if(brick.type==="E"||brick.type==="M")this.drops.push({type:brick.type,x:brick.x+brick.w/2,y:brick.y+brick.h/2})}}
 step(dt=DT){
  if(this.state!=="playing")return;
  this.elapsed+=dt;this.ticks++;
  if(this.expand>0){this.expand=Math.max(0,this.expand-dt);if(this.expand<1e-8){this.expand=0;this.paddle.w=BASE}}
  for(const d of this.drops){const old=d.y;d.y+=115*dt;if(old<=PY+PH&&d.y+8>=PY&&Math.abs(d.x-this.paddle.x)<=this.paddle.w/2+8){this.catchDrop(d.type);d.caught=true}}
  this.drops=this.drops.filter(d=>!d.caught&&d.y<H+12);
  // Each substep travels at most 2 px; radius 6 and bricks 18 px.
  // One candidate collision resolves per substep. The contact lock is released
  // only after geometric separation, preventing repeated damage while embedded.
  for(const b of this.balls){
   speed(b);const sub=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/2)),h=dt/sub;
   for(let k=0;k<sub;k++){
    const ox=b.x,oy=b.y;b.x+=b.vx*h;b.y+=b.vy*h;
    if(b.x<R){b.x=R;b.vx=Math.abs(b.vx)}if(b.x>W-R){b.x=W-R;b.vx=-Math.abs(b.vx)}
    if(b.y<R){b.y=R;b.vy=Math.abs(b.vy)}
    const p=this.paddle;
    if(b.vy>0&&oy+R<=p.y&&b.y+R>=p.y&&Math.abs(b.x-p.x)<=p.w/2+R){
     const q=clamp((b.x-p.x)/(p.w/2),-1,1),angle=q*Math.PI*.36,mag=clamp(Math.hypot(b.vx,b.vy)+7,MIN,MAX);
     b.x=clamp(b.x,R,W-R);b.y=p.y-R-.01;b.vx=Math.sin(angle)*mag;b.vy=-Math.cos(angle)*mag;
    }
    // circle against closest AABB point, then resolve position on approach-side.
    const overlap=t=>t.alive&&((b.x-clamp(b.x,t.x,t.x+t.w))**2+(b.y-clamp(b.y,t.y,t.y+t.h))**2<R*R);
    if(b.contact!==undefined&&!this.bricks.some(t=>t.id===b.contact&&overlap(t)))b.contact=undefined;
    const t=this.bricks.find(overlap);if(t){
     let axis;
     if(oy+R<=t.y&&b.vy>0)axis="top";else if(oy-R>=t.y+t.h&&b.vy<0)axis="bottom";else if(ox+R<=t.x&&b.vx>0)axis="left";else if(ox-R>=t.x+t.w&&b.vx<0)axis="right";
     else{const distances=[["top",Math.abs(b.y-t.y+R)],["bottom",Math.abs(t.y+t.h-b.y+R)],["left",Math.abs(b.x-t.x+R)],["right",Math.abs(t.x+t.w-b.x+R)]];axis=distances.sort((a,z)=>a[1]-z[1])[0][0]}
     if(axis==="top"){b.y=t.y-R-.01;b.vy=-Math.abs(b.vy)}
     if(axis==="bottom"){b.y=t.y+t.h+R+.01;b.vy=Math.abs(b.vy)}
     if(axis==="left"){b.x=t.x-R-.01;b.vx=-Math.abs(b.vx)}
     if(axis==="right"){b.x=t.x+t.w+R+.01;b.vx=Math.abs(b.vx)}
     if(b.contact!==t.id){this.hit(t);b.contact=t.id}
    }
    if(b.y-R>H)break;
   }
  }
  this.balls=this.balls.filter(b=>b.y-R<=H);
  if(this.remaining()===0){this.state=this.level===data.levels.length-1?"won":"clear";return}
  if(this.balls.length===0){this.lives--;this.drops=[];this.expand=0;this.paddle.w=BASE;this.paddle.x=clamp(this.paddle.x,BASE/2+4,W-BASE/2-4);if(this.lives<=0)this.state="lost";else this.serve()}
 }
 snapshot(){return {state:this.state,score:this.score,lives:this.lives,level:this.level+1,remaining:this.remaining(),expand:this.expand,elapsed:this.elapsed,ticks:this.ticks,paddle:{...this.paddle},balls:this.balls.map(b=>({...b})),drops:this.drops.map(d=>({...d}))}}
}
return {Game,makeBricks,makeBall,constants:{W,H,DT,R,BASE,EXPANDED,PY,PH,MIN,MAX},data};
});
