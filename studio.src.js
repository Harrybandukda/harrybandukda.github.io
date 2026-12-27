import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const area=document.querySelector('#scene'),canvas=area.querySelector('canvas'),q=s=>document.querySelector(s);
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,5,-5,.1,80),fixed=new T.Group();
scene.add(fixed);
const pi=Math.PI,wood=0xb26654,oak=0xf2ac68,edge=0x342644,ink=0x211c37,milk=0xffe4bc,rose=0xff7270,mint=0x45c9b0,blue=0x5664af;
let seed=64;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
const mat=c=>typeof c==='object'?c:new T.MeshLambertMaterial({color:c});
const glow=c=>new T.MeshBasicMaterial({color:c});
function mesh(g,c,x,y,z,p=fixed){const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);p.add(m);return m}
function box(x,y,z,w,h,d,c,r=0,p){return mesh(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z,p)}
function ball(x,y,z,w,h,d,c,p){let m=mesh(new T.SphereGeometry(1,18,12),c,x,y,z,p);m.scale.set(w,h,d);return m}
function cyl(x,y,z,r,h,c,p,r2=r){return mesh(new T.CylinderGeometry(r,r2,h,32),c,x,y,z,p)}
function rod(a,b,r,c,p){let u=new T.Vector3(...a),v=new T.Vector3(...b),m=cyl(...u.clone().lerp(v,.5).toArray(),r,u.distanceTo(v),c,p);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize());return m}
function texture(draw,w=768,h=512){
 let el=document.createElement('canvas');el.width=w;el.height=h;draw(el.getContext('2d'),w,h);
 let map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return new T.MeshBasicMaterial({map});
}
function picture(x,y,z,w,h,c,rot=0){let m=mesh(new T.PlaneGeometry(w,h),c,x,y,z,scene);m.rotation.y=rot;return m}
function city(day){return texture((g,w,h)=>{
 let sky=g.createLinearGradient(0,0,0,h);[day?'#62c6ff':'#28226c',day?'#bbeaff':'#9954b7',day?'#fff5c2':'#ff9479'].forEach((c,i)=>sky.addColorStop(i*.4,c));g.fillStyle=sky;g.fillRect(0,0,w,h);
 g.fillStyle='#fff4bc';for(let i=0;i<86;i++)g.fillRect(rnd()*w,rnd()*270,2,2);
 g.shadowBlur=42;g.shadowColor='#ffab65';g.beginPath();g.arc(505,165,64,0,2*pi);g.fill();g.shadowBlur=0;
 for(let j=0;j<3;j++)for(let x=0;x<w;){let a=rnd()*55+26,y=225+j*83+rnd()*114;g.fillStyle=(day?['#92b1cf','#6685ae','#495981']:['#9863a5','#554682','#312957'])[j];g.fillRect(x,y,a,h);if(rnd()>.6)g.fillRect(x+a/2,y-29,3,32);g.fillStyle=day?'#cceaea':'#ffce89';for(let i=x+6;i<x+a-8;i+=12)for(let k=y+10;k<h;k+=18)if(rnd()>.6)g.fillRect(i,k,6,8);x+=a-1}
 g.fillStyle='#413565';g.beginPath();g.moveTo(181,490);g.lineTo(205,157);g.lineTo(213,53);g.lineTo(222,157);g.lineTo(241,490);g.fill();g.fillRect(185,161,56,23);g.fillStyle='#ffb485';g.fillRect(185,167,56,5);
})}
const nightSky=city(false),daySky=city(true);
box(0,-.21,0,8.45,.45,6.45,edge,.13);
for(let i=0;i<16;i++)box(0,.025,-2.82+i*.377,8.08,.09,.37,[0xb77566,0xc47c64,0xcd8a70,0xb56e5a][i%4],.018);
box(-4.11,2.66,0,.22,5.5,6.4,0x604d86,.05);box(0,2.66,-3.1,8.35,5.5,.22,0x76578c,.05);
for(let z of [-3,3.06])box(-4,2.72,z,.24,5.52,.22,edge,.04);
box(4.07,2.72,-3.06,.22,5.52,.27,edge,.04);
box(0,5.43,-3.09,8.43,.16,.33,edge,.04);box(-4.11,5.43,0,.32,.16,6.4,edge,.04);
box(0,.24,-2.94,8,.3,.14,edge);box(-3.94,.24,0,.14,.3,6,edge);
const sky=picture(-3.94,3.22,.25,4.12,3.3,nightSky,pi/2);
for(let z of [-1.84,.26,2.34])box(-3.86,3.22,z,.15,3.46,.1,edge);
for(let y of [1.56,3.89,4.89])box(-3.85,y,.25,.19,.12,4.32,edge);
box(-3.69,1.5,.25,.65,.14,4.53,oak,.04);
for(let j=0;j<4;j++)box(-3.71,4.95-j*.123,.24,.22,.075,4.52,wood,.02).rotation.z=.3;
// woven rug
for(let [i,c] of [edge,0xe18a70,0x374868,0x52acac,0x365072].entries())box(.12,.084+i*.009,.98,5.66-i*.24,.023,3.54-i*.22,c,.011);
for(let x=-2.4;x<2.7;x+=.18)box(x,.086,2.8,.07,.017,.15,milk);
for(let x of [-1.85,2.1])for(let z of [0,1,2])box(x,.14,z,.26,.018,.26,0xf0ba81).rotation.y=.785;
function plant(x,y,z,s){
 cyl(x,y+.23*s,z,.32*s,.46*s,0xf8ac7c,undefined,.23*s);cyl(x,y+.47*s,z,.34*s,.095*s,milk);
 for(let i=0;i<11;i++){let t=i*2.4,b=.3+rnd()*.55,m=ball(x+.24*s*Math.sin(t),y+s*(.61+b*.28),z+.24*s*Math.cos(t),.13*s,b*s*.62,.1*s,[0x259980,0x5aca91,0xadc862][i%3]);m.rotation.order='YXZ';m.rotation.y=t;m.rotation.x=.38+i*.074}
}
plant(-3.05,.08,2.2,1.4);plant(-3.57,1.59,-1.25,.66);
function books(x,y,z,n,s=1){for(let i=0;i<n;i++){let h=(.4+.33*rnd())*s;box(x+i*.16*s,y+h/2,z,.15*s,h,.42*s,[rose,mint,blue,oak,milk][i%5],.014);box(x+i*.16*s,y+h*.73,z+.213*s,.11*s,.035,.01,milk)}}
for(let y of [3.46,4.58]){box(2.5,y,-2.68,2.57,.13,.65,oak,.03);for(let x of [1.5,3.5])box(x,y-.16,-2.86,.1,.3,.19,wood)}
books(1.48,3.53,-2.65,7);books(2.6,4.65,-2.69,6,.91);plant(1.76,4.65,-2.63,.84);
for(let i=0;i<12;i++)ball(1.51+.09*Math.sin(i*2),4.8-i*.095,-2.32,.095,.137,.06,i%2?mint:0x539862).rotation.z=Math.sin(i*2);
box(3.15,3.84,-2.65,.77,.63,.28,rose,.12);box(3.15,3.81,-2.496,.55,.4,.04,ink,.06);
for(let x of [3.06,3.24])box(x,3.84,-2.46,.046,.12,.04,glow(0x80fff1));
// desk
box(-.59,1.55,-1.85,5.6,.2,2.02,oak,.07);
for(let x of [-3.12,1.92])for(let z of [-2.6,-1.12])box(x,.8,z,.19,1.5,.19,wood,.04);
box(1.49,.8,-1.9,1.06,1.41,1.55,wood,.05);
for(let i=0;i<3;i++){box(1.49,.34+i*.44,-1.1,.98,.4,.1,oak,.04);box(1.49,.38+i*.44,-1.025,.33,.06,.08,edge,.02)}
box(-.64,1.68,-1.57,2.81,.045,1.24,0x443651,.02);
box(-.7,2,-2.35,.2,.8,.18,ink);box(-.7,1.7,-2.29,.96,.07,.56,ink,.03);
box(-.7,2.76,-2.37,2.96,1.72,.19,ink,.095);
picture(-.7,2.78,-2.265,2.75,1.49,texture((g,w,h)=>{
 g.fillStyle='#13203a';g.fillRect(0,0,w,h);g.fillStyle='#292d4f';g.fillRect(0,0,w,52);
 for(let i=0;i<3;i++){g.fillStyle=['#ff7862','#ffc069','#62efcb'][i];g.beginPath();g.arc(34+i*32,26,9,0,7);g.fill()}
 g.fillStyle='#7af6d4';g.font='bold 104px monospace';g.fillText('Hello,',68,222);g.fillStyle='#ffd394';g.fillText('world!',68,341);g.font='34px monospace';g.fillStyle='#dcaaff';g.fillText('> harris.dev',70,433)
}));
const cursor=box(.43,2.57,-2.25,.12,.035,.012,glow(0xffcd76),0,scene);
box(-.75,1.755,-1.37,1.65,.09,.53,ink,.045);
for(let i=0;i<12;i++)for(let j=0;j<4;j++)box(-1.46+i*.13,1.823,-1.56+j*.125,.115,.065,.109,i===0?rose:i>9?mint:milk,.014);
ball(.47,1.79,-1.38,.14,.08,.21,milk);
box(1.04,2.04,-1.37,.39,.77,.075,ink,.035).rotation.x=-.24;
box(1.04,2.04,-1.325,.33,.68,.02,glow(0x7ad6dd),.01).rotation.x=-.24;
for(let i=0;i<3;i++)box(1.04,2.2-i*.13,-1.34+i*.034,.24,.065,.025,i?blue:milk);
box(1.74,1.87,-2.14,.65,.45,.62,0xf3bd76,.06);
for(let x of [1.63,1.84])cyl(x,1.89,-1.82,.055,.04,ink).rotation.x=pi/2;
cyl(-2.28,1.86,-1.4,.18,.39,rose);cyl(-2.28,2.06,-1.4,.158,.018,edge);
mesh(new T.TorusGeometry(.125,.035,8,20),rose,-2.45,1.86,-1.4);
cyl(-2.97,1.7,-2.29,.31,.1,ink);rod([-2.97,1.7,-2.29],[-3.13,2.63,-2.29],.05,ink);rod([-3.13,2.63,-2.29],[-2.72,3.14,-2.29],.05,ink);
cyl(-2.68,3,-2.29,.17,.41,0xff964e,undefined,.39).rotation.z=.36;
ball(-2.59,2.83,-2.29,.24,.13,.24,glow(0xffeba4));
// upholstered swivel chair
cyl(-.49,.62,.23,.1,.8,edge);
for(let i=0;i<5;i++){let x=-.49+.65*Math.sin(i*1.257),z=.23+.65*Math.cos(i*1.257);rod([-.49,.36,.23],[x,.26,z],.066,edge);ball(x,.21,z,.105,.105,.105,ink)}
box(-.49,1,.23,1.48,.39,1.29,0xf0954c,.18);
box(-.49,1.76,.86,1.46,1.62,.34,0xf59a50,.16).rotation.x=.14;
box(-.49,1.77,1.02,1.17,1.22,.12,0xd76c44,.055).rotation.x=.14;
for(let x of [-1.21,.23]){box(x,1.31,.24,.08,.57,.1,edge);box(x,1.59,.24,.17,.13,.94,edge,.06)}
// record console
box(3.02,.72,-1.95,1.73,1.29,1.59,wood,.09);box(3.02,.74,-1.13,1.54,.94,.05,edge);
books(2.39,.29,-1.14,6,1.2);box(3.6,.72,-1.1,.27,.79,.12,oak);
box(3.02,1.4,-1.94,1.8,.21,1.64,oak,.06);
cyl(2.91,1.54,-1.93,.64,.07,ink);cyl(2.91,1.59,-1.93,.23,.04,rose);
rod([3.69,1.62,-2.46],[3.38,1.64,-1.83],.035,milk);
const vinyl=new T.Group();scene.add(vinyl);vinyl.position.set(2.91,1.615,-1.93);
box(.13,0,0,.09,.02,.04,milk,0,vinyl);
// gamepad and game case
box(2.85,.36,.37,1.48,.46,1.14,0xe47950,.18);box(2.85,.66,.37,1.48,.24,1.14,oak,.1);
box(2.85,.88,.37,1.02,.23,.54,milk,.11);
for(let x of [2.45,3.25])ball(x,.87,.54,.2,.15,.32,milk);
for(let x of [2.57,3.11])cyl(x,1.01,.4,.109,.1,ink);
for(let x of [3.22,3.34])cyl(x,1,.24,.046,.065,rose);
// sleeping ginger cat
const cat=new T.Group();scene.add(cat);cat.position.set(1.34,.16,1.85);
ball(0,.27,0,.68,.32,.42,0xf28843,cat);
ball(.44,.35,.22,.35,.318,.324,0xffa65c,cat);
for(let x of [.23,.64])mesh(new T.ConeGeometry(.136,.28,4),0xf08a43,x,.65,.2,cat);
for(let x of [.32,.57])ball(x,.36,.52,.065,.016,.021,edge,cat);
ball(.45,.29,.54,.033,.025,.02,rose,cat);
for(let x of [-.28,-.09,.1])ball(x,.53,.04,.047,.063,.21,0xb8532a,cat);
ball(-.26,.13,.35,.42,.115,.12,0xea6e29,cat);ball(.11,.13,.35,.15,.11,.12,milk,cat);
box(-.67,4.42,-2.9,2.42,.89,.12,edge,.06);
picture(-.67,4.43,-2.828,2.28,.76,texture((g,w,h)=>{
 g.fillStyle='#322349';g.fillRect(0,0,w,h);g.textAlign='center';g.shadowBlur=29;g.shadowColor='#ff6780';g.fillStyle='#ffccaa';g.font='bold 125px monospace';g.fillText('< HB />',w/2,178)
},768,256));
for(let i=0;i<16;i++){let x=-3.81+i*.5,y=5.32-.29*Math.abs(Math.sin(i*.54));ball(x,y,-2.77,.056,.077,.056,glow(i%3?0xffcf74:0xff9477));if(i)rod([x-.5,5.32-.29*Math.abs(Math.sin((i-1)*.54)),-2.77],[x,y,-2.77],.013,ink)}
const hemi=new T.HemisphereLight(0xffecff,0xca9fd9,1.25),sun=new T.DirectionalLight(0xffdbb5,1.55);
sun.position.set(3,8,5);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;scene.add(hemi,sun);
function light(x,y,z,c,p,d){let l=new T.PointLight(c,p,d);l.position.set(x,y,z);scene.add(l);return l}
const lamp=light(-2.54,2.64,-2,0xffab49,6,4),pink=light(-.6,4.4,-2.2,0xff5085,3,3),rim=light(-3.1,3.2,.45,0x7871ff,9,6);
light(-.6,2.6,-1.78,0x59dcff,2,2.9);light(3.2,2.9,-2.4,0xff904d,4,3);
// Bake static geometry into two draw calls.
const steam=new T.Group();scene.add(steam);
for(let i=0;i<3;i++)ball(-2.28,2.15,-1.4,.04,.09,.04,new T.MeshBasicMaterial({color:0xfff5df,transparent:true,opacity:.45,depthWrite:false}),steam);
const train=new T.Group();scene.add(train);
for(let z of [2.72,2.94])box(0,.16,z,7.88,.05,.045,edge);
for(let x=-3.86;x<4;x+=.18)box(x,.118,2.83,.073,.04,.36,wood);
for(let i=0;i<3;i++){
 const x=-i*.65;
 box(x,.35,0,.595,.19,.31,i===0?rose:i===1?mint:oak,.03,train);
 for(let j of [-.18,.18])for(let z of [-.16,.16])cyl(x+j,.257,z,.088,.05,ink,train).rotation.x=pi/2;
 box(x-.13,.53,0,i?.52:.25,.21,.31,i?wood:rose,.02,train).position.x=i?x:x-.13;
 box(i?x:x-.13,.66,0,i?.6:.33,.07,.37,ink,.02,train);
 for(let j=0;j<(i?3:1);j++)box(i?x-.17+j*.17:x-.13,.54,.16,.11,.11,.02,glow(0xffe692),0,train);
}
cyl(.16,.54,0,.065,.24,ink,train);ball(.3,.4,0,.043,.05,.05,glow(0xffeb98),train);
train.position.set(-.84,0,2.83);
const motes=new T.BufferGeometry(),dust=[];
for(let i=0;i<46;i++)dust.push(rnd()*7-3.5,rnd()*4+.45,rnd()*5-2.5);
motes.setAttribute('position',new T.Float32BufferAttribute(dust,3));
const dots=new T.Points(motes,new T.PointsMaterial({color:0xffdf9f,size:.028,transparent:true,opacity:.72}));scene.add(dots);
for(const basic of [false,true]){
 let parts=[];
 for(const m of fixed.children){
 if(!!m.material.isMeshBasicMaterial!==basic)continue;
 m.updateMatrix();const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry;
 geo.applyMatrix4(m.matrix);let colors=new Float32Array(geo.attributes.position.count*3);
 for(let j=0;j<colors.length;j+=3)m.material.color.toArray(colors,j);
 geo.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(geo);
 }
 let combined=new T.Mesh(mergeGeometries(parts),basic?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshLambertMaterial({vertexColors:true}));
 combined.castShadow=combined.receiveShadow=!basic;scene.add(combined);
}
scene.remove(fixed);fixed.clear();renderer.shadowMap.needsUpdate=true;
const hits=[],target=new T.Vector3(0,2.35,0),v=new T.Vector3();
let day=false,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,px=0,py=0,az=0,el=0,zoom=1,focus=null,timer=0,frame=0,clock=0,prev=0;
function pin(name,n,x,y,z){
 const b=document.createElement('button');b.textContent='+';b.setAttribute('aria-label',name);q('#points').append(b);
 const pos=new T.Vector3(x,y,z);hits.push({pos,b,n});
 b.onclick=()=>select(n,pos);return b;
}
pin('Projects',0,-.17,3.61,-2.16);pin('Games',2,2.91,1.35,.51);pin('Apps',3,1.08,2.23,-1.31);
pin('Education',10,2.8,4.35,-2.48);pin('Experience',9,-3.72,3.31,1.36);pin('Contact',11,1.38,.98,1.84);
function select(n,pos){
 if(timer)return;focus=pos;
 if(paused){openPanel(n);return}
 timer=setTimeout(()=>{openPanel(n);timer=0},360);
}
q('dialog').addEventListener('close',()=>{focus=null;prev=0;run()});
function render(){
 const w=area.clientWidth,h=area.clientHeight,ratio=w/h,span=Math.max(10.88,11.2/ratio)/zoom;
 camera.left=-span*ratio/2;camera.right=-camera.left;camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();
 camera.position.set(7.5+az,9.55+el,12-az*.65).add(target);camera.lookAt(target);camera.updateMatrixWorld();
 for(const {b,pos} of hits){v.copy(pos).project(camera);b.style.left=(v.x+1)*50+'%';b.style.top=(1-v.y)*50+'%'}
 renderer.render(scene,camera);
}
function size(){
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio,1250/area.clientWidth));renderer.setSize(area.clientWidth,area.clientHeight,false);render()
}
const home=new T.Vector3(0,2.35,0);
function run(now=performance.now()){
 if(frame||document.hidden||q('dialog').open)return;
 if(paused){target.copy(home);zoom=1;render();return}
 frame=requestAnimationFrame(t=>{frame=0;run(t)});
 if(now-prev<40)return;
 clock+=Math.min(70,now-prev)*.001;prev=now;
 target.lerp(focus||home,.23);zoom+=((focus?1.44:1)-zoom)*.23;
 az+=(px-az)*.12;el+=(py-el)*.12;
 cat.scale.y=1+Math.sin(clock*2.8)*.045;vinyl.rotation.y=clock*2;train.position.x=.56+2.81*Math.sin(clock*.41);dots.position.y=.21*Math.sin(clock*.7);steam.children.forEach((m,i)=>{let a=(clock*.58+i/3)%1;m.position.y=2.14+a*.65;m.position.x=-2.28+Math.sin(a*7+clock)*.077;m.material.opacity=.48*(1-a)});cursor.visible=clock%1<.58;
 render()
}
function motion(){q('#motion').textContent=paused?'▷':'Ⅱ';q('#motion').setAttribute('aria-label',paused?'Play animation':'Pause animation')}
motion();q('#motion').onclick=()=>{paused=!paused;motion();run()};
q('#light').onclick=()=>{day=!day;document.body.classList.toggle('day',day);sky.material=day?daySky:nightSky;hemi.intensity=day?2.18:1.25;sun.intensity=day?2.32:1.55;rim.intensity=day?1:9;lamp.intensity=day?1:6;pink.intensity=day?0:3;q('#light').textContent=day?'☾':'☀︎';q('#light').setAttribute('aria-label',day?'Switch to night':'Switch to day');render()};
function near(e){return hits.find(({b})=>{const r=b.getBoundingClientRect();return Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<Math.max(26,area.clientWidth*.058)})}
canvas.onclick=e=>{const hit=near(e);if(hit)select(hit.n,hit.pos)};
canvas.onpointermove=e=>{canvas.style.cursor=near(e)?'pointer':'default';if(e.pointerType==='mouse'){px=(e.offsetX/area.clientWidth-.5)*1.8;py=(e.offsetY/area.clientHeight-.5)*1.3}};
canvas.onpointerleave=()=>{px=py=0};
document.addEventListener('visibilitychange',()=>run());window.addEventListener('resize',size);
size();q('#loading').hidden=true;area.classList.add('ready');run();
