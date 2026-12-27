const dialog=$('dialog');
function openPanel(n){
 if(n>=20){
 $('article').innerHTML=card(n-20,true);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;return
 }
 const [,label,title,body,img]=chapters[n];
 $('article').innerHTML=n?`<small>${label}</small><h2>${title}</h2>${img?`<img alt="${title}" src="assets/images/${img}.png">`:''}${body}${n>=4&&n<=8?'<button data-page="0">← All projects</button>':n===3?'<button data-page="22">Explore Flavourly →</button>':''}`:`<small>SELECTED WORK</small><h2>Projects</h2>${chapters.slice(2,9).map(([name],i)=>`<button data-page="${i+2}">${i===0?'Brassbolt Express':i===1?'Forma':name}　⟶</button>`).join('')}`;
 stop();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
$('article').onclick=e=>{if(e.target.dataset.page)openPanel(+e.target.dataset.page)};
$('#exit').onclick=()=>dialog.close();
const places=[
 [148,148,'HARBOUR',2,'#d44855','#ff7956','#953348'],
 [300,148,'KOME',0,'#3076a9','#60bbd5','#384a81'],
 [452,148,'FLAVOURLY',3,'#2b9c85','#75d990','#266176'],
 [148,284,'SCHOOL',10,'#a33836','#ed7652','#792f3e'],
 [300,284,'OFFICE',9,'#d56d38','#ffb348','#96423c'],
 [452,284,'MISSIONS',11,'#db4851','#ff8464','#8e3350']
];
const screen=$('#map'),ctx=screen.getContext('2d',{alpha:false}),land=document.createElement('canvas');
land.width=640;land.height=440;
let g=land.getContext('2d'),seed=714;
const rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)];
const ink='#29243d',cream='#fff1bd',sand='#f4cb83',grass='#8ccd68',dark='#387963',white='#ffffe0',red='#ef5847',gold='#ffbd38';
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,w,h,c){for(let j=-h;j<=h;j++){const a=Math.round(Math.sqrt(1-j*j/(h+.25)**2)*w);r(x-a,y+j,2*a+1,1,c)}}
function frame(x,y,w,h,c,b=ink,s=1){r(x,y,w,h,b);r(x+s,y+s,w-s*2,h-s*2,c)}
function label(x,y,t,c=cream){g.font='8px pixel';g.textAlign='center';g.fillStyle=c;g.fillText(t,x,y)}
function sprite(x,y,grid,palette,flip=false){
 grid.forEach((row,j)=>[...row].forEach((c,i)=>{if(palette[c])r(x+(flip?row.length-1-i:i),y+j,1,1,palette[c])}))
}
function hero(x,y,f,step){
 const left=f===-1;
 const p={k:ink,b:'#43314a',a:'#67434b',s:'#f0a165',h:'#ffd296',t:'#188c95',u:'#67e6ce',r:red,w:cream,d:'#39436c',o:'#ce6545'};
 sprite(x-8,y-24+step%2,[
 '.....kkkkkk.....','...kkbbbbbbkk...','..kbaaabbbbbbk..','.kbaabbbkbbbbbk.','.kbbbbbkssbbbbk.','.kbbbkkshhskbbk.','.kbbkshhhhhhsbk.','.kkbshhhhhhhhb k.'.replace(' ',''),
 f===2?'.kbbbbbbbbbbbbk.':'.ksbshhkhhhkhsk.',f===2?'.kbbbbbbbbbbbbk.':'.ksshwwkwwwwkwk.',f===2?'..kbbbbbbbbbbk..':'..kbskkkshkkksk.',
 f===2?'...kbbbbbbbbk...':'...ksshhhhhhsk..','....kkkkkkkkk...','...krrroorrrrk..','..kktuuurttttk..','..kotuuttuttuk..','..kottuttuuttk..','..kshktttttkshk.','..kssktttttkssk.','...kkdddddddkk..','....kdddkdddk...'
 ],p,left);
 for(let i=0;i<2;i++){let a=x-4+i*5,b=y-3-(step===1+i*2?2:0);r(a,b,5,4,ink);r(a+1,b,3,2,'#39436c');r(a+1,b+2,3,1,cream)}
}
function cat(x,y,c,flip=false){
 sprite(x-9,y-12,['..k....k..........','..kk..kk..........','..kckkck..........','.kcccccck......kk.','.kckcckckkkkk..kck','.kccwwccccccck.kck','..kwwwwcccccck.kck','..kcwwccccccckkck.','..kcccccccccccck..','..kckkkkkkkckkk...','..kwk.....kwk.....','..kkk.....kkk.....'],{c,w:white,k:ink},flip)
}
const cats=[[86,174,white],[505,306,'#fb8834'],[337,354,'#9790ac']];
function tree(x,y,s=1){
 g.save();g.translate(x,y);g.scale(s,s);
 oval(1,-1,15,4,'#539558');frame(-4,-18,9,20,'#9e5340');r(-2,-10,3,10,'#d58948');
 const a=[[-9,-17,9],[9,-17,9],[0,-14,11],[-7,-27,10],[8,-28,9],[0,-36,10]];
 for(let [dx,dy,w] of a)oval(dx,dy,w+1,w+1,'#214844');
 for(let [dx,dy,w] of a){oval(dx,dy,w,w,'#276653');oval(dx-1,dy-3,w-1,w-2,'#32965b');oval(dx-2,dy-5,w-3,w-4,'#74c554');r(dx-5,dy-7,5,2,'#b5df60');r(dx,dy-6,3,2,'#98d75a')}
 g.restore()
}
function fence(x,y,n){
 frame(x,y-9,n*10,5,'#bf7351');
 for(let i=0;i<=n;i++){frame(x+i*10-2,y-13,6,15,'#e9a967');r(x+i*10-1,y-12,4,4,cream)}
}
function flower(x,y){r(x,y,1,4,dark);r(x-2,y+2,2,1,dark);r(x-1,y-1,3,3,pick([red,white,'#fd7bad',gold]));r(x,y,1,1,cream)}
function house([x,y,title,id,mid,hi,lo]){
 g.save();g.translate(x,y);
 oval(2,-1,55,6,'#619c5b');
if(id!==9){
 frame(-45,-48,90,50,'#e09562',ink,2);r(-42,-45,84,41,'#ffdc95');
 for(let j=-44;j<-4;j+=6)r(-41,j,82,1,'#efb779');
 for(let i of [-43,-14,12,40])frame(i,-43,5,43,'#9d4a39');
 frame(-12,-26,25,28,'#8f493d',ink,2);frame(-9,-23,19,21,'#bf6740');
 for(let i=0;i<3;i++)r(-7+i*5,-20,4,9,'#4aa1b8');
 r(5,-9,3,3,gold);frame(-15,-2,31,5,'#a36b56');r(-14,-1,29,1,cream);
 for(let a of [-37,20]){
 frame(a,-27,18,19,'#35557a',ink,2);r(a+2,-24,14,11,'#69cde1');r(a+3,-23,5,2,white);r(a+8,-26,2,16,ink);r(a,-18,18,2,ink);
 frame(a-2,-10,22,5,'#bc6246');
 for(let j=0;j<5;j++)flower(a+j*4,-13);
 }
 frame(25,-70,12,25,'#ae5446');frame(23,-71,16,5,'#813743');
 for(let j=0;j<27;j++){
 let w=38+Math.floor(j*.53);r(-w-2,-62+j,w*2+4,1,ink);r(-w,-62+j,w*2,1,j%6===5?lo:j%6===0?hi:mid);
 if(j%6===1)for(let i=-w+2;i<w-4;i+=7)r(i+(j%2),-62+j,3,2,hi);
 }
 frame(-41,-65,83,6,hi,ink,2);frame(-54,-38,108,6,lo,ink,2);
 for(let i=-45;i<45;i+=10){r(i,-32,10,5,i%20===-5||i%20===15?cream:hi);r(i,-27,10,1,ink)}
 const width=Math.max(50,Math.ceil(title.length*6.8)+8);
 frame(-width/2,-47,width,17,cream,ink,2);frame(-width/2+2,-45,width-4,13,ink,hi);
 label(0,-36,title);
 if(id===2){frame(-21,-76,42,19,ink);for(let a of [-11,11])frame(a-4,-73,9,11,hi);r(-18,-69,14,3,cream);r(-13,-73,3,11,cream);r(9,-70,3,3,white);r(14,-73,3,3,white)}
 if(id===0){frame(-18,-81,36,23,ink,cream,2);label(0,-67,'</>','#82ffbe');r(-4,-59,9,4,ink)}
 if(id===3){frame(-9,-81,18,25,ink,cream,2);r(-5,-77,10,14,hi);r(-1,-61,3,2,white)}
 if(id===10){for(let j=0;j<18;j++)r(-j*2,-80+j,j*4+1,1,j%4===0?lo:hi);oval(0,-67,8,8,ink);oval(0,-67,6,6,cream);r(0,-72,1,6,ink);r(0,-67,4,1,ink)}
}
 if(id===9){
  frame(-43,-72,87,74,'#425370',ink,2);
  frame(-46,-75,93,6,'#b1ced5',ink);
  frame(-29,-81,21,7,'#91a4b0');for(let i=-26;i<-10;i+=3)r(i,-79,1,3,ink);
  for(let j of [-66,-51,-30,-15]){
   for(let i=-38;i<40;i+=13){
    if(j>-40&&Math.abs(i+5)<13)continue;
    frame(i,j,11,12,'#5faeca');r(i+1,j+1,9,2,'#baf5f5');r(i+2,j+4,2,5,'#87d8dd')
   }
  }
  frame(-45,-39,91,7,'#a8bfce');frame(-25,-47,51,17,ink,cream,2);label(0,-36,'OFFICE');
  frame(-12,-25,25,26,'#72bfd3',ink,2);r(0,-24,2,24,ink);r(-5,-12,3,5,cream);r(4,-12,3,5,cream);
  frame(-17,-29,35,6,'#62d2c5');frame(-15,0,31,5,'#d0d7d6');
  for(let i of [-37,36]){oval(i,-9,6,8,dark);oval(i-1,-12,4,5,grass);frame(i-5,-5,11,7,'#be6751')}
  // A reserved bay and a hatchback facing the pier.
  frame(19,3,49,17,'#848397',cream);
  oval(43,16,23,3,'#49445d');
  frame(29,-6,26,13,red,ink,2);frame(26,-3,32,11,red);
  frame(30,-3,23,9,'#65c2da');r(41,-2,2,8,ink);r(32,-2,7,2,white);
  frame(22,5,42,10,red,ink,1);r(23,6,40,2,'#ff9560');r(23,8,5,3,cream);r(60,8,3,3,'#8b2843');
  for(let i of [31,55]){oval(i,14,5,5,ink);oval(i,14,2,2,'#c5d6d3')}
 }
 if(id===11){frame(-15,-75,31,18,cream,ink,2);for(let j=0;j<13;j++){r(-12+j,-73+Math.floor(j*.65),2,2,lo);r(11-j,-73+Math.floor(j*.65),2,2,lo)}}
 if(id===2){
 for(let side of [-1,1]){
 let a=side*29-10;frame(a,-33,21,33,ink);
 frame(a+2,-31,17,6,'#ff5992');frame(a+3,-24,15,12,'#65459a');
 for(let i=0;i<3;i++){r(a+6+i*3,-21,2,3,'#71faff');r(a+6+i*3,-18,2,1,gold)}
 r(a,-12,21,3,'#fc587c');r(a+4,-14,2,3,cream);r(a+14,-13,3,2,gold);
 r(a+3,-7,15,5,'#564478');
 }
 for(let i=0;i<15;i++){if(i>3&&i<11)continue;r(-51+i*7,-37,3,2,i%2?gold:cream)}
 for(let i=0;i<8;i++)for(let j=0;j<2;j++)r(-16+i*4,3+j*3,4,3,(i+j)%2?ink:cream)
 }
 if(id===3){
 for(let j=0;j<19;j++){
 let w=Math.round(Math.sqrt(1-((j-18)/19)**2)*44);
 r(-w,-69+j,2*w,1,ink);r(-w+2,-69+j,2*w-4,1,j%6?'#6edaca':'#28848d');
 for(let i of [-.76,-.4,0,.4,.76])r(i*w,-69+j,2,1,'#32627b')
 }
 for(let i of [-1,1]){let a=i*35;frame(a-11,-31,22,32,'#ace4ce');frame(a-9,-29,18,27,'#368a9a');r(a-7,-26,13,3,'#aff9ec');r(a-7,-21,7,2,cream);r(a,-28,1,25,ink);r(a-8,-12,16,1,ink);oval(a+8,-7,7,7,dark);oval(a+7,-10,6,5,grass);frame(a+3,-4,10,7,'#ef8853')}
 frame(-9,-81,18,25,ink,cream,2);r(-5,-77,10,14,hi);r(-1,-61,3,2,white)
 }
 if(id===10){
 for(let i of [-47,-19,12,40]){
 frame(i,-31,8,32,cream);r(i+5,-29,2,28,'#cd9174');frame(i-2,-33,12,5,cream);frame(i-2,-4,12,5,cream)}
 for(let j=0;j<3;j++)frame(-48-j*2,1+3*j,96+4*j,4,cream,'#7c4e4a');
 for(let i of [-38,32]){r(i,-78,2,17,ink);r(i+2,-78,9,6,mid);r(i+2,-78,9,2,cream)}
 }
 if(id===11){
 for(let i=0;i<10;i++){let a=-50+i*10;frame(a,-29,11,10,i%2?cream:red);r(a+1,-28,9,3,i%2?white:'#ff9474')}
 frame(44,-13,5,18,'#b65e3e');frame(39,-20,16,13,'#3863ae');r(42,-17,10,2,ink);r(51,-22,2,7,red);r(51,-22,7,4,red)
 }
 g.restore()
}
function build(){
 seed=714;g=land.getContext('2d');g.clearRect(0,0,640,440);
 for(let i=0;i<7;i++){
 let a=i*3;frame(45+a,7+a,510-2*a,345-2*a,['#78d3bf','#ffefad','#e79950','#ab5f48','#633d40','#49844c',grass][i],i<2?'#fff4c2':grass,1)
 }
 for(let i=0;i<4200;i++){let x=65+rand()*470,y=28+rand()*300;r(x,y,2,1,pick(['#a9e06a','#65b663','#b7e677']))}
 for(let x of [148,300,452]){r(x-14,126,29,188,sand)}
 for(let y of [172,305])r(75,y-11,451,23,sand);
 for(let x of [218,376])r(x-10,165,21,146,sand);
 for(let j=0;j<1300;j++){let x=68+rand()*462,y=133+rand()*188;if(Math.abs(y-172)<10||Math.abs(y-305)<10||[148,300,452,218,376].some(a=>Math.abs(a-x)<9))r(x,y,2,1,pick(['#e7ae66','#ffe1a0']))}
 for(let x=52;x<553;x+=12){frame(x,334,11,10,'#bb7546','#91543c');r(x+1,334,8,2,'#efa754')}
 for(let x=54;x<553;x+=20)tree(x,45+Math.round(rand()*8),.9);
 for(let y of [48,58]){for(let x=41;x<559;x+=6)r(x,y-4,4,10,'#995a3e');frame(38,y,523,4,'#d9bd96')}
 for(let x of [70,528])for(let y of [92,126,220,257])tree(x,y,.89);
 for(let x of [105,255,405]){fence(x,208,8);for(let j=0;j<18;j++)flower(x+rand()*80,188+rand()*7)}
 for(let x of [226,370])tree(x,133,.85);
 for(let x of [96,245,399]){fence(x,328,5);for(let i=0;i<12;i++)flower(x+rand()*52,318+rand()*6)}
 for(let p of places)house(p);
 for(let x of [218,376])for(let y of [159,275]){frame(x-2,y-23,5,24,ink);frame(x-5,y-29,11,10,gold);r(x-3,y-27,6,5,cream);r(x-6,y-31,13,3,ink);r(x-2,y-33,5,2,ink)}
 for(let j=0;j<12;j++){let y=322+j*6;frame(278,y,85,7,'#d58a50','#844435');r(280,y+1,81,1,'#ffcd83')}
 for(let x of [277,359])for(let y of [330,358,387]){frame(x,y,7,11,'#915139');frame(x-1,y-2,9,6,'#ecb265')}
}
let x=300,y=174,face=1,moving=false,path=[],goal=null,keys=new Set(),wide=false,viewX=0,viewY=0,W,H,time=0,steps=0,found=new Set(),near=null,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(a,b,c)=>Math.min(c,Math.max(b,a));
const free=(u,v)=> (u>=77&&u<=523&&v>=69&&v<=327&&!(v<304&&v>283&&((u>84&&u<129)||(u>318&&u<369)))&&!places.some(([a,b])=>Math.abs(a-u)<48&&v>b-54&&v<b+3)&&!([218,376].some(a=>Math.abs(u-a)<5)&&[159,275].some(b=>Math.abs(v-b)<6))&&!(v>196&&v<212&&[105,255,405].some(a=>u>a-4&&u<a+85))&&!([226,370].some(a=>Math.abs(a-u)<10)&&v>120&&v<138))||(u>284&&u<357&&v>=320&&v<=389);
function walk(u,v,destination){
 const start=Math.round(x/3)+Math.round(y/3)*200,queue=[start],prev=new Int32Array(27000);prev[start]=-1;
 let best=start,min=Infinity;
 for(let i=0;i<queue.length;i++){
 let n=queue[i],a=(n%200)*3,b=Math.floor(n/200)*3,dist=(u-a)**2+(v-b)**2;
 if(dist<min){min=dist;best=n}if(min<5)break;
 for(let k of [1,-1,200,-200,199,-199,201,-201]){
 if(!prev[n+k]&&free(((n+k)%200)*3,Math.floor((n+k)/200)*3)){prev[n+k]=n;queue.push(n+k)}
 }}
 path=[];for(let n=best;n!==start;n=prev[n])path.push([n%200*3,Math.floor(n/200)*3]);
 goal=destination;if(!path.length&&goal)arrive()
}
function arrive(){
 let q=goal;goal=null;
 if(!q)return;
 if(q.length===3){found.add(q);$('#cats span').textContent=found.size+'/3';if(found.size===3)finale()}
 else if(q[3]===10||q[3]===9){
  const school=q[3]===10;
  openPanel(q[3]);
  $('article').insertAdjacentHTML('afterbegin',school?'<small>School</small>':'<small>Office</small>');
  $('article').insertAdjacentHTML('beforeend',school?'<button data-page="23">Student project · Travelo →</button>':'<button data-page="24">Related project · Employee Management System →</button>')
 }else openPanel(20+places.indexOf(q))
}
function size(){
 const scale=wide?Math.min(innerWidth/566,innerHeight/500):Math.min(innerWidth<680?innerWidth/291:innerWidth/540,innerHeight/(innerWidth>innerHeight?450:487));
 W=screen.width=Math.round(innerWidth/scale);H=screen.height=Math.round(innerHeight/scale);ctx.imageSmoothingEnabled=false;
 $('#zoom').textContent=wide?'+':'−'
}
function hit(e){
 let u=e.clientX*W/innerWidth+viewX,v=e.clientY*H/innerHeight+viewY;
 let p=(u>=318&&u<=368&&v>278&&v<=304?places[4]:u>=84&&u<=128&&v>274&&v<=304?places[3]:null)||cats.find(([a,b])=>Math.hypot(a-u,b-5-v)<14)||places.find(([a,b])=>Math.abs(a-u)<53&&v>b-79&&v<b+12);
 return {p,u,v}
}
screen.onclick=e=>{if(celebrate)return;let {p,u,v}=hit(e);if(p){if(paused){goal=p;arrive();return}if(wide)wide=false,size();walk(p[0],p[1]+(p.length===3?2:9),p)}else walk(u,v,null)};
screen.onpointermove=e=>screen.style.cursor=hit(e).p?'pointer':'crosshair';
function interact(){if(near){goal=near;arrive()}else menu()}
function menu(){stop();
 $('article').innerHTML='<small>Harbour Town</small><h2>Town guide</h2>'+[[1,'About Harris'],...projects.map((p,i)=>[20+i,p[0]]),[9,'Experience'],[10,'Education'],[11,'Contact'],[2,'Brassbolt Express • in progress'],[3,'Forma • in progress'],[8,'TenUp • client work']].map(([n,t])=>'<button data-page="'+n+'">'+t+' →</button>').join('')+'<button id="sun">'+['Clock • switch to day','Day • switch to night','Night • use clock'][phase]+'</button><button id="pause">'+(paused?'Resume':'Pause')+' ambient motion</button><p>Tap a building to walk there. On a keyboard, use WASD or the arrows and press E by a door. Press M for this menu.</p>';
 $('#sun').onclick=()=>{phase=(phase+1)%3;dialog.close()};$('#pause').onclick=()=>{paused=!paused;dialog.close()};dialog.showModal();dialog.scrollTop=0
}
function catPanel(){stop();if(found.size===3){reward();return}
 $('article').innerHTML='<small>Side quest • '+found.size+'/3</small><h2>'+(found.size===3?'Harbour cat club':'Find the cats')+'</h2><p>'+(found.size===3?'All three accounted for! The dock cat has decided to follow you around town.':'Three cats are hiding in plain sight. Tap each one or walk up and press E. Look near the west path, Mission Explorer and the pier.')+'</p>';dialog.showModal()
}
$('#menu').onclick=menu;$('#profile').onclick=()=>openPanel(1);$('#cats').onclick=catPanel;$('#hint').onclick=interact;$('#zoom').onclick=()=>{wide=!wide;size()};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function stop(){keys.clear();path=[];goal=null;moving=false}
dialog.addEventListener('beforetoggle',stop);window.onblur=stop;
window.onkeydown=e=>{
 if(celebrate||dialog.open||e.ctrlKey||e.altKey||e.metaKey)return;
 let k=e.key.toLowerCase();if(k==='m')menu();if(k==='e')interact();
 if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){e.preventDefault();path=[];goal=null;keys.add(k)}
};window.onkeyup=e=>keys.delete(e.key.toLowerCase());
function move(dt){
 const down=(a,b)=>+(keys.has(a)||keys.has(b));
 let dx=down('d','arrowright')-down('a','arrowleft'),dy=down('s','arrowdown')-down('w','arrowup'),speed=dt*(path.length?155:85);
 moving=false;
 if(path.length){let [a,b]=path.at(-1);dx=a-x;dy=b-y;if(Math.hypot(dx,dy)<=speed){x=a;y=b;path.pop();moving=true;steps+=speed;if(!path.length)arrive();return}}
 if(dx||dy){let m=speed/Math.hypot(dx,dy);
 face=dx?Math.sign(dx):dy<0?2:0;
 if(free(x+dx*m,y)){x+=dx*m;moving=true}
 if(free(x,y+dy*m)){y+=dy*m;moving=true}
 if(moving)steps+=speed}
}
function train(t){
 let u=Math.round((t*40+210)%760)-100;
 g.save();g.beginPath();g.rect(40,12,520,54);g.clip();
 for(let j=0;j<3;j++){
 let a=u-j*39;frame(a,32,38,23,j===0?red:'#e8a346');frame(a-1,30,40,6,'#494461');r(a+1,45,36,2,cream);
 for(let i=0;i<4;i++)frame(a+3+i*8,37,7,7,'#88d9dc');
 for(let i of [7,29]){oval(a+i,55,5,5,ink);oval(a+i,55,2,2,'#998395')}
 if(!j){frame(a+25,23,6,9,ink);r(a+37,46,2,5,white);
 for(let k=0;k<4;k++){let f=(t*12+k*5)%20;oval(a+28-f,22-f,2+Math.floor(f/5),2+Math.floor(f/7),'#fff9dabb')}}
 }g.restore()
}
function boat(x,y){
 for(let j=0;j<8;j++)r(x-18+j,y+j,36-2*j,1,j<2?cream:'#a84739');
 r(x,y-32,2,33,ink);for(let j=0;j<24;j++){r(x+2,y-30+j,Math.floor(j*.55),1,cream);r(x-Math.floor(j*.65),y-27+j,Math.floor(j*.65),1,j<13?red:cream)}
 r(x,y-33,9,4,red)
}
let last=0,prevHint='';
function playground(t){
 function kid(a,b,shirt,hair){
  sprite(Math.round(a)-5,Math.round(b)-14,['..kkkkkk..','.khhhhhhk.','khhhhhhhhk','khsshhsssk','.ksksskssk','.kssssssk.','..kkkkkk..','.kttttttk.','kskttttksk','kskttttksk','..kbbbbk..','..kbkkbk..','..kk..kk..','.kkk..kkk.'],{k:ink,h:hair,s:'#ffbf85',t:shirt,b:'#40547f'})
 }
 oval(105,302,24,4,'#cb9a61');
 for(let a of [89,120]){
  for(let j=0;j<26;j++){r(a-j*.2,276+j,3,1,ink);r(a+j*.2,276+j,3,1,'#a83b39')}
 }
 frame(86,273,40,5,red);
 const f=Math.sin(t*2.45),s=105+f*7,h=296-3*f*f;
 for(let i of [-6,6])for(let j=0;j<20;j++)r(105+i+f*7*j/19,277+(h-277)*j/19,1,2,ink);
 frame(s-8,h,17,4,gold);kid(s,h,gold,'#7d443b');
 const jump=Math.abs(Math.sin(t*3));oval(171,299,6,2,'#bf9756');kid(171,299-3*jump,'#ed6057','#452b43');
 kid(198,298,'#5aa4de','#c57633');oval(184+7*Math.cos(t*3),296-jump*9,3,3,ink);oval(184+7*Math.cos(t*3),296-jump*9,2,2,white)
}
function passer(t){
 const u=300+182*Math.sin(t*.27),v=311,flip=Math.cos(t*.27)<0;
 oval(u,v,7,2,'#b78b62');
 for(let i of [-4,1])r(u+i,v-3+(i>0?1:-1)*Math.round(Math.sin(t*10)),4,4,ink);
 sprite(u-6,v-20,['....kkkk....','..kkggggkk..','.kggggggggk.','.kgyyyyyyyk.','kggggggggggk','.kkkkkkkkkk.','..kbbhkhhk..','..kbbhkhhk..','..kbbhhhrk..','..kbkkkkk...','..kbyrrryk..','.kkkyryrykk.','.khkyyyykhk.','..kkyyyykk..','..kggggggk..','.kggggggggk.','.kkkkkkkkkk.'],{k:ink,b:'#90483d',g:'#367575',y:gold,h:'#ffc98a',r:red},flip)
}
let audio,master,noise,celebrate=0,phase=0;
function soundState(){
 if(!audio)return;
 const on=$('#sound').getAttribute('aria-pressed')==='true'&&!document.hidden;
 if(on)audio.resume();else audio.suspend()
}
$('#sound').onclick=async()=>{
 if(!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)();
 noise=audio.createBuffer(1,audio.sampleRate*4,audio.sampleRate);
 const samples=noise.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 const wash=audio.createBufferSource(),filter=audio.createBiquadFilter(),lfo=audio.createOscillator(),depth=audio.createGain();
 wash.buffer=noise;wash.loop=true;filter.type='lowpass';filter.frequency.value=830;
 master=audio.createGain();master.gain.value=.058;lfo.frequency.value=.143;depth.gain.value=.032;
 lfo.connect(depth).connect(master.gain);wash.connect(filter).connect(master).connect(audio.destination);wash.start();lfo.start();
 }
 const b=$('#sound'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Sound on':'Sound off';soundState()
};
document.addEventListener('visibilitychange',soundState);
function foot(){
 if(audio?.state!=='running')return;
 const n=audio.createBufferSource(),f=audio.createBiquadFilter(),v=audio.createGain(),t=audio.currentTime;
 n.buffer=noise;f.frequency.value=420+Math.random()*200;v.gain.setValueAtTime(.21,t);v.gain.exponentialRampToValueAtTime(.001,t+.095);
 n.connect(f).connect(v).connect(audio.destination);n.start(t,Math.random());n.stop(t+.1)
}
function dusk(){
 if(phase)return phase===1?0:1;
 const now=new Date(),h=now.getHours()+now.getMinutes()/60;
 return clamp(Math.max((h-17)/2,(8-h)/2),0,1)
}
function ambience(){
 for(let i=0;i<3;i++){
 let a=(time*21+i*15)%720-50,b=82+Math.sin(time*.65+i)*6+i*5;
 for(let d of [-1,1])for(let k=0;k<6;k++){let l=k*Math.sin(time*4+i)*.54;r(a+d*k,b+l+1,2,1,'#486577');r(a+d*k,b+l,2,1,white)}
 }
 let shade=dusk();if(!shade)return;
 g.globalAlpha=shade*.56;r(viewX,viewY,W,H,'#14154a');g.globalAlpha=shade;
 for(let [a,b] of places){
 if(a===300&&b===284){for(let j of [-65,-50])for(let k of [-37,-11,2,28])r(a+k,b+j,9,10,gold);continue}for(let i of [-35,22]){r(a+i,b-25,14,14,'#ffc455');r(a+i+6,b-25,2,14,'#784233');r(a+i,b-19,14,2,'#874336');r(a+i+1,b-24,4,4,cream)}
 r(a-7,b-20,14,9,'#ffbb59');r(a-1,b-20,2,9,ink)
 }
 for(let a of [218,376])for(let b of [159,275]){oval(a,b-24,15,15,'#ffe16c24');oval(a,b-24,9,9,'#ffdf5631');r(a-4,b-28,9,8,'#fff794')}
 g.globalAlpha=1
}
function finale(){
 stop();if(paused){reward();return}celebrate=performance.now()
}
function reward(){
 celebrate=0;stop();$('article').innerHTML='<small>Harbour cat club • 3/3</small><h2>All cats home!</h2><p>The dock cat is following you. Thanks for exploring my work.</p><a href="mailto:harrisbandukda@gmail.com?subject=Developer%20opportunity">Hire me</a><a href="work.html">See my work</a>';dialog.showModal();dialog.scrollTop=0
}
function fireworks(ms){
 const t=(ms-celebrate)/1000;if(t>3.1||paused){reward();return}
 r(viewX,viewY,W,H,'#1510399c');
 for(let j=0;j<5;j++){
 const age=t-j*.42;if(age<0||age>1.3)continue;
 const u=viewX+W*[.32,.68,.48,.22,.75][j],v=viewY+H*(.27+j%3*.11);
 if(age<.26){r(u,v+110-age*420,2,8,cream);continue}
 for(let k=0;k<26;k++){
 let a=k*6.283/26,rad=Math.sqrt(age-.26)*(k%2?48:32);
 r(u+rad*Math.cos(a),v+rad*Math.sin(a)+age*age*10,2,2,[gold,white,'#80ffc4','#ff9275'][j%4])
 }}
}

function loop(ms){
 requestAnimationFrame(loop);if(document.hidden||dialog.open||ms-last<(moving||path.length||keys.size?15:paused?180:48))return;
 let dt=Math.min(.05,(ms-last)/1000);last=ms;
 if(!paused)time+=dt;
 const oldStep=Math.floor(steps/13);if(!celebrate)move(dt);if(Math.floor(steps/13)!==oldStep)foot();
 viewX=Math.round((W>=530?300:clamp(x,35+W/2,565-W/2))-W/2);
 viewY=Math.round((H>=370?200:clamp(y,5+H/2,402-H/2))-H/2);
 g=ctx;g.setTransform(1,0,0,1,-viewX,-viewY);
 r(viewX,viewY,W,H,'#249eb4');r(23,-5,554,377,'#35bcbc');r(34,1,532,360,'#57d3c6');
 for(let i=0;i<W*H/400;i++){
 let a=((i*193)%W)+viewX,b=((i*137+Math.floor(i/5)*21)%H)+viewY;
 if(a>48&&a<551&&b>8&&b<351)continue;
 r(a+Math.sin(i+time)*3,b,6+i%9,1,i%3?'#7be3d5':'#188aa8');r(a+3,b+2,4,1,'#62cdc9')}
 g.drawImage(land,0,0);train(time);
 boat(444+Math.sin(time*.19)*56,388+Math.sin(time*2)*2);
 boat(169+Math.sin(time*.13)*59,381+Math.sin(time*1.7)*2);
 for(let i=0;i<36;i++){let a=51+i*14;r(a,353+Math.sin(time*2+i)*2,8,1,'#adf2de')}
 for(let j=0;j<6;j++){
 if(j===3||j===4)continue;const [a,b]=places[j];g.save();g.translate(a+25,b+9);g.scale(.78,.78);
 hero(0,0,-1,0);r(-6,-23,12,4,places[j][5]);r(-8,-20,15,2,places[j][4]);g.restore()
 }
 for(let [a,b] of places){
 if(b===284&&a!==452)continue;for(let i=0;i<3;i++){let f=(time*8+i*7+a)%21;oval(a+31+Math.sin(f/5)*3,b-74-f,2+Math.floor(f/7),2,'#ffffe399')}
 }
 playground(time);passer(time);
 for(let c of cats){if(found.size===3&&c===cats[2])continue;cat(c[0],c[1],c[2],c[0]>400);if(found.has(c))label(c[0],c[1]-14,'+',red)}
 if(path.length){const [a,b]=path[0];oval(a,b,5,2,white);oval(a,b,3,1,sand)}
 oval(x,y,8,3,'#653a344d');
 if(found.size===3)cat(x+(face===-1?16:-16),y+3+Math.sin(time*4),cats[2][2],face===-1);
 hero(Math.round(x),Math.round(y),face,moving?Math.floor(steps/5)%4:0);
 if(!moving){let h=y-32+Math.sin(time*3)*1.5;for(let i=0;i<5;i++){r(x-5+i,h+i,11-i*2,1,ink);if(i>0&&i<4)r(x-4+i,h+i,9-i*2,1,gold)}}
 near=cats.find(c=>!found.has(c)&&Math.hypot(x-c[0],y-c[1])<17)||places.find(([a,b])=>Math.abs(x-a)<24&&y>=b&&y<b+23);
 ambience();if(celebrate)fireworks(ms);
 const hint=near?(near.length===3?'Pet cat':'Enter '+near[2]):(innerWidth<750?'Tap a building':'Click a building  •  WASD to walk');
 if(hint!==prevHint){$('#hint').textContent=hint;prevHint=hint}
}
g=$('#face').getContext('2d');hero(12,26,1,0);g=$('#kitty').getContext('2d');cat(10,15,gold);
window.onresize=size;size();build();document.fonts.load('8px pixel').then(build).catch(()=>{}).finally(()=>requestAnimationFrame(()=>{$('#loading')?.remove();performance.mark('harbour-ready')}));
requestAnimationFrame(loop);
