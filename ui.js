const sections={Games:2,Apps:3,Projects:0,Experience:9,Education:10,Contact:11};
const dialog=$('dialog');
function openPanel(n){
 const [,label,title,body,img]=chapters[n];
 $('article').innerHTML=n?`<small>${label}</small><h2>${title}</h2>${img?`<img alt="${title}" src="assets/images/${img}.png">`:''}${body}${n>=4&&n<=8?'<button data-page="0">← All projects</button>':n===3?'<button data-page="5">Explore Flavourly →</button>':''}`:`<small>SELECTED WORK</small><h2>Projects</h2>${chapters.slice(2,9).map(([name],i)=>`<button data-page="${i+2}">${i===0?'Brassbolt Express':i===1?'Forma':name}　⟶</button>`).join('')}`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
$('article').onclick=e=>{if(e.target.dataset.page)openPanel(+e.target.dataset.page)};
$('#exit').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('#about').onclick=()=>openPanel(1);
for(const [name,n] of Object.entries(sections)){
 const b=document.createElement('button');b.textContent=name;b.onclick=()=>openPanel(n);$('nav').append(b);
}
setTimeout(()=>{if(!$('#loading').hidden){$('#loading').hidden=true;$('.tools').querySelectorAll('button').forEach(b=>b.hidden=true)}},4500);
