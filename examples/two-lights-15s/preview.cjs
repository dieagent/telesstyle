// Optional CPU preview for machines without Chrome. Uses Director's real timing and sound.
// npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname);
let spec;
Object.assign(globalThis,{document:{createElement:()=>createCanvas(1,1)},Path2D,film:f=>{spec=f}});
for (const f of ['../../skills/director/lib/motion.js','../../skills/director/lib/sound.js','film.js'])vm.runInThisContext(fs.readFileSync(f,'utf8'),{filename:f});
const F=MOTION.compile(spec), w=1080,h=1920, c=createCanvas(w,h),g=c.getContext('2d');
let t=0;
const D={g,mark(){},layer(z,fn){
  let pos=F.cam.pos(t),scale=1+(F.cam.zoom(t)-1)*z;
  g.save();g.translate(w/2,h/2);g.scale(scale,scale);
  g.translate(-w/2-(pos[0]-w/2)*z,-h/2-(pos[1]-h/2)*z);fn(g);g.restore();
}};
spec.setup(D);
function frame(now){
  t=now;g.save();g.clearRect(0,0,w,h);spec.draw(t,F.at(t),D);g.restore()
}
fs.mkdirSync('check',{recursive:true});
if(process.argv[2]==='video'){
  fs.writeFileSync('check/foley.wav',SOUND.wav(SOUND.mix(F.cues,{dur:15})));
  const ff=require('node:child_process').spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-','-i','check/foley.wav','-vf','scale=in_range=pc:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-pix_fmt','yuv420p','-preset','fast','-c:a','aac','-b:a','192k','check/picture.mp4'],{stdio:['pipe','inherit','inherit']});
  ff.on('exit',code=>process.exitCode=code||0);
  (async()=>{for(let i=0;i<F.N;i++){frame(i/F.fps);if(!ff.stdin.write(c.toBuffer('image/jpeg',97)))await new Promise(r=>ff.stdin.once('drain',r));if(i%60===0)console.log(i)}ff.stdin.end()})()
}else{
  let times=(process.argv[2]||'0.7,3.9,5.9,6.9,7.55,9.7,10.9,12.45,13.6,14.37').split(',').map(Number);
  const grid=createCanvas(1350,480*Math.ceil(times.length/5)),q=grid.getContext('2d');
  (async()=>{for(const [i,v] of times.entries()){
    frame(v); const still=c.toBuffer('image/jpeg',94);
    fs.writeFileSync('check/'+v+'.jpg',still);
    q.drawImage(await loadImage(still),i%5*270,Math.floor(i/5)*480,270,480)
  }
  fs.writeFileSync('check/cpu.jpg',grid.toBuffer('image/jpeg',93));})()
}
