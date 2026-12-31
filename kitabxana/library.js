const $=id=>document.getElementById(id), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const mark='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>',down='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M12 3v13m-6-6 6 6 6-6M4 16v5h16v-5"/></svg>'
const art=['M2 19L12 3l10 16H2M6 14h12M12 3v18M3 10h18','M12 1L23 12 12 23 1 12Z M12 5L19 12 12 19 5 12Z M12 1v22M1 12h22','M2 21L12 8l10 13ZM12 9a4 4 0 1 0-.01 0M1 17l6-8 8 12M10 21l7-12 6 8','M12 22V3M12 16Q3 16 3 8Q12 9 12 16M12 12Q20 11 21 3Q13 4 12 12M12 21Q20 20 20 14Q14 14 12 21']
const hues=['#196058','#873d35','#44577e','#74441f','#583953','#2f546a','#6c5528']
const fold=s=>s.toLocaleLowerCase('az').replaceAll('ə','e').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const aliases={'Crime and Punishment':'Cinayət və cəza Suç ve ceza','The Idiot':'İdiot','The Brothers Karamazov':'Karamazov qardaşları','The Hound of the Baskervilles':'Baskervillərin iti Şerlok Holms Sherlock Holmes','The Thirty Nine Steps':'Otuz doqquz pillə','Notes from the Underground':'Yeraltından qeydlər','War and Peace':'Hərb və sülh','The Trial':'Məhkəmə','The Metamorphosis':'Çevrilmə','Pride and Prejudice':'Qürur və qərəz','The Time Machine':'Zaman maşını'}
const rel=url=>/^https?:/i.test(url)?url:'../'+url
const entries=books.map(([t,a,l,g,u,s],i)=>({t,a,l,g,u:rel(u),s:rel(s),i,k:fold([t,a,aliases[t]||'',a.includes('Dostoevsky')?'Dostoyevski Dostoyevsky Dostoyevskiy Fyodor Fedor':a.includes('Doyle')?'Artur Konan Doyl':a.includes('Tolstoy')?'Lev Tolstoy':''].join(' '))}))
let favorites=new Set(),genre='',only=false,limit=16,activeBook
try{favorites=new Set(JSON.parse(localStorage.getItem('gizli-books')||'[]'))}catch{}
$('total').textContent=books.length+' PDF  /  '+new Set(books.map(b=>b[2])).size+' DİL'
function card(b){
 const {t,a,l,g,u,i}=b,c=hues[i%7],f=favorites.has(u),au=a.split(',')[0]
 return `<article><button class="cover" aria-label="Oxu · ${esc(t)}" style="--bg:${c}88;--ink:${c}" onclick="readBook(${i})">${myBooks[i]?.cover?`<img alt="" src="${esc(rel(myBooks[i].cover))}">`:`<span class="book"><em>◆</em><b>${esc(t)}</b><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width=".7" fill="none"><path d="${art[i%4]}"/></svg></span>`}</button><button class="fav ${f?'saved':''}" aria-label="${f?'Rəfdən çıxar':'Rəfə əlavə et'} · ${esc(t)}" aria-pressed="${f}" onclick="star(${i})">${mark}</button><small>${l} · ${g.toLocaleUpperCase('az')}</small><h3>${esc(t)}</h3><p class="muted">${esc(au)}${a.includes(',')?' və b.':''}</p><div class="links"><button class="read" onclick="readBook(${i})">Oxu</button><button onclick="downloadBook(${i},this)">${down}Yüklə</button></div></article>`
}
function star(i){let u=entries[i].u;if(favorites.has(u))favorites.delete(u);else favorites.add(u);try{localStorage.setItem('gizli-books',JSON.stringify([...favorites]))}catch{}render(false)}
function render(reset=true){
 if(reset)limit=16
 const terms=fold($('q').value).split(' '),lang=$('lang').value,sort=$('order').value
 let list=entries.filter(b=>(!only||favorites.has(b.u))&&(!genre||b.g===genre||genre==='Ədəbiyyat'&&b.g==='Detektiv')&&(!lang||lang===b.l)&&terms.every(w=>b.k.includes(w)))
 if(sort!=='0'){const k=sort==='1'?'t':'a';list.sort((x,y)=>x[k].localeCompare(y[k],'az'))}
 $('mine').innerHTML=mark+'Rəfim ('+favorites.size+')';$('mine').classList.toggle('active',only);$('mine').setAttribute('aria-pressed',only)
 document.querySelectorAll('[data-g]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.g===genre))
 $('caption').textContent=only?'Kitab rəfim':$('q').value?'Axtarış nəticələri':genre||'Bütün kitablar'
 $('num').textContent=list.length+' nəşr'
 $('shelf').innerHTML=list.slice(0,limit).map(card).join('')||'<div class="empty">'+(only&&!favorites.size?'Rəfin boşdur. Kitabın üzərindəki nişana toxunaraq onu burada saxla.':'Uyğun kitab tapılmadı.')+'<br><button id="clear" onclick="clearList()">Bütün kitablara bax</button></div>'
 $('more').hidden=list.length<=limit
}
function clearList(){only=false;genre='';$('lang').value=$('q').value='';render()}
$('mine').onclick=()=>{only=!only;genre='';$('lang').value=$('q').value='';render()}
$('q').oninput=$('lang').onchange=$('order').onchange=()=>render()
document.querySelectorAll('[data-g]').forEach(e=>e.onclick=()=>{genre=e.dataset.g;render()})
$('more').onclick=()=>{limit+=16;render(false)}
function readBook(i,msg){
 const b=entries[i];activeBook=i;$('ttl').textContent=b.t+' · '+b.l
 $('source').href=b.s;$('openPdf').href=b.u;$('status').textContent=msg||'PDF görünmürsə, “Ayrı aç” düyməsinə toxun.'
 let f=document.createElement('iframe');f.src=b.u;f.title=b.t;f.referrerPolicy='no-referrer';$('frame').replaceChildren(f)
 $('dl').onclick=()=>downloadBook(i,$('dl'))
 if(!$('reader').open)$('reader').showModal()
}
$('reader').onclose=()=>$('frame').replaceChildren()
function sendFile(url,t){let a=document.createElement('a');a.href=url;a.download=t.replace(/[\\/:*?"<>|]/g,'-')+'.pdf';document.body.append(a);a.click();a.remove()}
async function downloadBook(i,button){
 let {u,t}=entries[i]
 if(u.startsWith('../pdf/'))return sendFile(u,t)
 const hint='Faylı cihazında saxlamaq üçün PDF pəncərəsində yükləmə işarəsini seç. Telefonda “Ayrı aç” və paylaşma menyusundan istifadə edə bilərsən.'
 const fallback=()=>{if($('reader').open){if(activeBook===i)$('status').textContent=hint}else readBook(i,hint)}
 let label=button.innerHTML;button.textContent='Gözlə…';button.disabled=true
 try{
 const r=await fetch(u,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(60000)})
 if(!r.ok||!r.headers.get('content-type')?.includes('pdf'))throw Error()
 const url=URL.createObjectURL(await r.blob());sendFile(url,t);setTimeout(()=>URL.revokeObjectURL(url),60000)
 }catch{fallback()}finally{button.innerHTML=label;button.disabled=false}
}
const params=new URLSearchParams(location.search)
$('q').value=params.get('q')||''
for(const g of new Set(myBooks.map(b=>b.category))){
 if(![...document.querySelectorAll('[data-g]')].some(b=>b.dataset.g===g)){const b=document.createElement('button');b.textContent=g;b.dataset.g=g;b.onclick=()=>{genre=g;render()};$('lang').before(b)}
}
for(const l of new Set(myBooks.map(b=>b.language)))if(![...$('lang').options].some(o=>o.value===l))$('lang').add(new Option(l,l))
render()
