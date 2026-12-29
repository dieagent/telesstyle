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
  mask(new Path2D('M'+peaks.map(p=>p.join(' ')).join(' L')+' V1500H-230Z'),()=>{
    dots(-160,475,1259,935,5.5,.9,'#15132c78');
    for(let i=0;i<4000;i++){
      let u=1310*R(31*i)-142, v=417+R(i*77+3)*514;
      nib(u,v,u-9,v+17,u-12-R(i)*24,v+39+R(3*i)*43,i%3?'#050c202d':'#bacdd327',.8+R(i*3)*1.1)
    }
  })
  for(let j=1;j<peaks.length-1;j++){
    const [x,y]=peaks[j];
    if(peaks[j-1][1]<y)continue;
    at(x,y,1,1,()=>{
      let wl=peaks[j-1][0]-x,hl=peaks[j-1][1]-y,wr=peaks[j+1][0]-x,hr=peaks[j+1][1]-y;
      path('M0 0L'+wl+' '+hl+'L-70 165L-35 126L-78 260L35 152Z','#263457');
      path('M'+wl*.63+' '+hl*.63+' L0 0L'+wr+' '+hr+' L58 81L44 59L60 116L17 68L29 126L-4 54L-49 119L-22 54Z',linear(0,0,0,132,'#d0d5e6','#6d84a5'),'#2a395a',2);
      for(let h=0;h<50;h++){
        let u=R(h*34+j)*91-63,v=abs(u)*1.2+R(17*h)*21;
        nib(u,v,u-13,v+22,u-46,v+R(h*39)*56,h%3?'#0e162850':'#abc3de97',.4+R(83*h)*1.49)
      }
      for(let i=0;i<124;i++){let v=R(i+34)*180,u=(R(247*i)-.5)*v*.82;line('M'+u+' '+v+'l'+(-8-R(i)*41)+' '+(20+R(i)*80),i%3?'#95b4d135':'#121f3e45',1.5)}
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
    mask(shape,()=>{dots(-143,-165,143,31,4,.7,"#17132570");for(let row=0;row<9;row++)for(let i=-5;i<6;i++){
      let u=i*38+row%2*19,v=-157+row*20;
      box(u,v,36,18,row%2?'#151e343d':'#07122c40');line('M'+u+' '+v+'h36','#adb8cf50',.9)}})
    path('M55 -161L139 -133V9L53 3Z','#131d33',black,4);
    const roof=path('M-163 -130L-92 -221L106 -217L168 -121L110 -155L60 -132Z',linear(1,-218,0,-124,'#526580','#151d32'),black,5);
    mask(roof,()=>{
      for(let i=0;i<130;i++){
        let x=-155+R(j*5+i*2)*340,y=-228+R(18*i+3)*120;
        nib(x,y,x+6,y+.1,x+22*R(i),y+1,i%2?'#0c0e1b68':'#c2c8ce50',.4+R(5*i))
      }
      for(let i=0;i<7;i++)line('M-156 '+(-219+i*15)+'l316 8','#080d1b8c',1.25);
    })
    for(let i=0;i<12;i++)line('M'+(-93+i*17)+' -216l-56 83','#96a4ba50',1.6);
    line('M-162 -131L-92 -221L106 -217','#819aba',4);
    box(-23,-99,52,103,black);box(-107,-102,65,66,'#111829');
    box(-100,-95,52,50,bright?'#ffca69':'#34415c');
    box(-78,-96,6,51,'#1c1c2d');box(-102,-77,54,5,'#1c1c2d');
    if(bright){
      line("M-112 -36l75 -1 M-111 -108l72 1 M-111 -107v71 M-39 -109v73","#120d1c",5);
      for(let p=0;p<9;p++)nib(-22+p*9,-87,-20+p*9,-63,-20.2+p*9,-4,"#5a525961",1.4);
      box(-19,-57,74,3,"#0e0b1c");box(-19,-12,74,4,"#0d1121");
      oval(-11,-40,2.6,3.5,"#af825d");
      glow(-76,-70,165,'#ff7d1480');glow(-76,-70,92,'#ffae36be')}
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
    dots(-390,-80,410,238,5,.89,"#1e0c1f6b"); for(let i=0;i<1470;i++){let x=-400+R(17*i)*800,y=R(12*i+1)*335-82;line('M'+x+' '+y+'l'+(9+R(i)*43)+' 4',i%2?'#f5985131':'#240b2145',.7+R(i)*2)}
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
// Ink portrait. Soft washes under fine contour marks, with light fixed to a gap in the shutter.
function wash(x,y,rx,ry,c,a=0){
  g.save();g.translate(x,y);g.rotate(a);g.scale(rx,ry);
  box(-1,-1,2,2,rad(0,0,1,c,c.slice(0,7)+'00'));g.restore()
}

function opacity(a,fn){g.save();g.globalAlpha*=cut(a);fn();g.restore()}
function nib(x,y,u,v,a,b,c,w){
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
}
// Dot pattern printed into the material. All stipple is fixed in object space.
function dots(x0,y0,x1,y1,step,r,c,n=0){
  g.fillStyle=c;
  for(let j=0,y=y0;y<y1;y+=step,j++){
    g.beginPath();
    for(let i=0,x=x0+step*(j%2)/2;x<x1;x+=step,i++){
      let v=R(754*j+i+376+n),s=r*(.55+.8*v),px=x+.68*R(i*j+n),py=y+.48*R(i+j);
      g.moveTo(px+s,py);g.arc(px,py,s,0,TAU);
    }
    g.fill()
  }
}
function cloth(){
  box(-760,-1060,1520,2190,linear(-430,-600,432,181,'#291a23','#38202a','#0d0d1b','#11162b'));
  path('M-512 720 Q-405 458 -179 398L180 392 Q426 501 556 801 L724 1274 H-693Z',linear(-321,488,242,673,'#874c30','#4d2627','#1a1623','#151428'),ink,6);
  const neck=path('M-176 233Q-154 519 -254 562 Q-120 656 21 741 Q189 618 222 563 Q136 481 168 235Z',linear(-174,407,177,467,'#764234','#cc8555','#a96a4d','#472930','#161528'),'#140e17',6);
  mask(neck,()=>{
    wash(-44,433,310,145,'#1b0917fc',-.1);
    path('M-199 216 H236 L126 623 Q75 516 -34 479 Q-117 446 -173 414Z',linear(0,399,59,577,'#130913ca','#140f1f9c','#200e1d00'));
    wash(-112,557,39,119,'#ffb7767b',-.38);
    wash(-29,603,68,29,'#5e2a2c97');wash(-22,581,92,36,'#faac6765');
    dots(-263,292,257,751,6.5,1.2,'#280e214a')
  });
  for(let k of [-1,1])at(0,0,k,1,()=>{
    nib(-5,720,139,653,247,541,'#100c15',23);
    nib(-5,723,139,656,247,544,'#b88858',6);
    for(let j=0;j<5;j++)nib(36+j*51,742,123+j*65,641,266+j*63,601,'#100b1b7f',3)
  });
  // Swept folds of an indigo dupatta.
  for(let side of [-1,1])at(0,0,side,1,()=>{
    const veil=path('M-41 -736 Q226 -759 388 -498 C547 -270 397 28 372 244 Q350 478 100 874L414 1240H774V-1042H-31Z',linear(184,-521,568,-468,side<0?'#aa9384':'#6c7a94','#4a4c66','#232237','#4c4251','#0e1426'),black,7);
    mask(veil,()=>{
      for(let j=0;j<12;j++){
        let a=23*j+17*sin(4*j),sh=side>0?155:65;
        let d='M-10 '+(-751-25*j)+'C'+(510+1.3*a)+' '+(-672+sh)+' '+(480+a)+' -209 '+(385+a)+' 182 Q'+(344+a*1.5)+' 459 '+(78+a*2.1)+' 914';
        line(d,'#0e0f2277',25+R(4*j)*23);line(d,'#b7b6c132',3+R(7*j)*6)
      }
    });
    let dd='M-1 -723Q240 -754 389 -489 C542 -277 408 22 372 244 Q350 478 100 874';
    line(dd,side<0?'#301b20':'#141223',26);line(dd,'#b47949',12);line(dd,side<0?'#ffe3a1':'#7e7e9b',3);
    let inner=path('M380 -51 Q480 271 336 499 L204 829 Q344 707 494 602 L730 420V1256H-3Q57 730 262 464 Q363 306 380 -51Z',linear(81,594,511,776,'#12152c','#434464','#171a32','#343552','#0e1022'),'#0e1121',6);
    mask(inner,()=>{
      for(let j=0;j<7;j++){
        let a=j*38;
        let d='M'+(403+a)+' 193 Q'+(327+a)+' 497 '+(206+a*.74)+' 799 Q'+(125+a*1.54)+' 1000 '+(72+a*1.37)+' 1160';
        line(d,'#0a0f225a',32);line(d,'#cbc3b931',4)
      }
    })
  });
}
function faceBase(){
  cloth();
  path('M-311 298C-354 122 -481 -483 -201 -575Q46 -698 261 -533Q427 -405 364 133L282 445Q328 245 240 40L-199 67Z','#13101c',black,8);
  for(let k of [-1,1])at(0,0,k,1,()=>{
    const ear=path('M290 -6Q323 -64 350 6 Q369 41 336 122Q313 178 291 182Q258 179 253 138Z',linear(276,124,351,127,'#281121','#944c3a','#c07653','#71322b'),'#180f1b',4);
    line('M306 46Q330 -19 338 21Q347 41 324 88L293 135Q319 111 306 77','#461e23',6);
    wash(300,124,28,53,'#4f1e25cc');
    oval(300,163,18,20,rad(294,155,26,'#fffcc4','#d99335','#5d321f','#180e0f'),'#170f1c',4);
    oval(300,205,22,37,null,'#27151a',12);oval(300,205,22,37,null,'#ad7638',5);
    line('M284 223Q300 258 320 213','#ffe3a0',2.5);
    oval(300,247,9,12,'#dcad63','#42231f',3)
  });
  const head='M-6 -503C191 -503 298 -357 310 -142 C313 -73 292 -30 303 23 C311 80 289 124 267 177 C252 225 253 275 208 319 Q175 353 113 399 Q55 448 1 446 Q-72 446 -124 389 C-230 304 -244 272 -261 184 Q-306 80 -308 39 C-307 -33 -293 -35 -310 -121 C-338 -345 -184 -499 -6 -503Z';
  const skin=path(head,linear(-304,43,305,-21,'#6a3933','#df925c','#e6b07a','#b97351','#713c3b','#542f36','#1c1b2d'),'#170f1b',7);
  mask(skin,()=>{
    wash(-74,-214,318,340,'#ffcf8d');
    wash(2,-419,373,150,'#3d131cce');
    wash(-19,303,280,200,'#c88252');
    wash(-9,384,140,68,'#ffcb88c5');
    wash(73,428,173,32,'#33121f98');
    wash(122,159,154,337,'#471e2997',.38);
    for(let k of [-1,1])at(0,0,k,1,()=>{
      let l=k<0;
      wash(259,-22,62,228,'#44192166',.19);
      wash(210,102,112,86,l?'#ffc384c9':'#8f4344b4',-.14);
      wash(203,212,59,155,'#5624288c',.66);
      wash(164,141,125,69,'#b7332547',-.21);
      wash(112,180,88,57,l?'#ffc993b6':'#af685696',-.56);
      wash(129,300,65,87,'#632a2c63',-.19);
      wash(139,1,172,110,'#441622e8',-.09);
      wash(145,-62,150,69,'#712930cd');
      wash(161,-95,99,36,l?'#ffd493c4':'#ff996066',-.07);
      wash(158,30,109,22,'#40111faa');
      wash(124,51,91,20,l?'#ffcca1ad':'#ca765a7e',.1);
      wash(104,69,105,29,'#7b333360',.17);
      wash(127,76,128,40,l?'#ffdc94b7':'#d5866d66',.14);
      wash(49,-54,37,104,'#53192a8f',-.33);
      wash(56,56,42,125,k<0?'#79312168':'#3b1623d0',-.28);
      wash(80,157,46,45,'#361019a5');
      wash(90,186,70,17,'#67232168',.93);
      nib(80,161,107,175,119,213,'#69212462',2);
      nib(203,264,178,319,141,337,'#26101d75',2.4);
      nib(101,182,126,216,129,239,'#4e171d46',1.6);
      for(let j=0;j<51;j++){
        let x=149+90*R(33*j+9),y=172+R(70*j+11)*135-(x-150)*.63;
        nib(x,y,x-8,y+16,x-20,y+30,'#3016213d',.7+R(j))
      }
    });
    // Bridge, tip, alae, cast shadow and philtrum.
    wash(-12,24,48,141,'#ffdf9dcd',.05);
    wash(-19,87,25,99,'#ffdb9dec',.06);
    wash(46,62,50,153,'#461b28b9',-.15);
    path('M21 -38Q15 67 41 119Q83 123 80 158L126 180Q61 209 -14 185Z',linear(31,17,22,190,'#35152800','#38122234','#24121f94'));
    wash(-1,174,104,33,'#441222fa');wash(1,151,70,60,'#9d4d3b');
    wash(-59,143,34,34,'#ea9565');wash(56,140,38,39,'#8d3f36');
    wash(-16,132,54,46,'#ffbb79');wash(-26,132,37,19,'#ffe1a5dd',-.08);
    wash(3,191,26,52,'#501e25b9');wash(-21,208,16,40,'#ffd78682',.12);
    wash(-1,267,155,68,'#9c473d7c');wash(11,313,98,30,'#471925ca');
    wash(-31,352,118,49,'#ffbe81cc');
    // Vary the scale and direction of the stipple.
    dots(-339,-490,329,469,8.25,1.35,'#51212743',26);
    for(let i=0;i<4300;i++){
      let x=620*R(19*i)-310,y=R(27*i+34)*882-413;
      oval(x,y,.6+R(i+42)*1.8,.5+R(3*i)*1.5,i%3?'#4d1d233b':'#ffdfb953')
    }
    for(let j=0;j<190;j++){
      let x=R(13*j)*205-168,y=R(5*j+2)*142-212;
      nib(x,y,x+8,y-1,x+23,y+1,j%2?'#42162610':'#fff2a514',.5+R(3*j)*1.5)
    }
    line('M-44 -51Q-30 -44 -26 -21 M34 -43Q32 -23 38 -12','#4c1a218c',2);
    line('M30 -17C31 56 33 73 50 104Q92 141 65 164 M-64 165Q-87 143 -57 116','#24101eae',3.2);
    line('M-56 116Q-48 106 -44 83','#6a232689',1.7);
    nib(-25,-23,-11,22,-30,105,'#ffdd9f6e',4);
    path('M-62 159Q-44 143 -21 164Q-38 160 -47 164Z M23 163Q46 145 61 160Q45 165 34 161Z','#260f18');
    line('M-50 164 Q-26 160 -17 177 Q-6 186 9 177 L24 164','#431423',2.6);
    line('M-32 134Q-26 130 -16 134','#ffe8b8c3',4);
    for(let i=0;i<16;i++)nib(21+3*i,164,26+3*i,175,36+3*i,182,'#42141e50',1.3);
    oval(2,-152,13,14,rad(-1,-158,20,'#b3261c','#951819','#4a0e1b'),'#581718',2);
    // Keep the brow crease fine and broken.
    line('M-68 -206Q-17 -214 2 -209 Q25 -206 47 -211 M-16 -192Q5 -187 22 -192','#87372867',1.6);
    oval(-77,145,9,9,rad(-79,140,13,'#fffde2','#fff1a2','#9b431e','#40121e'),'#471526',2)
  });
  // Draw individual locks. The two sides have separate hairlines.
  for(let k of [-1,1])at(0,0,k,1,()=>{
    let hairline=k<0?-365:-382;
    let hp=path('M-2 '+hairline+'C72 -386 215 -358 273 -207 Q301 -127 288 -53L302 43 Q312 -45 341 -49 Q406 -316 263 -477 Q164 -602 0 -588Z',linear(8,-551,44,-269,'#111325','#2f2225','#110e17','#0b0b14'),'#120c16',5);
    mask(hp,()=>{
      for(let j=0;j<312;j++){
        let z=R(j*39+k)*244,y=hairline-z;
        let d='M'+R(j)*8+' '+y+' C'+(193+R(j)*80)+' '+(y-5+R(j*53)*33)+' '+(312+z*.35)+' '+(-212-z)+' '+(291+z*.3)+' 26';
        line(d,['#6d454193','#090a13cc','#100d16b9',k<0?'#cd896476':'#6484ab80'][j%4],.6+1.8*R(j*8+7))
      }
    });
    for(let j=0;j<19;j++){
      let z=R(j*64)*125;
      line('M'+z+' '+(hairline-18+.19*z)+' Q'+(241+R(11*j)*40)+' '+(-337+R(j)*66)+' '+(287+R(j)*20)+' '+(-113+R(23*j)*55),'#170b14ad',.75+R(9*j))
    }
    for(let j=0;j<12;j++){
      let h=R(8*j)*66;
      line('M'+(246+R(j*8)*31)+' '+(-292+h)+'C'+(333-h)+' -144 '+(238+h)+' -46 '+(278+R(j)*35)+' '+(61+R(31*j)*88),'#140d1bbe',1+R(j*13)*1.7)
    }
  });
  line('M0 -378 Q-4 -512 3 -545','#c68a6f8a',3);
  // Hood sits in front of the crown.
  path('M-406 -225 Q-477 -709 4 -713Q430 -681 430 -162C385 -417 259 -555 14 -561 C-263 -565 -355 -388 -406 -225Z',linear(0,-710,43,-560,'#3d4766','#8891aa','#394464','#222137'),'#100f1b',7);
  line('M-410 -285 Q-301 -585 17 -578Q330 -561 414 -261','#bd855f',6);
  line('M-410 -293 Q-299 -592 18 -584Q330 -566 417 -271','#392937',3);
}
function humanEye(side,t,m){
  let alarm=m.alarm,gl=m.glints;
  at(side*138+(side===1?3:0),side===1?-5:1,side*(side===1?.96:1.01),1,()=>{
    const b=ramp(t,7.762,7.852)-ramp(t,7.852,7.99);
    let open=(.57+.43*alarm+(side===1?-.022:.012))*(1-b);
    
    const low='Q18 '+(27+19*open)+' -70 7';
    
    const lid='M-70 7 Q6 '+(32-100*open)+' 76 -9';
    wash(1,-24,98,61,'#381321b8',-.12);
    wash(-2,-31,87,32,side<0?'#ffce85ac':'#c075649e',-.14);
    line('M-66 -17C-21 '+(-16-58*open)+' 33 '+(-21-52*open)+' 74 -24','#30121db7',3);
    line('M-53 -23C-12 '+(-23-59*open)+' 32 '+(-25-55*open)+' 57 -35','#ffc88299',2.5);
    let contour='M-70 7Q6 '+(32-100*open)+' 76 -9'+low+'Z';
    let cutout=path(contour,linear(-4,-34,2,36,'#3d2027','#8b6156','#efc9ab','#e0b698','#623531'),'#24101b',2.8);
    mask(cutout,()=>{
      let gaze=(side*(21-23*ramp(t,7.98,8.22)-6*ramp(t,8.9,9.07)));
      at(gaze,5-5*ramp(t,8,8.22),1,1,()=>{
        oval(0,1,32,34,rad(0,12,35,'#a0602d','#693515','#401919','#180f16'),'#150c15',3);
        for(let i=0;i<70;i++){
          const a=i*TAU/70,l=22+R(13*i)*3;
          nib(l*cos(a),l*sin(a),26*cos(a+.02),26*sin(a+.02),30*cos(a),31*sin(a),i%3?'#0e091465':'#d19b5c7a',1.2)
        }
        let p=17+4*alarm;
        oval(0,0,p,p,'#080812');
        oval(-side*10,-5,4.2,5.2,'#fff8ef');
        oval(-side*16,-11,1.65,2.6,'#fff9db');
        line('M-20 16Q-5 27 12 19','#e8c18b66',2);
        opacity(gl,()=>{
          for(let k of [-1,1]) {glow(2+k*7,8,10,'#ffae41db');oval(2+k*7,8,2.7,3.1,'#ffdc77')}
        })
      });
      box(-92,-100,195,132,linear(0,-25,0,25,'#160b17df','#200b1e14','#6b201207'));
      wash(-68,4,27,24,'#841d23af')
    });
    line(lid,'#120b14',6);
    path('M51 '+(-7-11*open)+'L102 -22Q83 -11 70 -2Z','#1b0c16');
    for(let i=0;i<14;i++){
      const u=.41+.57*i/14,x=-70+146*u,v=(1-u)**2*7+2*u*(1-u)*(32-100*open)-9*u*u;
      nib(x,v,x+9,v-2,x+7+12*u,v-8-6*R(i*6),'#190b17de',.9+R(4*i))
    }
    line('M-70 7'+low,'#49141fe1',2.75);
    line('M-54 20 Q13 '+(30+15*open)+' 67 0','#ffe1a5b3',2.4);
    line('M-46 35 Q11 61 72 7 M-85 24 Q-76 30 -75 43 M76 0L106 -6 M79 8L96 13','#3a172365',1.9)
    for(let i=0;i<14;i++){
      let x=R(7*i)*72-6,y=40-x*.39+5*R(14*i);
      nib(x,y,x+2,y+4,x+6,y+8,'#5021256c',1)
    }
    at(1,-74-(side===1?14:22)*alarm,1,1,()=>{
      const d='M-92 13Q-93 0 -81 -3 C-49 -9 4 -30 49 -20Q83 -15 121 14 C59 -16 31 -11 -34 9 Q-75 22 -92 13Z';
      path(d,linear(-66,0,114,-11,'#321a1f','#171016','#2d1519'));
      for(let j=0;j<135;j++){
        let u=R(j*12+5),x=-92+179*u,y=11-22*sin(u*PI*.96)+R(3*j)*11-4;
        nib(x,y,x+8,y-19+u*12,x+21+13*u,y-17+23*u*u,j%5?'#110c15c9':'#b7725078',.65+R(11*j)*1.51)
      }
    },.11*alarm)
  },side===1?-.027:.018)
}
function woman(t,m,D){
  const tilt=.031-.062*m.alarm,breath=6*sin(3*t);
  at(530+14*m.alarm,779-12*m.alarm+breath,1,1,()=>{
    g.drawImage(D.witness,-760,-1050);
    for(let k of [-1,1])humanEye(k,t,m);
    at(-3,259,1,1,()=>{
      const v=m.alarm*7;
      wash(2,15,120,31,'#40101e90');
      path('M-108 4Q-86 0 -40 -20 Q-24 -28 -1 -14Q25 -27 46 -17Q82 0 106 2Q33 13 0 15Q-45 15 -108 4Z',linear(-68,3,70,3,'#9b5147','#79333b','#461d2a'),'#431621',2);
      path('M-103 5Q-18 -1 5 2Q43 -4 104 3Q57 '+(18+v)+' -3 '+(17+v)+'Q-59 17 -103 5','#260f19');
      if(v>1)opacity(v/10,()=>path('M-54 4 Q-24 2 0 6 Q19 4 45 4L31 10H-38Z','#dab289'));
      at(0,v,1,1,()=>{
        path('M-100 5Q-51 14 0 9 Q50 10 98 3Q52 38 8 36Q-59 40 -100 5Z',linear(7,4,-3,37,'#713239','#b96656','#9d5148','#592332'),'#391522',2.2);
        for(let i=0;i<39;i++){
          let x=-69+i*3.6,y=32-.0034*x*x;
          nib(x,12,x*1.05,17,x*1.05,y,i%2?'#3f14235d':'#ffc18b62',1.15)
        }
        line('M-54 17Q-44 21 -30 20 M-25 20L-12 21','#f8b784a8',2.3)
      });
      nib(-113,11,-108,-3,-92,-1,'#4f2226',2.1);
    },-.02);
    // Sharp edge of a shaft of light, diffused at the nose. Cool light on the far cheek.
    let x=-33+42*m.alarm;
    const sh=linear(x-110,-345,x+19,-358,'#130e2100','#1a172815','#10152c9c','#0a1634bb');
    box(-770,-1050,1570,2240,sh);
    wash(297,19,22,173,'#749ae87a',.065);
    wash(-273,-57,62,229,'#ffd28a38',-.045);
    opacity(.62*m.glints,()=>{glow(-153,52,139,'#ef7b241d'); glow(122,46,100,'#ed79241a')});
    box(-780,-1100,1630,2310,rad(-49,-19,978,'#070e1d00','#070c1718','#030818c0'));
    for(let i=0;i<3;i++){
      let x=-203+i*11,y=-76+28*i;
      opacity(ramp(t,8+i*.2,9+i*.3),()=>{
        let yy=y+(11+i*3)*ramp(t,8.45,10.28);
        wash(x+3,yy+4,6,9,'#532223a6');
        oval(x,yy,2+i*.6,3+i,'#ffdb9d8b');
        oval(x-1,yy-1,1.2,1.9,'#ffe8b1c4')
      })
    }
  },tilt)
}
// The animal. Both the spots and hair direction vary over the individual planes of the skull.
const feline='M-7 -503C-136 -505 -267 -409 -311 -304Q-367 -222 -375 -103C-384 -32 -429 35 -418 151Q-398 274 -283 343 Q-235 362 -192 387Q-130 455 -81 467Q-3 497 79 475 Q145 458 190 400 C257 348 375 314 411 190 C441 80 389 12 379 -102 Q370 -251 304 -315C227 -419 130 -505 -7 -503Z';
function blot(x,y,w,h,v,seed,col){
  let p=new Path2D();
  for(let l=0;l<18;l++){
    let a=l*TAU/18,r=.69+.56*R(seed+23*l),xx=x+w*r*cos(a)*cos(v)-h*r*sin(a)*sin(v),yy=y+h*r*sin(a)*cos(v)+w*r*cos(a)*sin(v);
    if(l===0)p.moveTo(xx,yy);else p.lineTo(xx,yy)
  }
  p.closePath();path(p,col)
}
function rosette(x,y,r,j){
  const n=4+floor(3*R(j+19));
  for(let l=0;l<n;l++){
    let a=(l+R(j))*TAU/n;
    if(l>1&&R(31*j+7*l)>.87)continue;
    blot(x+r*cos(a),y+r*.68*sin(a),r*(.39+.22*R(j+7*l)),r*.40,a+1.57,31*j+l,'#090d18e4')
  }
  blot(x,y,r*.66,r*.43,0,j,'#402c2f69')
}
function pelt(){
  for(let k of [-1,1])at(0,0,k,1,()=>{
    const side=path('M-95 124Q205 -334 592 -222 Q848 -162 963 199V903H-94Z',rad(441,-123,678,'#4c5060','#363443','#161c2a','#080c16'),'#080913',11);
    mask(side,()=>{
      for(let j=0;j<102;j++){
        let x=167+R(24*j+k+2)*635,y=-319+R(j*56+7)*972;
        rosette(x,y,27+R(389*j+87)*44,297*j+k);
      }
      for(let j=0;j<9300;j++){
        let x=R(j*17)*781,y=-256+R(21*j+5)*863;
        nib(x,y,x+15,y+18,x+15+R(j+34)*22,y+26+20*R(j),['#12121f87','#bebac031','#090815ac','#9c867a31'][j%4],.57+R(j)*2.9)
      }
      wash(255,90,268,598,'#050817f8',-.48);
      wash(343,-267,411,101,'#7784af77',-.1);
      box(0,-280,990,1240,linear(65,-260,36,739,'#0a0e1a2a','#03091375','#080914','#060814'));
    })
  })
}
function furHues(){
  path(feline,linear(-383,33,371,-22,'#171825','#5c5150','#856451','#9c775d','#836450','#514445','#191d30'),'#090b14',9);
  wash(0,-181,381,471,'#896f60');
  wash(-101,-240,213,316,'#938889');
  wash(-5,-478,285,121,'#29304c');
  wash(30,69,112,218,'#c89f6e');
  wash(4,127,82,131,'#c6915d');
  wash(-12,227,78,69,'#56353387');
  for(let k of [-1,1])at(0,0,k,1,()=>{
    wash(116,107,57,244,'#332228f4',.21);
    wash(298,-139,74,254,'#221c2aea',-.19);
    wash(340,156,73,235,'#2a24307a',.49);
    wash(247,134,104,223,'#c4a681f0',.6);
    wash(312,121,57,184,'#d4c5b1ca',.31);
    wash(238,254,130,165,'#bd9683cc',.65);
    wash(344,209,169,96,'#211a21cd',-1.09);
    wash(186,-4,131,91,'#342830');
    wash(164,-51,131,75,'#211825',-.38);
    wash(209,-111,121,42,'#e6c799db',-.57);
    wash(212,-7,88,38,'#f7deb6ce',-.46);
    path('M80 82Q120 -31 88 -115Q132 -26 228 -119L245 -91 Q212 -23 166 -13Q118 3 80 82Z','#171620db');
    path('M99 28Q117 -13 169 -28Q225 -56 257 -99Q202 -36 255 -32Q169 -46 99 28Z','#d6bd9ce6');
    path('M94 -114Q156 -153 272 -127Q181 -135 126 -75Z','#362126ab');
    path('M159 89Q243 79 289 5Q241 72 213 128Z','#36262ba2');
    path('M183 149Q264 141 303 89Q242 211 216 257Z','#e1ceaac0')
  });
  wash(0,334,291,179,'#100d18f5');
  wash(0,426,226,151,'#a3998a');
  wash(-8,453,136,68,'#b8aaa0');
  for(let k of [-1,1])at(0,0,k,1,()=>{
    path('M0 234 Q110 220 227 265Q266 313 205 373Q143 423 40 386L0 361Z',
      rad(76,308,182,'#eddbbc','#c1aa8b','#9e8b7f','#484047'));
    wash(117,327,155,88,'#e7d5b7f7',-.18);
    wash(78,266,87,39,'#bf8873c2',-.31);
    line('M-3 361 Q44 411 162 388 Q223 372 244 337','#17141ee5',16);
    wash(27,381,59,41,'#15101acf');
  });
  // Smaller dense spots on the forehead. Keep the nose and the brow ridges clear.
  for(let k of [-1,1])at(0,0,k,1,()=>{
    const spots=[];
    for(let j=0;j<1600;j++){
      const id=6211+17*j+883*k;
      let x=R(id)*424,y=R(id+1)*868-512;
      if((x<252&&y>257-abs(x)*.15)||(x<86+y*.25&&y>-72)
        ||(y>-147&&y<55&&x<255&&x>57)|| (x<25&&y>-206))continue;
      if(x*x/176400+(y+27)*(y+27)/226576>1.14)continue;
      let size=10+(Math.min(1,abs(y+66)/276)*10)+(x/355)*7;
      if(x<95&&y>-270)size*=.74;
      let r=size*(.49+R(id+2)*.68);
      if(spots.some(([a,b,f])=>(x-a)**2+(y-b)**2<(r+f+2)**2))continue;
      spots.push([x,y,r]);
      let ang=-.23+.9*R(id+4)+.00097*y;
      if(r>21&&R(id+8)>.64)rosette(x,y,r*.79,id+11);
      else {
        blot(x,y,r*(.56+.51*R(id+6)),r*(.89+.4*R(id+9)),ang,id+10,'#11121bee');
        if(r>15)blot(x-2,y+2,r*.6,r*.69,ang,id+14,'#0a0d16')
      }
    }
    for(let l=0;l<5;l++)for(let j=0;j<7;j++){
      let x=56+21*j+3*l+R(70*l+j+4)*6,y=285+15*l-j*3.7+R(l+31*j)*5;
      blot(x,y,4+R(l*j)*5,3+R(l+j)*3,-.26,l*71+j,'#251c21d0')
    }
    for(let i=0;i<29;i++)blot(21+R(i*12+k)*52,-151+R(i+74)*123,2+R(i)*4,6+R(i*23)*5,-.18,4*i,'#221921d0');
    wash(95,-313,150,252,'#25284629')
  })
}
function furLines(){
  // Sample the underlying painted tone, then pull it along the direction of growth.
  const src=g.getImageData(0,0,1286,1194).data;
  const jitter=(n)=>R(n)-.5;
  for(let j=0;j<77700;j++){
    let i=28*j+431,x=R(i)*882-441,y=-523+R(i+1)*1043;
    let ix=(floor(y+589)*1286+floor(x+643))*4;
    if(src[ix+3]<210) continue;
    const u=abs(x),k=x<0?-1:1;
    // Hair parts over the bridge, then sweeps around the eye socket and toward the cheek.
    let a=.16+.57*cut((u-64)/203)+.27*sin(y/88+u/99)+.14*sin(.022*y);
    if(y<-130)a=-.2+.0021*u;
    if(y<108&&u<109)a=.0013*u;
    if(y>178&&u<224)a=.66+.24*cos(y/57);
    if(y>378)a=.05+.4*u/171;
    if(u>=131&&u<270&&y>-122&&y<61)a=.94+.45*cos(y/40);
    a+=.69*jitter(i+2)+.19*sin(x/28+y/41);
    const len=(5+17*R(i+3))*(y>231?1.27:1)*(u<103&&y<207?.69:1.02),dx=k*len*sin(a),dy=len*cos(a);
    let h=R(i+8),q=h<.48?.19:h<.65?.65:h<.79?1.48:1.12,add=h>.94?43:0;
    g.strokeStyle='rgba('+floor(src[ix]*q+add)+','+floor(src[ix+1]*q+add)+','+floor(src[ix+2]*q+add)+','+(.46+.46*R(i+6))+')';
    g.lineWidth=.46+R(i+9)*2.1;
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.44+2*jitter(i+30),y+.52*dy,x+dx,y+dy);g.stroke()
  }
}
function catBase(){
  for(let k of [-1,1])at(0,0,k,1,()=>{
    at(311,-224,1,1,()=>{
      const ear=path('M-109 11Q-56 -131 73 -172Q173 -187 160 -88Q149 -1 44 69Z',linear(84,-159,48,60,'#69748a','#443944','#18151e','#0a0c15'),'#080910',9);
      const earIn=path('M-30 -52Q83 -198 128 -123Q141 -66 63 15Q54 -59 -30 -52Z',rad(37,-60,116,'#0c0b14','#21161f','#51383c','#998072'));
      mask(ear,()=>{
        for(let j=0;j<1162;j++){
          let x=R(j*7)*248-71,y=R(13*j+3)*213-186;
          if(x>0&&y<-39&&y>-113&&x<94)continue;
          nib(x,y,x-9,y+12,x-16-R(12*j)*17,y+13+R(j)*16,j%4?'#0d0e17a9':'#b8a59649',1+R(7*j))
        }
      });
      line('M-36 -112Q61 -197 127 -157',k===1?'#c19478c7':'#8da0cab8',3.4);
    },k<0?.10:-.052)
  });
  mask(new Path2D(feline),furHues);furLines();
  // The nose leather has its own fine stipple and a sharply cut bottom edge.
  const tip=path('M-106 225 Q-93 206 -49 213 Q-12 221 11 218Q74 207 111 215Q90 249 58 260Q25 269 12 302Q5 316 -9 309Q-18 278 -53 266 Q-90 259 -106 225Z',
    linear(1,222,8,301,'#76534d','#51302e','#281821','#0f1018'),'#120e16',7);
  mask(tip,()=>{
    wash(-11,228,88,27,'#ca987890');
    dots(-109,182,118,320,3.9,1.16,'#170e1aae',74);
    for(let k of [-1,1])at(0,0,k,1,()=>{
      path('M100 217Q79 242 51 234 Q23 229 27 260Q57 253 56 263Q70 262 100 217Z','#0b0d16');
      line('M16 269Q30 212 74 232','#220f195b',5)
    });
    nib(-71,225,-19,236,2,229,'#daae94ad',2)
  });
  nib(2,310,4,346,0,362,'#110e14',11);
  for(let k of [-1,1])at(0,0,k,1,()=>{
    nib(1,358,38,397,110,393,'#100d16',7);
    nib(1,367,29,391,63,396,'#0d0912a0',4);
    nib(56,403,83,411,134,391,'#dbb59578',1.5);
    for(let j=0;j<92;j++){
      let x=28+R(8*j+5)*108,y=405+R(j+1)*41;
      nib(x,y,x+3,y+12,x+5,y+15+R(j)*22,j%4?'#120c138a':'#d6be9f96',.7+R(21*j))
    }
    // Warm reflected light from below against the cold skylight.
    for(let j=0;j<8;j++){
      let x=55+R(j*65)*62;
      nib(x,-91,x+5,-168,78+R(41*j)*107,-191-76*R(j),j%3?'#060917b6':'#edd2a180',1.2)
    }
  });
  mask(new Path2D(feline),()=>{
    g.save();g.globalCompositeOperation='multiply';
    box(-460,-546,920,1085,linear(12,-471,-15,461,'#48557a','#6d84ac','#586682','#817e8b','#6a798e','#8f7474'));g.restore();
    wash(248,12,260,515,'#080d1ec2',.31);
    wash(-281,227,141,445,'#080e1e71',-.3);
    wash(39,-279,372,362,'#07122860');
    wash(116,195,230,221,'#070c1771');
    wash(92,420,275,115,'#0b0e20aa');
    wash(-137,-503,256,46,'#9bb8dc3b',-.33);
    // A little halftone remains in the shadows.
    dots(-441,-524,443,517,7,1.04,'#0b0c1554',823);
    g.save();g.globalCompositeOperation='overlay';
    wash(-60,354,221,195,'#fc6d2fbd');wash(-57,388,191,163,'#ff9e65b4');
    wash(-243,108,171,261,'#f38f479a',.6);g.restore()
  });
  // Broken tufts crossing the silhouette.
  for(let k of [-1,1])at(0,0,k,1,()=>{
    for(let i=0;i<83;i++){
      let x=R(17*i)*211,y=-499+.00156*x*x;
      nib(x,y,x+6,y-12,x+14,y-14+R(12*i)*13,k===-1?'#8792a255':'#545b7245',.66+R(39*i+7))
    }
  });
}

function leopardEye(t,m,k,blink){
  const v=m['light.tiger'],move=m.stalk, lift=(1-blink)*(.77+.23*move);
  at(152,-49,1,1,()=>{
    opacity(.73+.14*v,()=>wash(-5,6,100,64,'#020611c4',-.4));
    let top='M-60 15Q-21 '+(16-51*lift)+' 57 -29';
    let lower=' Q-21 '+(16+47*lift)+' -60 15Z';
    const lid=path(top+lower,'#111118','#060710',9);
    mask(lid,()=>{
      const r=31,x=-5+k*(2-5*ramp(t,12.91,13.33)),y=-4;
      oval(x,y,r+3,r,rad(x,y+11,r+3,'#fffacd','#ddda94','#b4ad69','#7e7b47','#414634'));
      for(let j=0;j<54;j++){
        let a=j*TAU/54;
        nib(x+16*cos(a),y+16*sin(a),x+22*cos(a),y+22*sin(a),x+r*cos(a),y+r*sin(a),j%3?'#4043238c':'#fcf6cb7d',1.1)
      }
      let pupil=16+6*(1-v);oval(x,y,pupil,pupil+1,'#030511','#251923',1.7);
      oval(x-k*11,y-6,3.85,4.1,'#ffffec');oval(x-k*6,y-10,1.45,1.3,'#ffefcd')
      box(-68,-40,127,100,linear(0,-24,0,16,'#0d0e1dba','#05050b00','#ffc14628'));
    });
    line(top,'#050611',6);
    line('M-76 42Q-63 21 -58 13 M50 -25L83 -41 M-60 28 Q1 39 48 -4','#070914',4.5);
    opacity(v,()=>{
      line('M-49 34Q-23 42 14 24 M-48 -10 Q-25 -18 8 -20','#aea28972',2.1);
      nib(35,-33,54,-36,68,-51,'#171825',2)
    });
    opacity((1-blink)*(1-v*.93)*m.lids,()=>{glow(-6,-5,86,'#ffb73479','screen',.78);glow(-6,-6,36,'#ffd34e50')})
  },k<0?.042:-.017)
}
function leopard(t,m,D){
  const z=m.stalk,v=m['light.tiger'],b=ramp(t,14.27,14.42)-ramp(t,14.42,14.65);
  const a=.753+.273*z;
  const x=532+13*sin(t*1.54),y=723+84*(1-z)+6*cos(2.79*t);
  at(546,803+73*(1-z),a,a,()=>g.drawImage(D.body,-920,-405));
  at(x,y,a,a,()=>{
    g.drawImage(D.fur,-643,-589);
    for(let k of [-1,1])at(0,0,k,1,()=>{
      for(let j=0;j<18;j++){
        let p=R(76*j+k+5),xx=68+p*118,yy=277+R(12*j+3)*63;
        const lend=309+154*R(j*231+k+5),h=yy-116+j*14+32*R(3*j);
        let d='M'+xx+' '+yy+' Q'+(xx+135)+' '+(yy-86+j*5)+' '+lend+' '+(h+m.whisker*9);
        line(d,j%3?'#cac6b372':'#a0948075',j%4?.97:1.52);
      }
      for(let j=0;j<7;j++){
        const r=R(4*j+2);
        nib(193+r*76,-111,263+r*27,-149,245+r*103+41,-177-r*109,'#bfcbe03e',.57+R(j)*.44)
      }
    });
    opacity(.34+.49*(1-v),()=>wash(71,-12,837,814,'#06102539'));
    opacity(.76*v*(.94+.06*cos(11.36*t)),()=>{
      g.save();g.globalCompositeOperation='screen';
      wash(-40,382,198,88,'#fe763e48');wash(-9,309,169,123,'#f2711724');g.restore()
    })
    opacity(.98-.90*v,()=>box(-1600,-1900,3200,3530,rad(0,-10,1290,'#070d1c','#060b1a','#040817')));
    for(let k of [-1,1])at(0,0,k,1,()=>leopardEye(t,m,k,b));
    opacity(1-m.lids,()=>box(-1680,-2020,3360,4000,rad(0,0,1098,'#0d1630','#081020','#040612')));
  },-.076+.091*z+.014*sin(t*3.52));
  box(-980,1152,3200,1024,linear(0,1174,0,2030,'#04091500','#060a13b4','#070914'));
}
// A charred thread just beneath the lens ties the final light to the lamp.
function wick(t,m,D){
  let q=m['light.tiger'],f=q*(.84+.12*cos(t*6)+.04*sin(t*9));
  at(515,1941,1.38,1.38,()=>{
    g.drawImage(D.clay,-430,-174);
    box(-639,-321,1340,518,linear(0,-310,0,60,'#07102100','#060816c9','#050918ef'));
    opacity(f,()=>{
      glow(48,-116,202,'#dd470b55','screen',.65);
      glow(44,-123,48,'#ff6d18c9');
      line('M34 -126L49 -117Q54 -123 56 -128','#ff8b3e',3);
      oval(45,-121,3.3,2.4,'#ffd18b');
      nib(-130,-109,12,-135,208,-113,'#da77425b',2.2)
    });
    for(let i=0;i<4;i++){
      let a=42+25*sin(t*2+i*.1);
      line('M45 -124 Q'+(a+22)+' -161 '+a+' -195 Q'+(a-58)+' -227 '+(a-42)+' -262',linear(45,-127,14,-255,'#c8bdb620','#6b82ad00'),i+2)
    }
  })
}
function words(t,copy){
  for(let item of copy)if(t>=item.at && t<item.until){
    let a=item.caption.trim().split('/').map(s=>s.trim());
    g.save();g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';
    let y=t>12.99?1407:(t>=7.5&&t<10.2?1425:t>=10.2?1397:1334);
    if(t>=5.4&&t<7.5)y=362;
    for(let j=0;j<a.length;j++){
      let bits=a[j].split(/(\*[^*]+\*|![^!]+!)/).filter(Boolean).map(s=>[s.replace(/[*!]/g,''),s[0]==='*'?'#ffd242':s[0]==='!'?'#ff6852':'#fff9f0']);
      let font=66;
      const measure=()=>{g.font='800 '+font+'px "DejaVu Sans", Arial, sans-serif';return bits.reduce((s,b)=>s+g.measureText(b[0]).width,0)}
      let w=measure();if(w>895){font*=895/w;w=measure()}
      let x=540-w/2,v=y+(j-(a.length-1)/2)*83;
      for(let [s,c] of bits){
        g.lineWidth=15;g.strokeStyle='#07060a';g.strokeText(s,x,v+3);g.strokeText(s,x,v);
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
  title:'Two Lights | Ink',seconds:15,fps:30,size:[1080,1920],stage:'2d',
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
    tiger:[{t:10.2,v:.055},{t:11.38,v:.13},{t:12.65,v:.59},{t:13.57,v:1.0},{t:15,v:.88}]
  },
  camera:[
    {t:0,pos:[540,957],zoom:1},{t:2.18,pos:[534,886],zoom:1.14,ease:'soft'},
    {t:2.2,pos:[540,960],zoom:1,ease:'hold'},{t:5.38,pos:[541,1081],zoom:1.34,ease:'io'},
    {t:5.4,pos:[540,910],zoom:1.24,ease:'hold'},{t:7.47,pos:[568,837],zoom:1.46,ease:'soft'},
    {t:7.5,pos:[540,939],zoom:1,ease:'hold'},{t:10.18,pos:[551,909],zoom:1.15,ease:'soft'},
    {t:10.2,pos:[540,960],zoom:1,ease:'hold'},{t:13.8,pos:[535,929],zoom:1.05,ease:'soft'},{t:15,pos:[540,939],zoom:1.09,ease:'soft'}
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
    D.body=plate(1840,1430,pelt,920,405);D.fur=plate(1286,1194,catBase,643,589);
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
      box(-160,-260,1550,2550,linear(0,0,0,1360,'#202d49','#131d31','#060817','#040710'));
      let ridge='M-140 230';
      for(let j=-139;j<1260;j+=9)ridge+='L'+j+' '+(118+32*sin(j*.011)+18*cos(.02*j)+4*sin(j*.087)+6*R(j*2));
      path(ridge+'V1582H-140Z','#121d32','#26354d',2.8);
      for(let j=0;j<20;j++)pine(-30+j*64,477+72*cos(j),173+134*R(32*j+25),'#081123',j);
      
      layer(.55,()=>g.drawImage(D.fore,-220,-336));
      layer(1,()=>leopard(t,m,D));layer(1.31,()=>at(0,914,1,.55,()=>reeds(t)));air(t,16,true);layer(1.4,()=>wick(t,m,D));
    }
    g.save();g.globalCompositeOperation='overlay';g.drawImage(D.texture,0,0);g.restore();
    box(0,0,W,H,rad(540,911,1121,'#070d1f00','#070b1d00','#03071c43','#020517ac'));
    words(t,copy);
  }
});
})();
