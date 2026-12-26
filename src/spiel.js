import * as T from 'three';
import {PI,TAU,sin,cos,min,max,sqrt,abs,hypot,floor,round,wrap,clamp,smooth,mix,damp,vec,scene,camera,random,state,axes,run,stats,setText,load,store,sound,ambience,impact,moment,finish,view} from './engine.js';
import {group,mesh,mat,unlit,box,rod,disc,torus,orb,loft,bake,grid,shade,paint,instances,glow,clouds,motes,world} from './art.js';
import {walls,tower,ladder} from './city.js';
import {sedan} from './cars.js';
import {roadMap} from './street.js';

const r=random(183), span=64,loop=span*10,launch=18.3;
const plane=group(),origin=group(),skyline=group(),rows=[],vents=[],springs=[],wings=[];
const white=mat(0xfff8ea),ink=mat(0x282837);
const seeds=Float32Array.from({length:2500},()=>r());
let trace, d,x,h,speed,vy,pitch,bank,heading,stopped,streets,close,total,lastAir,air,ready,record,light;
function glider(){
  for(const s of [-1,1]){
    const stripe=paint(256,256,(c,w,h)=>{
      c.fillStyle='#fffcf6';c.fillRect(0,0,w,h);
      c.fillStyle='#d14c25';c.fillRect(207,0,9,h);c.fillRect(223,0,3,h);
    });
    for(let i=0;i<3;i++){
      const paper=mat([0x95abb7,0xfff6df,0xe4ded5][i],{side:T.DoubleSide,emissive:0xfff4df,emissiveIntensity:i===1?.198:.057});
      if(i===1)paper.map=stripe;
      const g=grid(5,7,(u,v)=>{
        const px=mix([.006,.095,.643][i],[.095,.643,.668][i],u)*v;
        return [s*px,mix([-.082,.062,.015,.086][i],[.062,.015,.086][i],u)*v,-.82+v*(1.34+.1*px)];
      });
      const o=mesh(plane,g,paper);
      wings.push({o,s,base:g.attributes.position.array.slice()});
    }
  }
  const shadeGeo=new T.BufferGeometry();
  shadeGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,-.8,-.664,0,.58,.664,0,.58],3));
  trace=mesh(scene,shadeGeo,unlit(0x15122b,{side:T.DoubleSide,transparent:true,opacity:.76,depthWrite:false}),0,.051,0,false);
}
function fold(t){
  for(const {o,s,base} of wings){
    const g=o.geometry,p=g.attributes.position;
    for(let j=0;j<p.count;j++){
      const bend=base[j*3]**2*(.33*abs(bank)-.28*s*bank+sin(t*22+j*.068)*speed*.0032);
      p.setY(j,base[3*j+1]+bend);
    }
    p.needsUpdate=true;g.computeVertexNormals();
  }
}
function room(){
  const night=mat(0x1d212d),wood=mat(0x633f32),frame=mat(0x83573c),metal=mat(0x254751,{metalness:.4});
  const g=group(origin,0,launch,-1.25);
  for(const s of [-1,1]){
    box(g,night,5.1,7,.34,s*4.25,.78,0);
    box(g,frame,.134,3.98,.49,1.68*s,1.47,.05);
    const sash=group(g,s*1.59,0,0);sash.rotation.y=s*1.21;
    for(const a of [0,1.47])box(sash,wood,.082,3.21,.099,-s*a,1.44,0);
    for(const a of [-.16,1.48,3.04])box(sash,wood,1.47,.066,.094,-s*.737,a,0);
    box(sash,wood,.044,3.18,.056,-s*.738,1.44,0);
  }
  box(g,night,4,3,.35,0,-1.64,0);box(g,night,4,2,.34,0,4.05,0);
  box(g,frame,3.83,.24,.68,0,-.128,0);box(g,wood,4.87,.178,2.77,0,-.09,1.64);
  for(let i=0;i<19;i++)box(g,frame,4.72,.003,.008,0,.001,i*.144+.29);
  const sketch=paint(512,512,c=>{
    c.fillStyle='#efe4c5';c.fillRect(0,0,512,512);
    for(let i=0;i<10;i++)for(let j=0;j<18;j++){
      c.fillStyle=r()<.91?'#b4b1a3':'#73996a';c.fillRect(i*56,j*29,49,22);
    }
    c.fillStyle='#6694a7';c.fillRect(350,0,161,512);
    c.strokeStyle='#e07f4c';c.lineWidth=7;c.beginPath();c.moveTo(108,512);c.lineTo(291,0);c.stroke();
  });
  const map=box(g,mat(0xede8e4,{map:sketch}),1.14,.005,1.13,-.313,.005,1.42);map.rotation.y=.23;
  disc(g,metal,.23,.06,1.28,.031,1.23);
  rod(g,metal,vec(1.28,.05,1.23),vec(1.39,.62,1.26),.032);
  rod(g,metal,vec(1.39,.62,1.26),vec(1.07,1,1.21),.029);
  const lamp=group(g,1.07,.845,1.21);lamp.rotation.z=-.42;
  disc(lamp,metal,.235,.29,0,0,0,22,.074);
  disc(lamp,unlit(0xffdb97),.226,.013,0,-.141,0,20);
  glow(lamp,0xffae41,1.63,1.21,0,-.17,0,.56);
  const bulb=new T.PointLight(0xffa746,1.61,2.41);bulb.position.y=-.22;lamp.add(bulb);
  disc(g,metal,.136,.252,-1.21,.13,1.09);
  for(let i=0;i<6;i++)rod(g,mat([0xe18534,0x35477f,0xae5a46][i%3]),vec(-1.21,.114,1.07),vec(-1.25+r(-.151,.14),.52+r(0,.15),1.1+r(-.1,.14)),.017,6);
  bake(origin);
}
function grove(parent,n,place){
  const pts=Array.from({length:n},(_,i)=>place(i));
  instances(parent,new T.CylinderGeometry(.055,.108,2.4,6),ink,n*3,(o,j)=>{
    const a=pts[floor(j/3)],b=j*2.39;
    o.position.set(a.x+.588*sin(b),2.659+.39*sin(j),a.z+.59*cos(b));
    o.quaternion.setFromUnitVectors(vec(0,1,0),vec(sin(b),1,cos(b)).normalize());
  });
  instances(parent,new T.CylinderGeometry(.104,.234,4,6),ink,n,(o,i)=>o.position.copy(pts[i]).setY(2));
  instances(parent,new T.IcosahedronGeometry(1,1),mat(0xffffff,{flatShading:true}),n*6,(o,i)=>{
    const a=pts[floor(i/6)];o.position.set(a.x+sin(i)*1.24,4.16+r(-.81,1.62),a.z+cos(i)*1.23);
    o.scale.set(r(1.21,2.1),r(1.5,2.61),r(1,2.2));o.rotation.set(i,cos(i),i*2);
    return new T.Color().setHSL(r(.187,.284),.47,r(.098,.28));
  });
}
function park(parent,x,z){
  const g=group(parent,x,0,z),rock=mat(0x96836a);
  box(g,mat(0x749441),42,.16,42,0,.123,0);
  for(const a of [0,PI/2])box(g,rock,41,.042,4.2,0,.21,0).rotation.y=a;
  disc(g,rock,6.14,1.08,0,.57,0,26);disc(g,mat(0x52abc1),5.87,.086,0,1.107,0,25);
  disc(g,rock,1.21,2.35,0,2.14,0,17,.62);disc(g,rock,.91,.74,0,3.41,0,17,2.23);
  springs.push(motes(g,280,0xe6fcff,.48,{opacity:.93,add:true}));
  grove(g,38,i=>vec((i%2?1:-1)*r(5,19),0,(i%3?1:-1)*r(6,19)));
}

function street(j,asphalt,concrete){
  const root=group(),buildings=[],taxis=[],base=j*span,row={root,base,buildings,taxis};rows.push(row);
  box(root,asphalt,726,.05,span,0,-.041,-span*.5,false);
  const blocks=group(root),facades=walls(false);
  for(let k=-3;k<3;k++){
    const cx=k*span+span/2;
    box(blocks,concrete,46,.199,46,cx,.038,-32,false);
    if(abs(cx)<80){
      for(const s of [-1,1]){
        box(blocks,white,.25,.16,46,cx+22.89*s,.092,-32);
        box(blocks,white,46,.16,.25,cx,.092,-32+s*22.89);
        for(let l=-9;l<=9;l++){
          box(blocks,ink,2.4,.013,.031,cx+21.64*s,.138,-32+l*2.4);
          box(blocks,ink,.031,.013,2.4,cx+l*2.4,.138,-32+s*21.64);
        }
      }
    }
    if((j===2&&k===0)||(j===7&&k===-1)){park(root,cx,-32);continue}
    for(const a of [-1,1])for(const b of [-1,1]){
      const x=cx+10.27*a,z=-32+b*10.26;
      const h=r(12.1,31.8)+(abs(x)>61?r(6,23):0);
      const top=tower(blocks,facades[floor(r(0,6))],20.38,h,20.4,x,.129,z,r()<.37);
      buildings.push({x,z,h:h+.64});
      if(top.children.length>5&&abs(x)<94){
        for(let l=0;l<14;l++){
          const a=TAU*l/14;
          box(top,ink,.05,3.54,.065,sin(a)*1.882,h+4.48,cos(a)*1.882);
        }
        for(const y of [2.91,5.86])disc(top,ink,1.959,.146,0,h+y,0,15);
      }
      if(abs(x)<68&&r()<.52){
        const metal=group(top,-Math.sign(x)*10.21,2.77,0);metal.rotation.y=-Math.sign(x)*PI/2;
        ladder(metal,0,0,0,max(2,floor(h/3.1)-1));
      }
      const unit=box(top,concrete,r(3.41,7.23),r(1,2.13),r(4.01,8.43),r(-5,5),h+.66,-3.3);
      if(abs(x)<96){
        const y=unit.position.y+unit.scale.y*.5,vx=unit.position.x;
        disc(top,ink,1.35,.2,vx,y,-3.3,12);
        for(let l=-3;l<=3;l++)box(top,concrete,2.02,.08,.105,vx,y+.136,-3.3+.253*l);
        for(const s of [-1,1]){
          box(top,concrete,.182,.64,20.23,s*10.08,h+.381,0);
          box(top,concrete,20.23,.64,.18,0,h+.381,s*10.08);
          box(top,ink,.12,.14,9,unit.position.x+s*.14,h+.281,2);
        }
      }
      for(let l=0;l<2;l++)box(top,ink,1.3,1.47,1.64,-5,h+.81,l*2+2);
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<9;i++){
      box(blocks,white,.78,.017,3.8,(i-4)*1.594,.016,s*7.64);
      box(blocks,white,3.8,.019,.78,7.61*s,.015,(i-4)*1.64);
    }
    for(let i=0;i<4;i++)box(blocks,white,.22,.034,5,s*4,.014,-i*11.24-15);
    box(blocks,mat(0xe4aa37),.14,.033,44,.16*s,.013,-32);
  }
  bake(blocks);
  grove(root,9,i=>vec((i%2?1:-1)*10.02,0,-11-i*4.83));
  for(let i=0;i<6;i++){
    const car=sedan(root,i%2?0xf9aa1c:0x9ea6a7,i%2===1);
    taxis.push({car,mode:i%3,lane:floor(i/3),x:r(-60,67),z:r(0,span),speed:r(5.37,11.3)});
  }
  if(j%2!==0){
    const x=j===1?0:[0,-6,57,-4,-57][(j-1)/2];
    const steam=motes(root,420,0xfffdfa,5.63,{opacity:.346});
    disc(root,ink,1.271,.031,x,.043,0,21);
    for(let z=0;z<7;z++)box(root,concrete,.092,.03,1.86,(z-3)*.26+x,.077,0,false);
    vents.push({x,steam,row});
  }
}
function city(){
  const m=roadMap({wet:false,lines:false,color:'#655f60'});m.repeat.set(28,3);
  const streetMat=mat(0xada7a4,{map:m,bumpMap:m,bumpScale:.044}),cement=mat(0xc3bba7);
  for(let j=0;j<10;j++)street(j,streetMat,cement);
  const facade=walls(false);
  for(let i=0;i<245;i++){
    const x=r(-425,425),z=abs(x)<198?r(-595,-390):r(-533,72);
    const h=r(25,94)+38*sin(x*.02);
    const b=tower(skyline,facade[i%6],r(18,34),max(19,h),r(19,32),x,0,z);
    if(i%6===0){
      box(b,cement,13,9,13,0,h+4,0);disc(b,ink,.473,16,0,h+15,0,5,.06);
    }
  }
  const peak=group(skyline,88,0,-382);
  tower(peak,facade[5],38,112,38);
  for(let j=0;j<4;j++)tower(peak,facade[4],31-j*5,13,31-j*5,0,112+j*13,0);
  disc(peak,white,2.51,40,0,183,0,9,.093);
  bake(skyline);
  skyline.traverse(o=>{o.castShadow=false});
  for(let i=0;i<7;i++)clouds(scene,-320+134*i,r(178,224),-574,r(186,336),r(59,96),134+i);
}
function setup(){
  stats(['streets','Straßen'],['alt','Höhe'],['dist','Flug']);
  light=world({top:'#277cce',horizon:'#fcddbe',ambient:'#c4dfff',ground:'#64536a',light:'#ffdea2',sun:[62,42,-162],power:4.08,hemi:1.67,
    density:.00286,fog:'#a8c6e6',exposure:1.02,shadow:64,map:2048,far:1060});
  glider();room();city();
}
function reset(){
  d=x=vy=pitch=bank=heading=stopped=streets=close=total=lastAir=air=0;
  record=Number(load('dist'))||0;
  speed=0;h=launch+.092;ready=true;
  arrange();
}
const relative=base=>wrap(d-base+loop-148,loop)-loop+148;
function arrange(){
  origin.visible=d<11;origin.position.z=d;
  for(const row of rows){
    row.root.position.z=relative(row.base);row.root.visible=row.root.position.z<73&&row.root.position.z>-407;
  }
}
function obstacle(increment){
  for(const row of rows){
    const off=relative(row.base)+increment;if(off<0||off>span)continue;
    for(const b of row.buildings){
      if(abs(x-b.x)<10.7&&abs(off+b.z)<10.98&&h<b.h-.32)return true;
    }
  }
  return false;
}
function tick(dt,t){
  const {x:turn,y:stick}=axes();
  if(stopped){
    stopped+=dt;speed=max(0,speed-dt*9.31);if(obstacle(speed*dt)){speed=0;sound(1920,182,.18,.18)}else d+=speed*dt;streets=floor((d+.3)/span);
    pitch=damp(pitch,0,8,dt);bank=damp(bank,0,8,dt);
    if(speed===0){
      total=floor(d);
      if(total>record){record=total;store('dist',total)}
      finish(true,streets+' Straßen','Der Flieger ist nach '+total+' Metern ausgerollt.','Weitester Flug   ·   '+record+' m');
    }
    return;
  }
  if(t<.68){
    speed=mix(0,13.88,smooth(0,.44,t));d+=dt*speed;
    h=launch+.092+smooth(0,.37,t)*.73;pitch=.12*sin(t/.68*PI);
    if(ready){ready=false;sound(2410,490,.55,.3)}
  }else{
    bank=damp(bank,turn,3.81,dt);pitch=damp(pitch,stick*.504,3.63,dt);
    heading=damp(heading,bank*.761,3.1,dt);
    const sunny=smooth(12,5,abs(wrap(d+32,span)-32))*smooth(52,0,h);
    let lift=0;
    for(const vent of vents){
      const dist=hypot(.98*(x-vent.x),relative(vent.row.base)*.54);
      lift=max(lift,smooth(12,3,dist)*smooth(61,14,h));
    }
    if(lift>.16&&lastAir<=.16){sound(647,3690,1.31,.45);impact(.112)}
    lastAir=lift;
    speed=clamp(speed+dt*(.97-pitch*10.5-speed*.098-.88*bank**2),5.41,24.53);
    const push=lift*34.7+sunny*2.7;
    const stall=max(0,9.85-speed);
    vy=damp(vy,Math.sin(pitch)*speed-.51-stall*.92-.043*speed+push,3.3,dt);
    h=clamp(h+vy*dt,.103,96);
    air=damp(air,lift,3.8,dt);
    x=clamp(x+speed*sin(heading)*dt,-106,106);
    // Vor einer Stirnwand am Hindernis entlanggleiten, bis die nächste Gasse frei ist.
    const delta=dt*speed*cos(heading);
    if(obstacle(delta)){
      const dir=x<round(x/span)*span?1:-1;
      x+=dt*speed*1.35*dir;heading=damp(heading,dir*1.15,8,dt);
      if(close<=0){impact(.092);sound(1268,174,.155,.13);close=.45}
    }else d+=delta;
    if(vy>6&&h>30.8&&air>.16)moment('thermik',.19);
    for(const row of rows){
      const off=relative(row.base);if(off>67||off<0)continue;
      for(const b of row.buildings){
        const dx=x-b.x,dz=off+b.z;
        if(h>=b.h+.12||abs(dx)>10.68||abs(dz)>10.68)continue;
        if(h<b.h-.32){
          x+=Math.sign(dx)*dt*speed;heading*=-.54;bank*=-.34;
        }else{h=b.h+.14;vy=max(1.33,vy)}
        speed*=.79;impact(.118);sound(1268,174,.155,.13);break;
      }
    }
    if(h<=.104){
      h=.094;stopped=.001;sound(1353,136,1.45,.49);impact(.19);
    }
  }
  const count=floor((d+.3)/span);
  if(count>streets)streets=count;
  ambience(405+86*speed+584*air,min(.58,.14+.014*speed+air*.24));
  close-=dt;
  if(abs(turn)>.25&&close<0){
    sound(2481,810,.116,.067);close=.27;
  }
}

function draw(dt,t){
  arrange();
  for(const s of springs)s.update((p,i)=>{
    const a=TAU*seeds[5*i],u=wrap(seeds[i*5+1]+t*.55,1);
    const v=4.5*u;
    p.setXYZ(i,sin(a)*v,3.8+13.63*u*(1-u)-u*2.7,cos(a)*v);
  });
  for(const {steam,x:vx,row} of vents){
    const dist=hypot(row.root.position.z,x-vx);
    steam.obj.visible=dist<285;
    if(!steam.obj.visible)continue;
    steam.update((p,i)=>{
      const a=i*5,u=wrap(seeds[a]+t*(.239+.128*seeds[a+1]),1);
      const theta=seeds[a+2]*TAU+u*6.3,rad=(.64+u*7.45)*seeds[a+3];
      p.setXYZ(i,vx+cos(theta)*rad+u*1.73*sin(23*u+t),u*(40+19*seeds[a+4]),sin(theta)*rad+u*u*5);
    });
  }
  let ground=.08;
  for(const row of rows){
    const z=row.root.position.z;
    if(!row.root.visible)continue;
    for(const obj of row.buildings){
      if(abs(x-obj.x)<10.3&&abs(z+obj.z)<10.3)ground=max(ground,obj.h);
    }
    for(const car of row.taxis){
      const o=car.car;
      o.visible=z>-118;
      if(!o.visible)continue;
      if(car.mode===0){o.position.set(64-wrap(8*t+car.lane*64-12,128),.04,3.8);o.rotation.y=PI/2}
      else{
        const s=car.mode===1?1:-1;
        o.position.set(s*4.86,.04,-wrap(8*t*s+car.lane*32+4,span));o.rotation.y=s===1?0:PI;
      }
    }
  }
  const floorY=abs(x-round(x/span)*span)>8.62&&abs(d-round(d/span)*span)>8.62?.254:.035;
  plane.position.set(x,h+floorY*smooth(1,.17,h),0);plane.rotation.set(pitch,-heading,-bank*1.05,'YXZ');
  trace.position.set(x,max(floorY+.022,ground),0);trace.rotation.y=-heading;trace.visible=d>3;
  trace.material.opacity=.8-.41*smooth(0,62,h-ground);fold(t);
  const title=state.phase==='intro',small=camera.aspect<1;
  const start=smooth(2,11,d),high=smooth(6,54,h),up=smooth(3,14,vy),land=1-smooth(.4,4,h);
  const eye=vec(x-sin(heading)*2.65,h+mix(.67,1.41+high*.76-.36*up-.47*land+clamp(vy*.092,-.54,2.12)*(1-land),start),mix(1.81,3.43-.74*land,start)+(small?(title?1.06:.68):0));
  const focus=vec(x+sin(heading)*2.14,h+mix(.1,-.95-high*1.11+land*.38+up*2.12,start),-1.11-4.1*start);
  if(title){
    eye.x=small?.16:.71;eye.y=h+.78;focus.x=small?0:-1.52;
    focus.y=h+(small?-1.57:.03);
  }
  view(eye,focus,(title?54:51+speed*.47+up*2.1)+(small?13:0),dt,10,.066*bank);
  light.follow(x,12,-28);
  setText('#streets',streets);setText('#alt',round(h)+' m');setText('#dist',floor(d)+' m');
}
import {race} from './rennen.js';
const duo=race({
  rule:'Der längere Flug zählt. Vergleicht nach der Landung die Strecke und die Zahl der überflogenen Straßen.',
  read:()=>[floor(d),d,x,h,pitch,heading,bank,streets],
  show:v=>v[0]+' m · '+v[7]+' Str.',source:()=>plane,size:.31,range:61,
  locate(o,[p,at,cx,cy,angle,dir,roll]){
    o.position.set(cx,cy,d-at);o.rotation.set(angle,-dir,-roll*1.05,'YXZ');return hypot(cx-x,cy-h,at-d);
  }
});
run({duo,id:'fensterflug',title:'Fenster\nflug',over:'Manhattan    /    07.26 Uhr',start:'Losfliegen',
  text:'Ein Blatt Papier, ein offenes Fenster. Wie viele Straßen schaffst du im Aufwind der Stadt?',
  aside:'Im Sinkflug holst du Schwung. Über hellem Asphalt und weißem Dampf gewinnst du Höhe.',
  controls:[['← →','Kurven'],['↑','Steigen'],['↓','Im Sinkflug Tempo holen'],['Maus ziehen','Richtung wählen']],
  phone:'Links steuern. Nach oben ziehen zum Steigen, nach unten für Tempo.',
  victory:'Gelandet',mouseAxis:true,setup,reset,tick,draw});
