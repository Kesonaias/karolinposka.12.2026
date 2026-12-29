const ds=[...document.querySelectorAll('dialog')];
function show(){
  const d=ds.find(x=>'#'+x.id===location.hash);
  ds.forEach(x=>{if(x!==d&&x.open)x.close()});
  if(d&&!d.open){d.showModal();d.scrollTop=0}
  document.body.style.overflow=d?'hidden':'';
}
function shut(){history.pushState('',document.title,location.pathname+location.search);show()}
ds.forEach((d,i)=>{
  d.addEventListener('cancel',e=>{e.preventDefault();shut()});
  d.querySelector('.x').onclick=shut;
  d.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{location.replace('#'+ds[(i+ds.length+Number(b.dataset.go))%ds.length].id)});
});
addEventListener('hashchange',show);addEventListener('popstate',show);show();
// stop videos when a pop-up closes
ds.forEach(d=>d.addEventListener('close',()=>{
  d.querySelectorAll('iframe').forEach(f=>f.src=f.src);
  d.querySelectorAll('video').forEach(v=>v.pause());
}));
