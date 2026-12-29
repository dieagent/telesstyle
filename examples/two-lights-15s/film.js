// Two Lights. Every contour, texture, expression, light and particle is drawn here.
// World coordinates in pixels. The art is deterministic even when the player seeks backwards.
(() => {
const W=1080,H=1920,PI=Math.PI,TAU=PI*2, {cos,sin,abs,pow,floor,sqrt}=Math;
const ink='#100f1f', black='#060a17', pale='#ffdfad';
const cut=x=>Math.min(1,Math.max(0,x)), smooth=x=>cut(x)**2*(3-2*cut(x));
const ramp=(t,a,b)=>smooth((t-a)/(b-a));
const R=i=>{let x=Math.imul(i+21233,0x9e3779b9);x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296};
let g;
function path(d,c,s,w=3){const p=typeof d==='string'?new Path2D(d):d;if(c){g.fillStyle=c;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke(p)}return p}
function line(d,c,w=2){path(d,null,c,w)}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(x,y,rx,ry,c,s,w=2,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return path(p,c,s,w)}
function stops(q,cols){cols.forEach((c,i)=>q.addColorStop(i/(cols.length-1),c));return q}
const linear=(x,y,u,v,...cols)=>stops(g.createLinearGradient(x,y,u,v),cols);
const rad=(x,y,r,...cols)=>stops(g.createRadialGradient(x,y,0,x,y,r),cols);
function glow(x,y,r,c,mode="screen",h=1){g.save();g.translate(x,y);g.scale(1,h);g.globalCompositeOperation=mode;box(-r,-r,2*r,2*r,rad(0,0,r,c,c.slice(0,7)+'00'));g.restore()}
function at(x,y,sx,sy,fn,a=0,alpha=1){g.save();g.translate(x,y);g.rotate(a);g.scale(sx,sy);g.globalAlpha*=cut(alpha);fn();g.restore()}
function mask(p,fn){g.save();g.clip(p);fn();g.restore()}
function setup(){g.lineJoin='round';g.lineCap='round'}
function plate(w,h,fn,x=0,y=0){const save=g,c=document.createElement('canvas');c.width=w;c.height=h;g=c.getContext('2d');setup();g.translate(x,y);fn();g=save;return c}
function paper(){
  let im=g.createImageData(1080,1920),d=im.data;
  for(let i=0;i<d.length;i+=4){let r=R(i);d[i]=d[i+1]=d[i+2]=r>.49?245:8;d[i+3]=floor(8+abs(r-.5)*37)}
  g.putImageData(im,0,0);
  for(let i=0;i<7500;i++){
    let x=1080*R(i+10),y=1920*R(i+2408);
    line('M'+x+' '+y+'l'+(R(i+91)*38-23)+' '+(R(i+339)*31-14),i%2?'#fff1d221':'#0104142b',.6+R(i))
  }
}
function pine(x,y,h,c,seed){
  at(x,y,h/500,h/500,()=>{
    path('M-10 0L-1 -497L11 0Z',c)
    for(let k=0;k<24;k++)for(let b of [-1,1]){
      let j=seed+23*k+b*47, w=(12+k*4.4)*(.66+.46*R(j)), yy=-500+k*18;
      path('M0 '+yy+'q'+(b*w*.3)+' 32 '+(b*w)+' '+(w*.55+19)+'l'+(-b*w*.34)+' -4l'+(b*w*.1)+' 7L0 '+(yy+37)+'Z',c);
    }
  })
}
function sky(){
  box(-280,-250,1650,2450,linear(0,-100,0,1540,'#080e26','#1e3154','#576c94','#b0878c'));
  for(let i=0;i<590;i++)oval(1450*R(4*i)-200,970*R(4*i+1),.6+R(i+34)*1.6,.6+R(i+34)*1.6,'#d0e1ff'+(i%5===0?'dd':'66'));
  glow(735,459,520,'#9cd3ff5c');glow(735,459,240,'#d1e4ff4c');
  const disk=oval(735,459,129,129,linear(706,330,796,590,'#fff5d5','#d1d6df'));
  mask(disk,()=>{for(let j=0;j<90;j++)oval(600+R(3*j)*260,315+R(3*j+1)*290,7+R(j+34)*37,4+R(j+34)*30,'#7088a010')});
  const peaks=[[-230,982],[-54,589],[88,672],[203,484],[305,572],[377,548],[472,687],[594,811],[812,620],[928,738],[1066,544],[1292,762]];
  path('M'+peaks.map(p=>p.join(' ')).join(' L')+'V1500H-230Z',linear(0,585,0,1140,'#435376','#253553','#8391a4'), '#192440',5)
  for(let j=1;j<peaks.length-1;j++){
    const [x,y]=peaks[j];
    if(peaks[j-1][1]<y)continue;
    at(x,y,1,1,()=>{
      let wl=peaks[j-1][0]-x,hl=peaks[j-1][1]-y,wr=peaks[j+1][0]-x,hr=peaks[j+1][1]-y;
      path('M0 0L'+wl+' '+hl+'L-70 165L-35 126L-78 260L35 152Z','#263457');
      path('M'+wl*.63+' '+hl*.63+' L0 0L'+wr+' '+hr+' L58 81L44 59L60 116L17 68L29 126L-4 54L-49 119L-22 54Z',linear(0,0,0,132,'#d0d5e6','#6d84a5'),'#2a395a',2);
      for(let i=0;i<54;i++){let v=R(i+34)*180,u=(R(247*i)-.5)*v*.82;line('M'+u+' '+v+'l'+(-8-R(i)*41)+' '+(20+R(i)*80),i%3?'#95b4d135':'#121f3e45',1.5)}
    })
  }
  for(let k=0;k<3;k++){
    let h=x=>873+k*122+95*sin(x/252+k*3)+35*cos(x/112+2*k)+11*sin(x/19);
    let c=['#314365','#1a3050','#101f39'][k],d='M-240 1500';
    for(let x=-240;x<=1380;x+=8)d+=' L'+x+' '+h(x);
    path(d+'V1600Z',c)
    for(let i=0;i<116;i++){let x=i*14-230;pine(x,h(x)+5,(20+R(i+82*k)*65)*(1+.3*k),c,i+23*k)}
  }
}
function cottage(x,y,w,bright,j){
  at(x,y,w/300,w/300,()=>{
    const shape=path('M-132 3L-132 -147L55 -158L138 -121V8Z',linear(-75,-135,42,5,'#122039','#596079','#222e45'),black,5);
    mask(shape,()=>{for(let row=0;row<9;row++)for(let i=-5;i<6;i++){
      let u=i*38+row%2*19,v=-157+row*20;
      box(u,v,36,18,row%2?'#151e343d':'#07122c40');line('M'+u+' '+v+'h36','#adb8cf50',.9)}})
    path('M55 -161L139 -133V9L53 3Z','#131d33',black,4);
    path('M-163 -130L-92 -221L106 -217L168 -121L110 -155L60 -132Z',linear(1,-218,0,-124,'#526580','#151d32'),black,5);
    for(let i=0;i<12;i++)line('M'+(-93+i*17)+' -216l-56 83','#96a4ba50',1.6);
    line('M-162 -131L-92 -221L106 -217','#819aba',4);
    box(-23,-99,52,103,black);box(-107,-102,65,66,'#111829');
    box(-100,-95,52,50,bright?'#ffca69':'#34415c');
    box(-78,-96,6,51,'#1c1c2d');box(-102,-77,54,5,'#1c1c2d');
    if(bright){glow(-76,-70,165,'#ff7d1480');glow(-76,-70,92,'#ffae36be')}
    box(76,-92,41,49,'#050f22');box(84,-86,23,35,'#25324a');
    line('M-148 -2l201 6 88 5',black,8)
  })
}
function village(){
  box(-240,1250,1600,1000,linear(0,1200,0,1930,'#152842','#060917'));
  for(let row=0;row<4;row++){
    let s=155+row*59;
    for(let i=-1;i<10;i++){
      let x=i*s+row*63-118,y=1080+row*159+105*sin(x/232+row*.38)+62*R(3*i+row*4);
      if(row==2 && x>270&&x<980)continue;
      cottage(x,y,s*.99,false,i)
    }
  }
  pine(295,1275,418,'#0e1c32',476);pine(920,1255,510,'#101d36',23);
  cottage(655,1275,456,true,3);
  for(let k=0;k<9;k++){
    let x=k*185-155;pine(x,1880+278*sin(k*.73),440+R(k)*300,'#091429',k*33)
  }
}
function mist(t,D){
  for(let i=0;i<8;i++){
    let x=R(51+i)*1450-215+sin(.24*t+i)*93,y=410+i*96+R(71+i)*135;
    at(x,y,1,.075,()=>glow(0,0,400+R(i)*240,i%3?'#bccfe222':'#c7d0de35'))
  }
}
function air(t,n,flame=false){
  for(let i=0;i<n;i++){let speed=35+R(i*125+93)*107,x=R(i*7701)*1190-55+19*sin(.9*t+i*32);
    let y=1890-((R(369*i)*2070+t*speed)%2070),r=.6+2.9*R(2*i);
    g.save();g.globalAlpha=.17+.38*(.5+.5*cos(t*1.8+i));oval(x,y,r,r,flame?'#ffbe74':'#9baacf');g.restore()}
}
function sill(){
  box(-250,1167,1600,1080,linear(0,1167,0,1910,'#4e4550','#252634','#0d1427','#080d19'));
  line('M-210 1164L1360 1164','#73859c',8)
  for(let i=0;i<580;i++){
    let x=R(i*7+21)*1590-210,y=1171+R(i*7)*756;
    line('M'+x+' '+y+'q55 3 '+(23+R(i+37)*230)+' '+(R(22*i+3)*8-6),i%3?'#1010206b':'#ada0a12c',1+R(i)*3)
  }
  for(let i=0;i<5;i++)line('M-200 '+(1246+12*i*i+12*i)+'l1650 8',black,7)
}
function clay(){
  let p=path('M-380 -18C-340 26 -341 179 -114 217Q90 251 239 159C316 115 342 41 412 -111C343 -99 260 -114 205 -93Q-100 -147 -328 -64Z',linear(-330,0,312,42,'#241b2a','#963a24','#bd5431','#4e2425','#1b1626'),ink,11)
  mask(p,()=>{
    for(let i=0;i<560;i++){let x=-400+R(17*i)*800,y=R(12*i+1)*335-82;line('M'+x+' '+y+'l'+(9+R(i)*43)+' 4',i%2?'#f5985131':'#240b2145',.7+R(i)*2)}
    for(let [v,w,c] of [[51,13,'#491b1d'],[47,3,'#f38a46'],[133,9,'#200f21'],[126,3,'#e3834d'],[161,10,'#391322'],[177,3,'#ffab6a']]){
      line('M-394 '+(v-84)+' Q-41 '+(v+188)+' 410 '+(v-128),c,w)}
    for(let j=-5;j<=5;j++){
      let x=j*56-20,y=133-Math.pow(x/320,2)*94;
      at(x,y,1,1,()=>{path('M0 -26Q31 -4 0 27Q-31 -4 0 -26Z','#e18b48','#4d1724',4);oval(0,1,5,8,'#71212b')},-.0018*x)
    }
  });
  const mouth='M-381 -19C-390 -110 15 -146 215 -117Q303 -100 415 -122Q368 -31 234 13C101 60 -146 71 -309 33Q-378 15 -381 -19Z';
  path(mouth,linear(-315,-40,380,-110,'#602327','#e07a42','#ffb457','#7e3020'),ink,9);
  path('M-342 -22C-303 -94 42 -108 224 -82L343 -91Q291 -37 205 -13Q-72 66 -320 0Z',linear(-25,-81,22,55,'#271321','#71271b','#fe992d'), '#ffbc63',5);
  for(let i=0;i<38;i++)oval(249*R(2*i+1)-77,-52+R(7*i)*49,2+R(i)*33,1.4,'#ffcc754e');
  line('M29 -22Q55 -69 42 -134','#351420',28);line('M34 -22Q59 -66 43 -131','#9d6242',14);
  for(let i=0;i<9;i++)line('M39 '+(-45-9*i)+'l13 -7','#231327',3)
}
function lamp(t,m,D){
  const power=m['light.fire'],kick=m.gust,fl=power*(.964+.046*sin(t*14)+.035*sin(t*23+.6));
  g.drawImage(D.wood,-240,0);glow(549,1203,600,'#ff7621a0','screen',.32);
  oval(512,1230,389,64,'#130b19ca');oval(535,1218,261,38,'#090917ce');
  at(495,1014,1,1,()=>{
    g.drawImage(D.clay,-430,-174);
    g.save();g.globalAlpha=.72*(1-power);box(-1050,-165,2100,472,linear(0,-155,0,290,'#11193400','#081024','#10182c00'));g.restore();
    at(46,-120,1,1,()=>{
      if(fl>.015){
        at(0,0,1,1,()=>{
          glow(0,-64,711,'#ff69289d');glow(0,-120,310,'#ff9c24c4');glow(0,-177,163,'#ff8d21bb');
          oval(0,89,135,23,rad(0,88,125,'#fff36f','#ff5b0400'))
        },0,fl);
        let h=390*fl,b=24*sin(t*6.2)+12*sin(13*t)+kick*154+m.trail*32;
        at(0,0,.95+.06*cos(11*t),h/390,()=>{
          let d='M0 8 C-147 -59 '+(b*.45+20)+' -224 '+b+' -401 C'+(b+41)+' -255 171 -66 0 8Z';
          path(d,linear(0,-398,0,6,'#ffe392','#ff9d13','#ffc718','#f0571e'),'#ffcb58',4);
          path('M0 6 C-103 -32 16 -173 '+b*.53+' -298 C'+(b*.54+32)+' -144 105 -66 0 6Z',linear(0,-250,0,6,'#ffdc4a','#fff9b4','#fffdf2'));
          path('M-14 -3Q-10 -74 5 -94Q31 -11 16 -4Z','#fffef2')
        },kick*.15)
      }
      if(t>6.4){let z=ramp(t,6.40,6.95);for(let i=0;i<6;i++){
        let h=z*(390+37*i),v=80*sin(t*4+i*.17);
        line('M0 0C-52 -72 '+(194+v)+' '+(-h*.24)+' '+(91+v)+' '+(-h*.5)+' S'+(129+v)+' '+(-h*.72)+' 236 '+(-h),linear(0,0,152,-h,'#cddaf652','#91b2d921','#b9d6ff00'),4+i*2)
      }}
      oval(0,0,10,6,'#ff9b4a');glow(0,0,44,'#fa4724c0')
    });
    g.save();g.globalAlpha=fl*.68;glow(-58,33,405,'#ff8528c0','screen',.54);g.restore()
  });
}
// The witness. Independent eyelids, brows, tear line and reflections under a shaded wrap.
function iris(x,y,r,cat,t,glints){
  at(x,y,r/100,r/100,()=>{
    oval(0,0,100,100,cat?rad(0,29,116,'#fff27e','#ffc743','#b06a24','#472218'):rad(0,0,116,'#321016','#793414','#c77431','#301527'),ink,9)
    for(let j=0;j<120;j++){
      const a=j*TAU/120,u=45+R(j+5)*26,v=83+R(j)*16;
      line('M'+u*cos(a)+' '+u*sin(a)+' L'+v*cos(a+.03)+' '+v*sin(a+.03),j%2?'#fcc76572':'#56272072',1+3*R(j*8))
    }
    oval(0,-2,cat?43:61,cat?60:63,'#090918');
    oval(-28,-33,cat?17:20,cat?15:18,'#fff9e8');oval(-8,-53,7,6,'#fffde5');
    if(!cat&&glints>0)at(7,11,1,1,()=>{for(let i of [-1,1]){glow(i*19,0,42,'#ffa837');oval(i*19,0,11,12,'#fff080')}},0,glints)
    line('M-66 49Q-28 89 43 67','#ffdeaf94',5);
  })
}
function faceBase(){
  box(-770,-975,1540,2140,rad(-138,-160,837,'#d68b5a','#9c5b4a','#663e47','#252239','#0a1027'));
  for(let k of [-1,1])at(0,0,k,1,()=>{
    const eye=rad(209,-108,282,'#321429','#3a1827','#5123318a','#79292900');
    oval(210,-91,315,262,eye);
    glow(246,67,237,k===1?'#abbef448':'#f7a43764');
    path('M28 -171Q93 -83 90 -30Q68 27 60 131Q139 245 48 276Q-6 287 0 241L13 52Z',k===1?'#4013297f':'#f59e642e');
    line('M75 168C102 212 125 238 84 262Q47 245 20 280','#361624',9);
    oval(65,251,22,8,'#281322',null,0,-.19);
    path('M-14 376Q38 353 74 373L158 409Q68 428 13 415L0 418Z','#722436','#321029',5)
    path('M-2 415Q85 410 156 407Q119 478 -2 469Z','#a04443','#3e1b29',4);
    line('M7 430Q47 438 106 420','#eea48a80',9);
    for(let i=0;i<2100;i++){
      let x=56+R(i*4+10)*389,y=R(4*i+11)*970-534;
      line('M'+x+' '+y+'l'+(R(i*4)*11+1)+' -4',i%2?'#f9b36126':'#20112a2b',1+R(4*i+2))
    }
    path('M1 -900C-60 -453 425 -483 437 -159Q503 141 386 578L770 1050L770 -900Z','#111022',black,9)
    for(let i=0;i<112;i++){
      let a=R(4*i)*250;
      line('M'+a+' -866 Q'+(-96+a)+' -516 '+(329+a*.7)+' -361 Q'+(488+a*.43)+' -235 '+(443+a*.4)+' '+(65+R(i)*210),i%3?'#5a495c75':'#ce8c6380',1+R(i*8)*4)
    }
    const veil=path('M-84 -848Q405 -729 480 -458 Q568 -166 457 212Q366 553 234 978L766 1104V-985H-157Z',
      linear(355,-313,666,-230,'#ab4434','#63253b','#421c38','#211831'),'#21132c',8);
    mask(veil,()=>{for(let j=0;j<12;j++)line('M-83 -857Q438 -752 '+(486+13*j)+' -458Q'+(575+14*j)+' -166 '+(459+14*j)+' 212Q'+(366+j*13)+' 571 '+(235+13*j)+' 976',j===1||j===3?'#db9051':'#c652455c',j%2?7:4)})
  });
  path('M-33 368Q-15 370 0 377Q15 370 33 368L37 409H-37Z','#722436');
  box(-14,419,28,47,'#a04443');
  path('M-143 406Q-63 394 0 402Q63 394 143 406Q1 433 -143 406','#36152a');
  line('M-10 15Q-21 147 -34 204','#ffce967f',13);
  oval(-16,204,26,13,'#ffc38b96');
  oval(0,-290,33,37,'#932125','#2b1421',5);oval(-9,-305,13,8,'#fa7e49ad');
  at(0,-546,1,1,()=>{
    for(let i=0;i<15;i++)oval(0,-30-i*24,10,13,'#b6793b','#28121b',3);
    path('M0 -52C40 -20 120 33 0 103C-120 33 -40 -20 0 -52Z',linear(-49,0,49,0,'#65351e','#ffc86b','#a45221'),ink,6);
    oval(0,29,27,36,'#662339','#ffe3a6',5);oval(-5,11,9,7,'#ff9563')
  })
  box(-770,-990,1540,2150,linear(-420,-90,510,-220,'#26192c22','#260e1c00','#041632a3'));
  box(-770,-990,1540,2150,linear(0,-522,0,760,'#08122b8c','#24112c00','#1017348a'));
}
function woman(t,m,D){
  at(540,818+14*sin(2*t),1,1,()=>{
    g.drawImage(D.witness,-760,-1050)
    for(let k of [-1,1])at(0,0,k,1,()=>{
      at(211,-44,1,1,()=>{
        let open=(.61+.40*m.alarm)*(1-.989*(ramp(t,7.69,7.79)-ramp(t,7.79,7.94)));
        let top='M-130 10C-66 '+(-114*open)+' 39 '+(-111*open)+' 137 -20';
        let lower='Q11 '+(111*open)+' -130 10Z';
        path('M-149 -89Q-39 -174 121 -80Q-18 -132 -142 -53Z','#492031');
        line('M-128 -11Q-5 '+(-192*open)+' 144 -36','#39172b',7)
        const shape=path(top+lower,linear(0,-78,0,51,'#77434b','#ead1b9','#ffead4','#b97468'),'#180e22',10)
        mask(shape,()=>{
          iris(-18+k*(42-42*m.alarm),-6,73,false,t,m.glints);
          box(-180,-141,370,210,linear(0,-85,0,34,'#190e1eb5','#260e2300'))
        });
        line(top,'#160e1a',17)
        path('M86 -52Q144 -26 176 -49Q146 1 91 10L138 -21Z','#170f1b')
        for(let j=0;j<9;j++)line('M'+(69+j*8)+' '+(-43+j*3)+'q23 -4 30 -34','#180d1d',4)
        line('M-120 31Q-16 '+(98*open)+' 98 17','#ffbd84ba',5);
        line('M-101 69Q-12 107 107 32','#471e289e',4)
        at(0,-161-43*m.alarm,1,1,()=>{
          path('M-165 19Q-101 0 2 -29Q77 -52 166 37Q82 -9 23 14Q-82 55 -146 55Z','#27121e','#211224',4)
          for(let j=0;j<40;j++){let x=-158+j*6;line('M'+x+' '+(38-40*sin(j*.054))+'q12 -20 24 -27','#100d1be0',2)}
        },-.15*(1-m.alarm))
        if(m.glints>.1)glow(0,1,141,'#ff93222b')
      })
    });
  },.028-.049*m.alarm)
}
// Fur flows around the nose. Seeded rosettes are drawn once onto a plate.
// The lids remain paths so every blink reveals the iris through the actual aperture.
function catBase(){
  for(let k of [-1,1])at(0,0,k,1,()=>{
    path('M198 -281Q386 -568 513 -414Q591 -293 447 -62Z',linear(302,-443,434,-127,'#a2abbe','#523225','#2c2025'),black,14);
    path('M249 -264Q402 -503 484 -383Q527 -290 423 -120Z',rad(389,-264,206,'#130f20','#442734','#ad8a6a'),ink,8);
    for(let i=0;i<142;i++){
      let a=R(i)*PI,v=125+R(i+34)*41,x=388+104*cos(a),y=-241-155*sin(a);
      line('M'+x+' '+y+'l'+(-cos(a)*v*.5)+' '+(sin(a)*v*.57),i%2?'#f5d4a35c':'#372634bc',2+R(i*3)*4)
    }
  })
  const skull='M0 -425C250 -429 427 -328 468 -79Q523 29 515 170Q510 322 312 370Q274 543 0 541Q-274 543 -312 370Q-510 322 -515 170Q-523 29 -468 -79C-427 -328 -250 -429 0 -425Z';
  const p=path(skull,rad(-111,-111,679,'#c78848','#bb874f','#715041','#433442','#152139'),black,10)
  mask(p,()=>{
    for(let k of [-1,1])at(0,0,k,1,()=>{
      path('M440 -276L515 94Q411 375 293 385L103 200L94 42Q213 -30 422 -72Z',linear(260,10,423,269,'#8d6744','#ecce98','#cadae1'));
      path('M67 126Q147 -37 269 -39L373 -37Q275 -81 101 -71Z','#221723');
      path('M62 121Q145 28 186 86Q268 188 379 26Q297 292 101 196Z','#d2b889');
      path('M90 64Q131 145 182 192Q253 241 215 291Q193 232 127 219Q49 161 90 64Z','#362326');
      path('M86 -38C126 -151 265 -192 388 -99C279 -151 201 -68 86 -38Z','#e6b778');
      for(let i=0;i<143;i++){
        let x=R(i*4+119)*511,y=R(i*4+10)*854-456;
        if((x<150&&y>-109)||(x<348&&y>-129&&y<111)||(y>136&&x<269))continue;
        let r=(.52+R(i*4+56)*.68)*(x<132?15:24);
        at(x,y,r,r,()=>{
          path('M-1 -.12Q-.6 -1.5 .4 -1Q1.47 -.44 .91 .44Q.76 1.36 -.36 .91Q-1.32 .41 -1 -.12','#231925');
          if(r>19)oval(.05,.1,.44,.53,'#6d4639')
        },R(i*3+4)*1.9);
      }
      for(let i=0;i<14;i++){let x=10+R(84+i)*86,y=-124-69*R(i+35);oval(x,y,8,14,'#231422',null,0,-.3)}
    })
    for(let i=0;i<23052;i++){
      const x=(R(4*i)-.5)*1060,y=R(i*4+1)*990-445,a=Math.atan2(90+y*.28,x)+.54*sin(x/117+y/114)+.4*(R(i*4+2)-.5),r=R(i*4+3)*26+6;
      line('M'+x+' '+y+'l'+r*cos(a)+' '+r*sin(a),['#ffe9b546','#ffdd9c32','#110e1f45','#2c15233b'][i%4],.9+R(19*i)*2)
    }
    box(-550,-522,1100,1200,linear(-488,-105,556,16,'#22366788','#60401f05','#24182ac1'));
    glow(12,62,270,'#ffae412b')
  })
  line('M-491 -19Q-444 -402 -36 -423Q219 -443 389 -273','#adbcde9c',7);
  oval(0,392,185,118,linear(0,356,0,514,'#271b25','#a88869','#273349'),ink,10)
  for(let k of [-1,1])at(0,0,k,1,()=>{
    path('M0 262C200 151 350 231 289 367C247 449 91 440 0 387Z',rad(84,292,217,'#ffe2ac','#e8bf8d','#796254'), '#251a22',8);
    for(let i=0;i<1820;i++){
      let x=R(5*i)*267,y=201+R(5*i+1)*217;
      if(((x-138)/138)**2+((y-312)/104)**2>1)continue;
      line('M'+x+' '+y+'l'+(R(5*i+2)*13+5)+' '+(R(5*i+3)*18-4),i%3?'#6848374d':'#fff2c377',1.5)
    }
    for(let j=0;j<4;j++)for(let i=0;i<5;i++)oval(80+i*34+6*j,287+j*26-i*4,7,5,'#312027')
    line('M0 374Q147 486 281 378','#211421',10)
  })
  path('M-150 182Q-131 137 -29 160L0 167L37 160Q119 142 151 182Q134 232 78 243L20 296Q0 308 -20 296L-78 245Q-137 234 -150 182Z',linear(0,153,0,285,'#af6c60','#794740','#241924'),ink,9)
  for(let k of [-1,1])at(0,0,k,1,()=>{
    path('M138 182Q121 218 88 196Q53 198 82 238L16 283Q109 243 138 182Z','#130f19');
    line('M14 179Q69 155 123 177','#eead87a9',5)
    for(let i=0;i<240;i++)oval(72*R(i)+3,178+47*R(i+145),1.1,1.5,'#2416247e')
  })
  line('M0 292V385', '#231321',11)
}
function leopard(t,m,D){
  let z=m.stalk,v=m['light.tiger'],b=(ramp(t,14.27,14.405)-ramp(t,14.405,14.64));
  const a=.663+.276*z;
  at(539+sin(t*1.86)*11,925+95*(1-z)+6*cos(t*2.86),a,a,()=>{
    path('M-272 178Q-772 448 -643 1576H668Q786 336 254 179Z',rad(-121,316,931,'#8e6246','#4b332c','#142134','#0b1223'),ink,11);
    g.drawImage(D.fur,-643,-589);
    for(let k of [-1,1])at(0,0,k,1,()=>{
      for(let j=0;j<18;j++){let x=118+R(j+178)*127,y=282+j*5;
        line('M'+x+' '+y+'Q411 '+(y-119+13*j)+' '+(460+R(j*83)*153)+' '+(y+13*j-140+m.whisker*8),j%4?'#fff2cfba':'#a17f6e99',j%4?1.8:3.2)}
    })
    g.save();g.globalAlpha=1-v;box(-1600,-2000,3200,4000,rad(0,50,1280,'#0e1a30','#0b162d','#050b1b'));g.restore();
    for(let k of [-1,1])at(0,0,k,1,()=>{
      at(204,0,1,1,()=>{
        const open=(1-b)*(.60+.40*z);
        let upper='M-99 22Q-46 '+(8-128*open)+' 104 -40';
        let p=path(upper+' Q44 '+(8+108*open)+' -99 22Z','#ddb560','#080917',16)
        mask(p,()=>{iris(-12,-6,70,true,t,1);box(-151,-110,302,220,linear(0,-69,0,69,'#300f1fa8','#29102300','#ffc56434'))});
        line('M-115 45Q-103 19 -72 3 M92 -35Q133 -58 137 -74','#0d0b15',9);
        line(upper, '#100e17',14);
        g.save();g.globalAlpha=ramp(v,.21,.64);line('M-103 53Q22 107 102 -8','#fddba779',4);g.restore()
        if(b<.96){g.save();g.globalAlpha=(1-b)*m.lids*(1-v*.73);glow(-7,2,166,'#ff9819aa');g.restore()}
      },.07)
    })
    if(m.lids<1)at(0,0,1,1,()=>box(-1600,-2000,3200,4000,rad(0,0,1380,'#172847','#0b162d','#050b1b')),0,1-m.lids);
  },-.11+.105*z)
}
function words(t,copy){
  for(let item of copy)if(t>=item.at && t<item.until){
    let a=item.caption.trim().split('/').map(s=>s.trim());
    g.save();g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';
    let y=t>12.99?1512:(t>=7.5&&t<10.2?1555:1334);
    if(t>=5.4&&t<7.5)y=362;
    for(let j=0;j<a.length;j++){
      let bits=a[j].split(/(\*[^*]+\*|![^!]+!)/).filter(Boolean).map(s=>[s.replace(/[*!]/g,''),s[0]==='*'?'#ffd242':s[0]==='!'?'#ff6852':'#fff9f0']);
      let font=68;
      const measure=()=>{g.font='800 '+font+'px "DejaVu Sans", Arial, sans-serif';return bits.reduce((s,b)=>s+g.measureText(b[0]).width,0)}
      let w=measure();if(w>895){font*=895/w;w=measure()}
      let x=540-w/2,v=y+(j-(a.length-1)/2)*83;
      for(let [s,c] of bits){
        g.lineWidth=13;g.strokeStyle='#090914';g.strokeText(s,x,v+3);g.strokeText(s,x,v);
        g.fillStyle=c;g.fillText(s,x,v);x+=g.measureText(s).width;
      }
    }
    g.restore()
  }
}
function reeds(t){
  for(let k of [-1,1])at(540,1920,k,1,()=>{
    for(let i=0;i<72;i++){
      const x=95+R(i+4)*551,h=(430+R(i+34)*760)*pow(x/638,1.5),y=87+R(i+353)*176;
      let b=(63+R(i+214)*218)*(1+.13*sin(t*2.27+i*.34));
      path('M'+x+' '+y+' Q'+(x+37)+' '+(-.5*h)+' '+(x-b)+' '+(-h)+'Q'+(x+68)+' '+(-.56*h)+' '+(x+27)+' '+y,linear(0,-h,0,y,'#18314a','#030919'),'#080e1f',3)
    }
  })
}
const copy=[
  {
    "at": 0.12,
    "until": 2.08,
    "caption": "Raat ke *do* baje."
  },
  {
    "at": 2.22,
    "until": 5.36,
    "caption": "Poore gaon mein /sirf *ek* diya jal raha tha."
  },
  {
    "at": 5.55,
    "until": 7.38,
    "caption": "Hawa chali. /Woh !bujh! gaya."
  },
  {
    "at": 7.74,
    "until": 10.1,
    "caption": "Phir andhere mein /*do aur* jale."
  },
  {
    "at": 10.45,
    "until": 12.83,
    "caption": "Par woh diye !nahin! the."
  },
  {
    "at": 13.04,
    "until": 14.93,
    "caption": "Woh *aankhein* thi."
  }
];
film({
  title:'Two Lights',seconds:15,fps:30,size:[1080,1920],stage:'2d',
  look:{light:'dusk',top:'#09142a',backdrop:'#141d35',radius:.46,edge:.84,accent:'#ffca50'},
  lens:{blur:0,grain:.011,saturation:1.07,bloom:.24,exposure:1.04,vignette:.19},
  moves:{
    gust:[{t:0,v:0},{t:5.48,v:0},{t:6.34,v:1,pull:.12,ease:'io',sound:'air',db:1,len:1.85},{t:7.42,v:0,ease:'out',quiet:'wick is dark'}],
    alarm:[{t:7.76,v:0},{t:8.61,v:1,ease:'out',quiet:'eye dart'}],
    glints:[{t:8.77,v:0},{t:9.5,v:1,ease:'soft',sound:'spark',db:-9}],
    lids:[{t:10.2,v:0},{t:10.79,v:1,ease:'out',quiet:'eyes in shadow'}],
    stalk:[{t:10.43,v:0},{t:13.82,v:1,pull:.11,wind:.21,ease:'io',sound:'rumble',db:-2,len:1.5}],
  },
  follows:{trail:{of:'gust',swing:2.6,damp:.24,gain:.6},whisker:{of:'stalk',swing:1.7,damp:.21,gain:2.2}},
  light:{
    fire:[{t:0,v:.87},{t:2.2,v:1},{t:5.4,v:.94},{t:6.12,v:.84},{t:6.45,v:0,ease:'in'}],
    tiger:[{t:10.2,v:.055},{t:11.38,v:.13},{t:12.65,v:.59},{t:13.57,v:.98},{t:15,v:.83}]
  },
  camera:[
    {t:0,pos:[540,957],zoom:1},{t:2.18,pos:[534,886],zoom:1.14,ease:'soft'},
    {t:2.2,pos:[540,960],zoom:1,ease:'hold'},{t:5.38,pos:[541,1081],zoom:1.34,ease:'io'},
    {t:5.4,pos:[540,910],zoom:1.24,ease:'hold'},{t:7.47,pos:[568,837],zoom:1.46,ease:'soft'},
    {t:7.5,pos:[540,939],zoom:1,ease:'hold'},{t:10.18,pos:[551,909],zoom:1.23,ease:'soft'},
    {t:10.2,pos:[540,960],zoom:1,ease:'hold'},{t:13.8,pos:[535,929],zoom:1.04,ease:'soft'},{t:15,pos:[540,939],zoom:1.09,ease:'soft'}
  ],
  focus:[{t:0,on:'fire'},{t:2.2,on:'home',over:.04},{t:5.4,on:'fire',over:.04},{t:6.46,on:'coal',over:.06},{t:7.5,on:'eyes',over:.03},{t:10.2,on:'cat',over:.03}],
  sound:{cues:[
    {t:.47,s:'crackle',len:1.53,db:-10,for:'burning cotton'},
    {t:2.2,s:'air',pitch:.74,len:2.94,db:-3,for:'wind outside'},
    {t:4.14,s:'flutter',db:-9,for:'pine needles'},
    {t:5.4,s:'crackle',db:-13,for:'last flame'},
    {t:6.43,s:'thud',pitch:.7,db:-3,for:'lamp out'},
    {t:7.55,s:'air',pitch:.89,db:-5,for:'witness breath'},
    {t:10.2,s:'whoosh',pitch:.68,db:-7,for:'dark cut'},
    {t:12.84,s:'flutter',pitch:.59,db:-5,for:'reed parting'},
    {t:13.41,s:'thud',pitch:.61,db:0,for:'head resolves'},
    {t:14.43,s:'air',pitch:.69,db:-6,for:'exhale'}
  ]},
  setup(D){
    D.sky=plate(1600,2160,sky,260,140);
    D.town=plate(1570,2130,village,232);
    D.wood=plate(1620,2160,sill,240);
    D.clay=plate(860,448,clay,430,174);
    D.witness=plate(1520,2130,faceBase,760,1050);
    D.fur=plate(1286,1194,catBase,643,589);
    D.texture=plate(W,H,paper);
    D.fore=plate(1520,2040,()=>{pine(48,1866,1521,'#060d20',56);pine(1084,1920,1198,'#071327',37)},220)
    D.mark('fire',[540,785,380,410]);D.mark('coal',[542,913,355,274]);D.mark('home',[540,1133,467,394]);
    D.mark('eyes',[540,762,614,346]);D.mark('cat',[540,968,625,494]);
  },
  draw(t,m,D){
    g=D.g;setup();const layer=(z,fn)=>D.layer(z,fn);
    if(t<7.5){
      const wide=t>=2.2&&t<5.4;
      layer(.17,()=>{g.drawImage(D.sky,-260,-140);mist(t,D)});
      layer(.65,()=>{g.drawImage(D.town,-232,0);glow(540,1165,153+12*cos(t*11),'#ff99286b')});
      if(wide){
        layer(1.2,()=>g.drawImage(D.fore,-220,0));
        layer(.85,()=>{for(let j=0;j<3;j++)glow(240+j*333+42*cos(.8*t+j),1004+241*j,567,'#96b6dc23','screen',.118)});
      }else{
        layer(.88,()=>{
          box(-200,-300,1580,2200,linear(0,200,0,1144,'#0b1436a8','#0a143e88','#080d23e5'));
          for(let x of [-38,1006]){box(x,-150,117,1470,linear(x,0,x+113,0,'#120e1e','#2b1c24','#6b3e2c','#0e1022'));line('M'+(x+56)+' -65v1297','#845036',4)}
        });
        layer(1,()=>lamp(t,m,D))
      }
      air(t,52,true);
    } else if(t<10.2){
      layer(1,()=>woman(t,m,D));air(t,23,true);
    }else{
      box(0,0,W,H,rad(540,763,972,'#213257','#0a162b','#040818'));
      layer(.55,()=>g.drawImage(D.fore,-220,-336));
      layer(1,()=>leopard(t,m,D));layer(1.31,()=>reeds(t));air(t,58,true);
    }
    g.save();g.globalCompositeOperation='overlay';g.drawImage(D.texture,0,0);g.restore();
    box(0,0,W,H,rad(540,911,1121,'#070d1f00','#070b1d00','#03071c43','#020517ac'));
    words(t,copy);
  }
});
})();
