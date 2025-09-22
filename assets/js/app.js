const byId = id => document.getElementById(id);
const contentEl = byId('content');
const sidebarEl = byId('sidebar');
const searchEl = byId('search');
byId('year').textContent = new Date().getFullYear();

const state = { manifest: {categories: []} };

async function loadManifest() {
  const res = await fetch('manifest.json', {cache:'no-store'});
  state.manifest = res.ok ? await res.json() : {categories: []};
  renderSidebar();
  route();
}
function renderSidebar(){
  sidebarEl.innerHTML = '';
  const h3 = document.createElement('h3'); h3.textContent='Topics'; sidebarEl.appendChild(h3);
  const ul = document.createElement('ul'); ul.className='tree';
  state.manifest.categories.forEach(cat=>{
    const li=document.createElement('li'); li.className='cat';
    const btn=document.createElement('button'); btn.innerHTML=`<span>▾</span><strong>${cat.title}</strong><span class="badge">${(cat.items||[]).length}</span>`;
    const entries=document.createElement('div'); entries.className='entries';
    (cat.items||[]).forEach(item=>{
      const a=document.createElement('a'); a.href=`#/${encodeURIComponent(item.path)}`; a.textContent=item.title; a.dataset.path=item.path; entries.appendChild(a);
    });
    btn.addEventListener('click',()=>{entries.classList.toggle('hidden'); btn.querySelector('span').textContent=entries.classList.contains('hidden')?'▸':'▾';});
    li.appendChild(btn); li.appendChild(entries); ul.appendChild(li);
  });
  sidebarEl.appendChild(ul);
  highlightActive();
}
function highlightActive(){
  const hash=decodeURIComponent(location.hash.replace(/^#\//,''));
  sidebarEl.querySelectorAll('a').forEach(a=>a.classList.toggle('active', a.dataset.path===hash));
}
async function renderMarkdown(path){
  contentEl.innerHTML='<p>Loading…</p>';
  try{
    const res = await fetch(path); if(!res.ok) throw new Error('404');
    const md = await res.text();
    const html = (window.marked && typeof window.marked.parse==='function') ? window.marked.parse(md) : md;
    contentEl.innerHTML = html; window.scrollTo(0,0);
  }catch(e){ contentEl.innerHTML='<p>Entry not found.</p>'; }
}
function route(){ const hash=decodeURIComponent(location.hash.replace(/^#\//,'')); if(hash){ renderMarkdown(hash);} }
window.addEventListener('hashchange', ()=>{highlightActive(); route();});
searchEl.addEventListener('input', (e)=>{
  const q=e.target.value.toLowerCase();
  sidebarEl.querySelectorAll('.cat').forEach(cat=>{
    let visible=false;
    cat.querySelectorAll('a').forEach(a=>{
      const txt=(a.textContent + ' ' + cat.querySelector('strong').textContent).toLowerCase();
      const ok=txt.includes(q); a.style.display= ok? '':'none'; if(ok) visible=true;
    });
    cat.style.display = visible || q==='' ? '' : 'none';
  });
});
loadManifest();
