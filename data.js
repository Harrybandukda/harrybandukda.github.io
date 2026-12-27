const $=s=>document.querySelector(s), git='https://github.com/Harrybandukda/', pdf='assets/pdf/';
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗︎</a>`;
const mail='mailto:harrisbandukda@gmail.com';
const intro='I build web applications, Android apps and browser games. My work ranges from matching recipes to dietary restrictions in KOME to finding a walkable route through this town with a single tap.';
const chapters={
1:['Profile','Full-stack developer','Harris Bandukda',`<p>${intro}</p><p>I also lead a customer support team. When I design a feature, I think about the question a customer would ask if it failed, and what the interface could tell them before they had to ask.</p>${link('work.html','Selected work')}${link(pdf+'harrybandukda-resume.pdf','Résumé')}`],
3:['Forma','Mobile development · In progress','Forma',`<p>Forma lets people compare an estimated maintenance intake with their own weight trend over time.</p><p>I separated the calculation logic from the React Native screens so the guided and custom trials can use the same rules. The daily check-in asks for intake and weight. The review screen puts those entries in the context of the full trial.</p>`],
9:['Experience','Professional experience','Experience',`<h3>Fusion BPO · Team Lead</h3><small>November 2022 – Present</small><p>I plan customer service projects across departments, set milestones and assign resources. I coach agents on recurring support issues and work with other team leads to improve how cases move between teams.</p>
<h3>Fusion BPO · Customer Service Agent</h3><small>October 2019 – September 2022</small><p>I investigated product and service issues, explained resolutions to customers and documented recurring problems for the team. I later moved into team leadership.</p>
<h3>TenUp · Junior dApp Developer</h3><small>October 2019 – April 2020 · Contract</small><p>I worked with senior developers on a virtual mining interface and smart contracts that automated transactions. I also helped extend the application to additional blockchain networks.</p>`],
10:['Education','Academic background','Education',`<h3>George Brown College</h3><small>Toronto · 2021–2025</small><p>Ontario College Advanced Diploma in Computer Programming and Analysis</p><p>For KOME, my capstone team’s meal planner, I focused on how dietary restrictions should influence recipe recommendations.</p><p><strong>Dean’s Honour List</strong><br>Winter 2023, Winter 2024 and Fall 2024</p><h3>Concordia University</h3><small>Montréal · 2017–2020</small><p>Commerce coursework in accounting and marketing before I moved into software development.</p>`],
11:['Contact','Contact','Work with me',`<p>I’m interested in full-stack development roles where I can work on both the API and the interface people use every day.</p>${link(mail,'harrisbandukda@gmail.com')}${link(git,'GitHub')}<h3>Application materials</h3>${link(pdf+'harrybandukda-resume.pdf','Résumé')}${link(pdf+'harrybandukda-coverletter.pdf','Cover letter')}`]
};
const projects=[
 ['Brassbolt Express','brassbolt-express'],
 ['KOME','KOME-Meal-Planning-App','assets/images/kome.png','Recommendation logic · Team capstone','React · Next.js · Node.js · Express · PostgreSQL','A recipe can match someone’s tastes and still conflict with a dietary restriction.','I worked on the recommendation logic that accounts for those restrictions when suggesting meals. My teammates and I connected recipe selection to a seven-day calendar and a shopping list.','Mina','I plan a week of meals for the harbour crew.','Pick a dietary preference to see how the menu changes.'],
 ['Flavourly','Android-Recipe-App','assets/images/Flavorly.png','Android development · Team project','Java · Android · Retrofit · Spoonacular API','Flavourly takes a cook from an ingredient search to a recipe they can follow without leaving the app.','I helped build the discovery and recipe detail screens. We used Retrofit to retrieve recipe data and presented ingredients, nutrition and instructions together in the Android interface.','Pip','I’ve got tomatoes and lemons in the pantry.','Choose one and I’ll pull up a recipe.'],
 ['SpaceX Mission Explorer','SpaceX-Mission-Explorer','missions.png','Frontend engineering · Data exploration','Angular · TypeScript · RxJS · Angular Material','A visitor who remembers a rocket and a year can find a launch without knowing its mission name.','I built an Angular service that retrieves launches by year or flight number. The interface applies text search to the selected year’s results, then opens the full record for a flight.','Nova','I keep the launch archive at the end of the pier.','Start with a year, then narrow the list by rocket.','https://101451857-lab-test2-comp3133.vercel.app/']
];
// Set the public store URL here when the game launches.
const brassboltDownloadURL='';
function card(i,resident=false){
 if(i===0)return (resident?'<div class="speech"><small>Finn • Station master</small>The pass is blocked and the train can’t stop.<br>Hit the TNT to clear a whole row.</div>':'')+
 '<h2>Brassbolt Express</h2><p><strong>Game design and development · '+(brassboltDownloadURL?'Released':'In development')+'</strong></p>'+
 '<div class="shots"><img src="track.webp" alt="Level 2, with obstacles and a double blast on the alpine railway"><img src="garage.webp" alt="Winter home screen with the train garage, upgrades and level selection"></div>'+
 '<p>Players fire from a moving train to clear three tracks. One collision ends the run, so each shot is a choice between the closest threat and a chain reaction farther ahead.</p>'+
 '<p>I designed the combat feedback around what players can read at speed. A glow marks armour, damage percentages appear only on tougher obstacles, and a flame signals a double blast.</p>'+
 (brassboltDownloadURL?link(brassboltDownloadURL,'Download game'):'<button class="coming" disabled>Download game · Coming soon</button>');

 const [title,repo,img,role,tech,problem,result,name,line1,line2,url]=projects[i];
 return (resident?'<div class="speech"><small>'+name+' • Harbour Town</small>'+line1+'<br>'+line2+'</div>':'')+'<h2>'+title+'</h2><img loading="lazy" src="'+img+'" alt="'+title+' interface"><p><strong>'+role+'</strong></p><p>'+problem+'</p><p>'+result+'</p><p class="tech">'+tech+'</p>'+(url?link(url,'Live demo'):'<button data-demo="'+i+'">Interactive sample</button>')+link(git+repo,'Source code')+'<div class="sandbox"></div>';
}
document.addEventListener('click',e=>{
 const i=Number(e.target.dataset.demo);if(!i)return;
 const box=e.target.parentElement.querySelector('.sandbox');
 if(box.innerHTML){box.replaceChildren();return}
 const choices=i===1?['All meals','Vegetarian','Dairy-free']:['All recipes','Tomato','Lemon'];
 const values=i===1?['Paneer bowl · Chicken wrap · Lentil soup','Paneer bowl · Lentil soup','Chicken wrap · Lentil soup']:['Tomato pasta · Lemon rice','Tomato pasta — Simmer tomatoes with basil and toss with cooked pasta.','Lemon rice — Fold lemon zest and chopped parsley into warm rice.'];
 box.innerHTML='<small>Interactive sample · Illustrative data</small><label>'+(i===1?'Dietary preference':'Ingredient')+' <select>'+choices.map(x=>'<option>'+x+'</option>').join('')+'</select></label><p aria-live="polite"></p>';
 const input=box.querySelector('select');input.onchange=()=>box.querySelector('p').textContent=values[input.selectedIndex];input.onchange();input.focus();box.scrollIntoView({block:'nearest'})
});
