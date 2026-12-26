
document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('[data-menu-btn]'),m=document.querySelector('.menu');
  if(b&&m)b.addEventListener('click',()=>m.classList.toggle('aberto'));
  document.querySelectorAll('[data-ano]').forEach(e=>e.textContent=new Date().getFullYear());
  const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  const topo=document.createElement('button');topo.id='topo';topo.textContent='↑';topo.setAttribute('aria-label','Voltar ao topo');document.body.appendChild(topo);
  topo.onclick=()=>scrollTo({top:0,behavior:'smooth'});
  addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';topo.style.display=h.scrollTop>500?'block':'none'});
  const art=document.querySelector('article:not(.card)');
  const pagina=location.pathname.replace(/\.html$/,'');
  if(art&&!pagina.endsWith('/sobre')&&pagina!=='/'&&!pagina.endsWith('/index')){
    const s=document.createElement('div');s.className='share';
    s.innerHTML='<a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href)+'">Compartilhar no WhatsApp</a><a class="fb" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href)+'">Compartilhar no Facebook</a><a class="copy" href="#" id="copiar">Copiar link</a>';
    art.appendChild(s);
    s.querySelector('#copiar').onclick=e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(location.href);e.target.textContent='Link copiado ✓'};
  }
});

document.addEventListener('DOMContentLoaded',()=>{
  if(localStorage.getItem('tema')==='claro')document.body.classList.add('claro');
  const t=document.getElementById('tema');
  if(t)t.onclick=()=>{document.body.classList.toggle('claro');localStorage.setItem('tema',document.body.classList.contains('claro')?'claro':'escuro')};
  const art=document.querySelector('article:not(.card)');
  if(art){
    const hs=[...art.querySelectorAll('h2')];
    if(hs.length>1){const toc=document.createElement('div');toc.className='toc';toc.innerHTML='<strong>Neste artigo</strong>'+hs.map((h,i)=>{h.id='sec-'+i;return '<a href="#sec-'+i+'">'+h.textContent+'</a>'}).join('');const cover=art.querySelector('img.cover');cover?cover.after(toc):art.prepend(toc);}
    const ft=document.createElement('div');ft.className='font-tools';ft.innerHTML='<button id="fmenos">A-</button><button id="fmais">A+</button>';
    const h1=art.querySelector('h1');if(h1)h1.after(ft);
    let fs=17;const apply=()=>art.style.fontSize=fs+'px';
    ft.querySelector('#fmais').onclick=()=>{fs=Math.min(21,fs+1);apply()};
    ft.querySelector('#fmenos').onclick=()=>{fs=Math.max(15,fs-1);apply()};
  }
});
