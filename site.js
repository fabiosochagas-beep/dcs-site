{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menu do celular
const H=$('header'),M=$('#menu'),abre=v=>{H.classList.toggle('ab',v);M.setAttribute('aria-expanded',v);M.textContent=v?'Fechar':'Menu'};
M.onclick=()=>abre(!H.classList.contains('ab'));H.addEventListener('click',e=>e.target.closest('nav a')&&abre(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('ab')){abre(false);M.focus()}});
// ilha de edição: o cursor percorre os trabalhos, 6 segundos cada
const I=$('.ilha');if(I){const r=$('input',I),q=$$('.mon a',I),c=$$('.cl div',I),b=$('.ctl button',I),o=$('output',I),n=q.length,fim=n*6;let t=0,roda=!calmo,ant=0,cur=-1,vis=true;
const pinta=()=>{const k=Math.min(n-1,Math.floor(t/6));if(k!==cur){cur=k;q.forEach((e,i)=>e.classList.toggle('on',i===k));c.forEach((e,i)=>e.classList.toggle('on',i===k));r.setAttribute('aria-valuetext',$('b',q[k]).textContent)}
$('.ag',I).style.left=t/fim*100+'%';r.value=t;const z=v=>String(Math.floor(v)).padStart(2,'0');o.textContent=`00:00:${z(t)}:${z(t%1*24)}`};
const bot=()=>b.textContent=roda?'Pausar':'Rodar';const quadro=a=>{if(roda&&vis&&!document.hidden){t+=Math.min(.1,(a-ant)/1000);if(t>=fim)t=0;pinta()}ant=a;requestAnimationFrame(quadro)};
r.oninput=()=>{roda=false;t=Math.min(+r.value,fim-.01);bot();pinta()};b.onclick=()=>{roda=!roda;bot()};new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(I);bot();pinta();requestAnimationFrame(quadro)}
// filtro dos trabalhos
$$('.fl button').forEach(b=>b.onclick=()=>{const f=b.dataset.c,g=$('.gr[data-lista]');$$('.fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));f?g.dataset.f=f:delete g.dataset.f;$$('li',g).forEach(l=>l.hidden=!!f&&l.dataset.c!==f)});
// cenas do app só rodam quando aparecem
if(!calmo){const v=new IntersectionObserver(l=>l.forEach(({target:e,isIntersecting:i})=>i?e.play().catch(()=>{}):e.pause()),{threshold:.3});$$('.ce video').forEach(e=>v.observe(e))}
// trailer dentro do site; fora do endereço oficial o link abre o YouTube
const D=$('dialog');if(D&&/(^|\.)dcsaudiovisual\.com\.br$|^localhost$/.test(location.hostname)){const fr=$('div',D);document.addEventListener('click',e=>{const a=e.target.closest('[data-yt]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0`;f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;f.title=a.dataset.t;f.referrerPolicy='strict-origin-when-cross-origin';fr.replaceChildren(f);$('a',D).href=a.href;D.showModal()});$('button',D).onclick=()=>D.close();D.onclose=()=>fr.replaceChildren()}
// contato: monta o e-mail pronto no aplicativo de quem escreve
const F=$('form');if(F)F.onsubmit=e=>{e.preventDefault();const d=new FormData(F),x=k=>(d.get(k)||'').trim();const txt=`Nome: ${x('nome')}\nE-mail: ${x('email')}\nTelefone: ${x('fone')||'não informado'}\nProjeto: ${x('tipo')}\n\n${x('msg')}`;location.href=`mailto:${F.dataset.m}?subject=${encodeURIComponent('Contato pelo site: '+x('nome'))}&body=${encodeURIComponent(txt)}`;$('[role=status]',F).textContent='Seu aplicativo de e-mail vai abrir com a mensagem pronta. É só enviar.'}}
