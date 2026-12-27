const $=s=>document.querySelector(s), git='https://github.com/Harrybandukda/', pdf='assets/pdf/';
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗︎</a>`;
const chapters=[
 ['Cover'],
 ['About me','Introduction','Harris Bandukda',`<p>I’m a developer based in North York, Toronto. I build apps, design game worlds and work on the small details that make an interface feel right.</p>
 <p>My path through customer support, team leadership and software development taught me to start with the person using the product.</p>
 <h3>Tools I use</h3><p>JavaScript, React, Next.js, Node.js, Python, Java, C, C++, C# and SQL.</p>`],
 ['Game design','Game design · In development','Brassbolt Express',`<p>A train barrels toward a blocked crossing. You have seconds to clear the track. How much information can you read at that speed?</p>
 <p>I designed the obstacles, armour effects and damage indicators around that question. A glow marks armour, while a percentage shows how much damage a tougher obstacle can still take.</p><h3>Design focus</h3><p>Silhouettes, timing and visual feedback.</p>`],
 ['App design','App design · In development','Forma',`<p>What does a maintenance calorie estimate look like after a few weeks of real data?</p>
 <p>I’m building a mobile app that turns that question into a simple trial. Choose a target, record intake and weight, then review the trend.</p><h3>Design focus</h3><p>Clear charts, guided onboarding and a daily check-in that takes seconds.</p>`],
 ['Kome','Capstone · Meal planning','Kome',`<p>I built a meal planner that connects dietary preferences to a week of meals. Each recipe lists ingredients, cookware and instructions. A shopping list brings everything together.</p><p>Next.js, React Native and a custom recipe database.</p>${link(git+'Capstone-COMP3078-WebApp','Source code')}${link(pdf+'T105_Project Summary.pdf','Project summary')}${link(pdf+'T105_Project Plan.pdf','Plan')}${link(pdf+'T105_Project Vision.pdf','Vision')}${link(pdf+'T105_Requirements Analysis and Design.pdf','Requirements')}${link(pdf+'T105_ProjectReport2.pdf','Report')}`,'kome'],
 ['Flavourly','Android · Prototype','Flavourly',`<p>A recipe discovery app built around the moment you decide what to cook.</p><p>I connected real-time search and custom filters to the Spoonacular API. Each result opens into ingredients, nutrition and step-by-step directions.</p>${link(git+'Android-Recipe-App','Source code')}`,'Flavorly'],
 ['Travelo','Travel · Booking','Travelo',`<p>Flights, rental cars and hotels in one booking flow.</p><p>I designed search and filtering around the choices travellers make before reserving a trip, so they can narrow the options and move straight to booking.</p>${link(git+'Travelo-App','Source code')}`,'Travelo App'],
 ['Employee management','Full-stack · Web','Employee Management System',`<p>I built the interface in React and Material UI and connected it to a REST API using Node.js and Express.</p><p>MongoDB schema validation keeps employee records consistent. Docker Compose packages the services for deployment.</p>${link(git+'Employee-Management-System','Source code')}`,'Emp-management-system'],
 ['TenUp','Blockchain · Web3','TenUp dApp',`<p>I worked on a virtual mining interface, automated transactions with smart contracts and helped extend support across blockchain networks.</p><p>My other blockchain work includes developing a token for the Binance ecosystem that an investor acquired during seed funding.</p>${link('https://dapp.tenup.io/wallet','TenUp wallet')}`,'Tenup dApp'],
 ['Experience','Work history','Experience',`<h3>Fusion BPO · Team Lead / Manager</h3><p>Nov 2022 – Present<br>I plan projects, coach agents and coordinate service improvements across departments.</p>
 <h3>Fusion BPO · Customer Service Agent</h3><p>Oct 2019 – Sep 2022<br>I resolved product and service issues, collected feedback and helped retain customers.</p>
 <h3>TenUp · Junior dApp Developer</h3><p>Oct 2019 – Apr 2020<br>Six-month contract building smart contracts and improving decentralized app interfaces.</p>
 <h3>Adonis Griffintown · Cashier</h3><p>Mar 2017 – Sep 2019<br>I helped customers, enrolled loyalty members and used just-in-time stocking to manage shortages.</p>`],
 ['Education','Studies & honours','Education',`<h3>George Brown College · 2021–2025</h3><p>Computer Programming and Analysis</p>
 <p>My coursework included a Python expense tracker, a PHP and MySQL learning platform, an ASP.NET MVC project manager, a Java flight management tool and a Windows Forms point-of-sale system. I also built a Java board game with an AI opponent.</p>
 <h3>Dean’s Honour List</h3>${['Winter 2023','Winter 2024','Fall 2024'].map((t,i)=>link(pdf+'deans-'+(2023+i)+'.pdf',t)).join('')}
 <h3>Concordia University · 2017–2020</h3><p>Commerce studies in accounting and marketing. I explored sales, communication and financial management before switching to programming.</p>`],
 ['Contact','Contact','Let’s work together.',`<p>Have a project in mind or a role you’d like to discuss? Send me a note.</p>${link('mailto:harrisbandukda@gmail.com','harrisbandukda@gmail.com')}<h3>Documents</h3>${link(pdf+'harrybandukda-resume.pdf','Résumé')}${link(pdf+'harrybandukda-coverletter.pdf','Cover letter')}<h3>Elsewhere</h3>${link(git,'GitHub')}${link('https://www.instagram.com/harrybandukda','Instagram')}<p>North York, Ontario · Canada</p>`]
];
const gold='#efcb86';
function landscape(n){
 let seed=728+n,rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const many=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
 const pine=(x,y,h,c)=>`<path fill="${c}" transform="translate(${x} ${y}) scale(${h/100})" d="M0 -100L-9 -68 -5 -70 -15 -49 -8 -51 -20 -29 -11 -32 -26 -6 -2 -10 -2 0 2 0 2 -10 26 -6 11 -32 20 -29 8 -51 15 -49 5 -70 9 -68Z"/>`;
 const star=(x,y,s)=>`<path fill="${gold}" transform="translate(${x} ${y}) scale(${s})" d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10"/>`;
 const ridge=(y,c,a)=>`<path fill="${c}" stroke="#e3c487" stroke-width=".7" d="M0 680 ${many(101,i=>'L'+5*i+' '+(y+a*(Math.sin(i*.12+n)+Math.sin(i*.26)*.42)+rand()*8))}V680Z"/>`;
 return `<svg aria-hidden="true" viewBox="0 0 500 678" preserveAspectRatio="none">
 ${many(65,()=>star(rand()*490,rand()*(n?420:155)+(n?0:330),rand()*.5))}
 <g fill="none" stroke="${gold}" opacity=".7"><circle cx="262" cy="458" r="108"/><circle cx="262" cy="458" r="99" stroke-dasharray="1 5"/>
 ${many(51,i=>`<path transform="rotate(${i*3.6} 262 458)" d="M178 458h-${i%5?10:26}"/>`)}</g>
 <circle cx="262" cy="458" r="77" fill="#ffb36b"/><circle cx="262" cy="456" r="74" fill="#ffce83"/>
 ${many(12,i=>`<path stroke="#ed9753" stroke-width="${i*.3}" d="M194 ${430+i*6}h136"/>`)}
 ${ridge(463,'#cb8957',20)}
 <path fill="#517b77" d="M0 492L99 428 140 443 191 396 232 441 250 436 305 471 366 406 429 454 460 418 500 452V678H0Z"/>
 <path fill="#f5ce8d" d="M99 428l41 15 51-47 -18 35 17-14 -6 16 12-8 17 14 -22-43 41 45 18-5 55 35 -50-21 -23 10 -41-19 -35 27ZM366 406l-34 53 32-23 17 10 -8-18 56 26Z"/>
 ${ridge(496,'#23555a',22)}
 <path fill="#dbb16e" d="M0 501H500V678H0Z"/>
 ${many(86,()=>`<path stroke="#346365" d="M${rand()*500} ${501+rand()*120}h${20+rand()*80}"/>`)}
 ${[0,1].map(j=>`<g transform="${j?'translate(500 14) scale(-1 1)':''}"><path fill="#0b3239" d="M0 481L230 540 106 551 220 570 0 611Z"/>${many(60,i=>pine(i*3.6,490+i*.86,rand()*(75-i)+15,'#0b3239'))}</g>`).join('')}
 <path fill="#071f29" d="M0 543Q147 562 301 604L500 544V680H0Z"/>
 ${many(45,()=>{let x=rand()*500;return pine(x,614,25+rand()*Math.pow(Math.abs(x-256)/250,2)*205,'#071f29')})}
 ${n?'':`<g stroke="${gold}" fill="none"><rect x="53" y="20" width="427" height="636" rx="3"/><path d="M59 68V26H101M432 26H474V68M59 608V650H101M432 650H474V608M164 54H241M289 54H366M194 625H244M286 625H336"/><circle cx="265" cy="54" r="13"/><path d="M12 52h18m-18 6h18M12 617h18m-18 6h18"/></g>${star(265,54,2)}${star(265,625,1.5)}`}</svg>`;
}
const cover=`<div class="cover">${landscape(0)}<small>Selected works</small><h1>Harris<br><em>Bandukda</em></h1><div class="tag">Games &nbsp; ✦ &nbsp; Art &nbsp; ✦ &nbsp; Apps</div></div>`;
function illustration(n){
 const photo=chapters[n][4];
 const model=n===2?`<svg viewBox="0 0 500 678"><g transform="translate(0 48)" fill="#0b2026" stroke="#eabc73" stroke-width="2">
 <path d="M-5 396H505V505H460V464Q412 378 364 464V524H337V464Q289 378 241 464V524H214V464Q166 378 118 464V524H91V464Q43 378 -5 464Z"/>
 <g class="train"><path d="M70 380v-54h116v54zm131 0v-87h68v30h96v57zm-8-87v-10h83v10zm129 30l-6-35h33l-6 35z"/><path fill="#ffa654" d="M215 305h37v29h-37zM85 338h87v20H85z"/>${[93,162,228,268,308,348].map(x=>`<circle cx="${x}" cy="380" r="15"/>`).join('')}<path d="M228 380h120"/></g></g></svg>`:n===3?`<svg viewBox="0 0 500 678"><g transform="rotate(9 250 340)"><rect x="150" y="126" width="200" height="408" rx="32" fill="#132827" stroke="#f6d89c" stroke-width="5"/><rect x="219" y="140" width="62" height="12" rx="6"/><text x="177" y="203" fill="white" font-family="Arial" font-size="31">Forma</text><circle cx="250" cy="301" r="60" fill="none" stroke="#365054" stroke-width="12"/><circle cx="250" cy="301" r="60" fill="none" stroke="#a5edc7" stroke-width="12" stroke-dasharray="305 400" stroke-linecap="round"/><text x="250" y="307" text-anchor="middle" font-size="25" fill="white">1,900</text><path d="M170 446l25 -11 20 4 20 -18 30 7 32 -22 30 7" fill="none" stroke="#a5edc7" stroke-width="4"/><rect x="177" y="475" width="146" height="31" rx="15" fill="#a5edc7"/><text x="250" y="496" text-anchor="middle">Check in</text></g></svg>`:'';
 return `<div class="art">${landscape(n)}<strong>Plate ${String(n).padStart(2,'0')}</strong>${photo?`<img src="assets/images/${photo}.png" alt="${chapters[n][0]} interface">`:model}</div>`;
}
function sides(n){
 if(!n)return ['',cover];
 const [name,section,title,body]=chapters[n],art=illustration(n);
 return [`<div class="page left">${art}</div>`,`<article class="page"><div class="copy ${n===9||n===10?'compact':''}"><small>${section}</small><h2>${title}</h2><div class="mini">${art}</div>${body}</div><span class="folio">${n} / ${chapters.length-1}</span></article>`];
}
const volume=$('#volume'),base=$('#base'),turn=$('#turn'),dlg=$('dialog'),last=chapters.length-1;
let current=0,busy=false;
function show(n,parts){
 current=n;volume.classList.toggle('closed',!n);base.innerHTML=parts.join('');turn.replaceChildren();
 $('#prev').disabled=!n;
 $('#nextLabel').textContent=!n?'Open book':n===last?'Back to cover':n===6?'Employee system':chapters[n+1][0];
 $('#next').textContent=n===last?'↺':'→';
 $('#progress').innerHTML=chapters.map((_,i)=>`<b class="${i===n?'active':''}"></b>`).join('');
 $('#notice').textContent=chapters[n][0];
}
async function go(n){
 if(busy||n===current||n<0||n>last)return;
 const parts=sides(n);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){show(n,parts);return}
 busy=true;
 const forward=n>current,mobile=matchMedia('(max-aspect-ratio:1/1)').matches;
 const from=sides(current),[before,after]=forward?[from,parts]:[parts,from];
 const opt={duration:760,easing:'cubic-bezier(.3,.05,.18,1)',direction:forward?'normal':'reverse'};
 base.innerHTML=(mobile?'':before[0])+after[1];
 turn.innerHTML=before[1]+(mobile?'':after[0]);
 if(!mobile)turn.lastChild.classList.add('back');
 const start=getComputedStyle(volume).transform;
 volume.classList.toggle('closed',!n);
 const end=getComputedStyle(volume).transform;
 const animations=[volume.animate([{transform:start},{transform:end}],{...opt,direction:'normal'}),
 turn.animate([0,45,90,135,180].map((d,i)=>({transform:`perspective(1750px) rotateY(-${d}deg) skewY(${[0,-2,-4,-2,0][i]}deg)`})),opt)];
 for(const child of turn.children)animations.push(child.animate([{filter:'brightness(1)'},{filter:'brightness(.62)'},{filter:'brightness(1)'}],opt));
 await Promise.allSettled(animations.map(a=>a.finished));show(n,parts);busy=false;
}
$('nav').innerHTML=chapters.map(([t],i)=>`<button data-n="${i}">${String(i).padStart(2,'0')}　 ${t}</button>`).join('');
$('nav').onclick=e=>{if(e.target.matches('button')){dlg.close();go(+e.target.dataset.n)}};
$('#menu').onclick=()=>dlg.showModal();$('#closeMenu').onclick=()=>dlg.close();
$('#home').onclick=()=>go(0);
$('#prev').onclick=()=>go(current-1);
$('#nextLabel').onclick=$('#next').onclick=()=>go(current===last?0:current+1);
base.onclick=e=>{if(!current)go(1);else if(e.target.closest('.left'))go(current-1)};
onkeydown=e=>{if(dlg.open||e.metaKey||e.ctrlKey)return;
 if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(e.key)){
 e.preventDefault();go(e.key==='Home'?0:e.key==='End'?last:current+(['ArrowRight','PageDown'].includes(e.key)?1:-1))}};
function reading(el,d){
 const c=el.closest('.copy');return c&&(d>0?c.scrollHeight-c.clientHeight-c.scrollTop>2:c.scrollTop>2);
}
let time=0,sum=0,touch;
addEventListener('wheel',e=>{
 if(dlg.open||e.ctrlKey||reading(e.target,e.deltaY))return;
 const now=performance.now();if(now-time>170)sum=0;time=now;
 if(!busy&&Math.abs(sum+=e.deltaY*(e.deltaMode?22:1))>38){go(current+Math.sign(sum));sum=0}
},{passive:true});
addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
addEventListener('touchend',e=>{
 if(!touch||dlg.open||e.target.closest('header,footer,dialog'))return;
 const dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;
 touch=null;const horizontal=Math.abs(dx)>Math.abs(dy),d=horizontal?dx:dy;
 if(Math.abs(d)>48&&(horizontal||!e.target.closest('.copy')||e.target.closest('.copy').scrollHeight<=e.target.closest('.copy').clientHeight))go(current+Math.sign(d));
});
show(0,sides(0));
