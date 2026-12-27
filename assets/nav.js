;(()=>{
const close=e=>document.querySelectorAll('.ufdrop details[open]').forEach(d=>{
 if(e.key==='Escape'){d.open=false;d.querySelector('summary').focus()}
 else if(!d.contains(e.target)||e.target.closest('a'))d.open=false;
});
document.addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close(e)});
})();
