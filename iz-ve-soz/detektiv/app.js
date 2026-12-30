const two=new URLSearchParams(location.search).get('is')==='2'
const paths={book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
print:'M2 9C3 0 18 -2 22 8M2 14C1 2 20 0 21 12L22 16M3 19C6 14 2 7 12 7Q18 7 18 14L20 20M6 21C10 16 5 10 12 10Q15 10 15 15L17 22M9 23Q12 20 12 13M13 21L14 23',
folder:'M2 6Q2 4 4 4H10L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM2 10H22',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6V12L16 14',
note:'M6 2H20V22H5V2ZM2 7H7M2 12H7M2 17H7M10 7H16M10 12H16',
mute:'M3 9H7L13 4V20L7 15H3ZM17 10L22 15M22 10L17 15',
audio:'M3 9H7L13 4V20L7 15H3ZM17 9Q20 12 17 15M20 5Q26 12 20 19',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9C9 5 16 5 15 10Q15 11 12 13V14M12 17V17.3',
pin:'M12 22Q3 13 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
date:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21',
scale:'M12 3V21M6 21H18M3 6H21M5 6L1 15Q5 19 9 15ZM19 6L15 15Q19 19 23 15ZM1 15H9M15 15H23',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15L22 22',
photo:'M2 4H22V20H2ZM2 17L9 10L15 16L18 13L22 17M16 8h1',
mic:'M9 6a3 3 0 1 1 6 0V12a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 19V22',
chat:'M3 4H21V17H9L3 21ZM7 9H17M7 13H13'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
let game={seen:[],memo:'',started:false,won:false},key=two?'vaqzal-v1':'son-kadr-v1'
try{Object.assign(game,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(game));return true}catch{return false}}
const cards=two?['Platforma','İfadələr','Mesajlar','Əmanət dolabı']:['Hadisə yeri','İfadələr','Yazışmalar','Sənədlər']
function draw(){
let n=game.seen.length
count.textContent=n+' / 4 araşdırılıb'
bar.style.width=n*25+'%'
start.innerHTML=icon('search')+(game.won?'Nəticəyə bax':game.started?'Davam et':'İstintaqa başla')
grid.innerHTML=cards.map((c,i)=>`<button class="card" onclick="readFile(${i})"><span class="photo ${two&&i===0?"platform":""}" style="background-position:${i%2*100}% ${i<2?15:85}%"><b>№ 0${i+1}</b>${game.seen.includes(i)?'<i>Baxılıb</i>':''}</span><span class="caption">${icon(['photo','mic','chat','note'][i])}${c}</span></button>`).join('')
}
function show(t,html){document.getElementById('title').textContent=t;paper.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;document.getElementById('close').focus()}
modal.onclick=e=>{if(e.target===modal&& !modal.matches(':hover'))modal.close()}
const btn=(name,fn)=>'<button class="btn red" onclick="'+fn+'">'+name+'</button>'
function begin(){if(game.won)return result();if(!game.started)return brief();next()}
function next(){let i=cards.findIndex((_,j)=>!game.seen.includes(j));if(i===-1)verdict();else readFile(i)}
function brief(){if(two)return briefing();show('İşin xülasəsi','<p>Fotoqraf Raufun 1992-ci ildə çəkdiyi «Son kadr»ın yeganə neqativi bu axşam İçərişəhərdəki «Çərçivə» qalereyasında nümayiş olunmalı idi.</p><p>Saat 20:00-da direktor neqativin yerində boş zərf tapdı. Arxivin tək qapısı var. Açar yalnız kurator Aydanda, fotoqraf Muradda və kuryer Orxandadır. Hər üçü hadisə vaxtı qalereyada olub.</p><p>Biri neqativi təkbaşına götürüb. Onun kim olduğunu, neqativi nə ilə apardığını və bunu hansı qeydin sübut etdiyini tap.</p>'+btn('Materiallara bax','next()'))}
const files=[
`<img src="../images/baki.webp" alt="Qalereyanın qarşısındakı küçə"><p class="stamp">19:54 · Küçədən çəkilmiş foto</p><p>Şəkildəki adamın üzü görünmür. Polis onun qalereyadan çıxıb-çıxmadığını müəyyən edə bilməyib.</p><h3>Arxiv otağı</h3><p>Rəfdə ağ zərfin yanında göy kağız parçası tapılıb. Üzərində gümüşü «…7» yazısı var. Masadakı iki qara qovluğa və qəhvəyi bağlamaya toxunulmayıb.</p><p>Qapının qarşısındakı güzgüdə arxivin içi görünür. Sərgi üçün fasiləsiz çəkiliş aparan fotoaparat bu güzgüyə tərəf çevrilib.</p>`,
`<small>MÜSAHİBƏLƏRİN MƏTNİ</small><p></p><h3>Aydan · kurator</h3><p>«Saat 19:40-da neqativi ağ zərfə qoydum. Sonra aşağı düşüb qonaqları qarşıladım. Mənə verilən göy qovluğu da özümlə apardım.»</p><h3>Murad · fotoqraf</h3><p>«Qovluğu alandan sonra proyektorla əlləşdim. Öz qovluğumu heç açmadım. Sağ küncü cırıq idi, elə vermişdilər. Arxivə girməmişəm.»</p><h3>Orxan · kuryer</h3><p>«Bağlamanı arxivə saat 19:30-da çatdırdım. Sonra girişdə gözlədim. Səlim mənə də yazmışdı. Köhnə fotoları çoxdan axtarırdı.»</p>`,
`<h3>Sərgi qrupu</h3><p class="chat">19:33 · Direktor<br>Göy qovluqları qeydiyyat masasında götürün. Gümüşü nömrə sağ küncdədir. Hər kəs öz qovluğuna cavabdehdir.</p><p class="chat">19:36 · Aydan<br>Üçünü də yoxladım. Təhvil verəndə hamısı salamat idi.</p><h3>Səlimin elan kanalından</h3><p class="chat">19:38 · Səlim<br>«Son kadr»ın əsl neqativinə 3000 manat verirəm. Surəti lazım deyil.</p><p class="chat">19:52 · Səlim<br>Elanı bağlayıram. Biri artıq mənə yazdı.</p><p>Şəxsi yazışmanın kimdən gəldiyi məlum deyil.</p>`,
`<h3>Çəkilişə baxış protokolu</h3><p>Güzgüdə saat 19:44-də ağ zərfdən çıxan neqativ görünür. Kadrdakı şəxs onu sağ küncü rəfə ilişib cırılan göy qovluğa qoyur. Üzü kadrdan kənarda qalır. Qovluğun yalnız ilk rəqəmi oxunur — <b>2</b>. Bu, güzgü görüntüsü düzəldiləndən sonra oxunan rəqəmdir.</p><h3>Qovluqların təhvil jurnalı</h3><p>19:34 · № 17 — Orxan<br>19:35 · № 27 — Murad<br>19:36 · № 24 — Aydan</p><p>Qovluqlar veriləndən saat 19:50-yə qədər heç bir şəxs digər ikisi ilə qarşılaşmayıb. Dəhliz və foye kameralarının qeydlərində qovluq mübadiləsi görünmür.</p>`]
function readFile(i){if(two&&i===3&&!game.unlocked)return lockBox();game.started=true;if(!game.seen.includes(i))game.seen.push(i);save();draw();show(cards[i],files[i]+btn(game.seen.length===4?'Qərara keç':'Növbəti material','next()')+' <button class="btn" onclick="notes()">Qeydlər</button>')}
function notes(){show('Qeydlərim','<textarea aria-label="Qeydlərim" rows="9" placeholder="Kim nə dedi? Hansı detallar üst-üstə düşür?"></textarea><p id="info"></p>'+btn('Hazırdır','modal.close()'));let a=paper.querySelector('textarea');a.value=game.memo;a.oninput=()=>{game.memo=a.value;info.textContent=save()?'Bu brauzerdə saxlanıldı.':'Yalnız bu səhifə açıq olduğu müddətdə saxlanılır.'}}
function timeline(){if(two)return times();show('Zaman xətti',[[1,'19:30','Orxanın dediyinə görə, bağlama arxivə çatıb.'],[3,'19:34–36','Üç qovluq təhvil verilib.'],[2,'19:38','Səlim elan yerləşdirib.'],[1,'19:40','Aydanın dediyinə görə, neqativ zərfdə olub.'],[3,'19:44','Güzgüdə neqativin götürüldüyü görünür.'],[2,'19:52','Səlim elanı bağlayıb.'],[0,'19:54','Küçədə naməlum şəxs çəkilib.'],[-1,'20:00','Direktor boş zərfi tapıb.']].filter(([i])=>i<0||game.seen.includes(i)).map(([i,t,d])=>'<small>'+t+'</small><p>'+d+'</p>').join('')+'<p>Yeni materiallara baxdıqca zaman xətti tamamlanır.</p>'+btn('İşə qayıt','modal.close()'))}
function help(){if(two)return tips();show('Necə oynanılır?','<p>Dörd materialı istənilən ardıcıllıqla aç. Zaman xəttinə bax, müşahidələrini qeyd et. Qərar verərkən üç cavabı da seç. Səhv etsən, yenidən sınaya bilərsən.</p><details><summary>Birinci ipucunu göstər</summary><p>Şəkildəki adamın kimliyini təxmin etmə. Arxivdə tapılan parçanı araşdır.</p></details><details><summary>İkinci ipucunu göstər</summary><p>Güzgüdə görünən ilk rəqəmi kağız parçasındakı son rəqəmlə birləşdir. Jurnalda bu nömrə kimə verilib?</p></details>')}
function verdict(){if(game.won)return result();if(game.seen.length<4)return show('Qərardan əvvəl','<p>Bütün dəlilləri nəzərdən keçir. Hələ '+(4-game.seen.length)+' material qalıb.</p>'+btn('Araşdırmanı davam etdir','next()'))
show('Qərarın nədir?','<form id="answer">'+(two?questions:[['Neqativi kim götürüb?','Orxan','Murad','Aydan'],['Neqativ nə ilə aparılıb?','Qara qovluqla','Qəhvəyi bağlama ilə','Göy qovluqla'],['Hansı dəlillər şəxsi müəyyən edir?','Güzgü görüntüsü, cırıq parça və jurnal','Elanın bağlandığı vaxt və küçə fotosu','Bağlamanın çatdırılma vaxtı']]).map(([q,...opts],i)=>'<h3>'+q+'</h3>'+opts.map((o,j)=>`<label><input required type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')).join('')+'<p role="alert" id="error"></p><button class="btn red">Qərarı təsdiqlə</button></form>')
paper.querySelector('form').onsubmit=e=>{e.preventDefault();if([...new FormData(e.target).values()].join('')===(two?'201':'120')){game.won=true;save();draw();result()}else document.getElementById('error').textContent=two?'Vağzal saatını və real vaxtı bir daha müqayisə et.':'Cavabların hamısı dəlillərlə uyğun gəlmir. Qovluqların nömrələrini yoxla və yenidən sına.'}}
function result(){if(two)return solved();show('İş açıldı!','<h3>Murad · 27 nömrəli qovluq</h3><p>Güzgüdəki 2 və zərfin yanında qalan 7 birlikdə 27-ni verir. Jurnala görə həmin qovluq Muradda idi. Çəkiliş zamanı qovluq cırılır. Murad isə onu artıq cırılmış vəziyyətdə aldığını deyirdi.</p><p>Səlimin elanı mümkün motivdir. Küçədəki adamın kimliyini və satışın baş tutduğunu sübut edən dəlil yoxdur.</p>'+btn('Dosyeyə qayıt','modal.close()'))}
function resetGame(){show('Yenidən başlayaq?','<p>Bu iş üzrə qeydlərin və irəliləyişin silinəcək.</p>'+btn('Sil və yenidən başla','clearGame()')+' <button class="btn" onclick="modal.close()">Ləğv et</button>')}
function clearGame(){game={seen:[],memo:'',started:false,won:false};save();draw();modal.close()}
let ctx
async function rain(){if(ctx){await ctx.close();ctx=null}else{ctx=new AudioContext();let b=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate),a=b.getChannelData(0),v=0;for(let i=0;i<a.length;i++){v=v*.93+(Math.random()-.5)*.043;a[i]=v}let s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(ctx.destination);s.start();await ctx.resume()}sound.innerHTML=icon(ctx?'audio':'mute');sound.setAttribute('aria-pressed',!!ctx)}
function cases(){
 const state=k=>{try{let o=JSON.parse(localStorage.getItem(k));return o?.won?'İş açılıb':o?.started?'Davam et':'Başla'}catch{return 'Başla'}}
 show('Dosyelər','<a href="index.html" class="scene"><small>№ 001 · '+state('son-kadr-v1')+'</small><b>Son kadr</b>Bakı · Asan</a><a href="index.html?is=2" class="scene"><small>№ 002 · '+state('vaqzal-v1')+'</small><b>Sonuncu sərnişin</b>Bakı vağzalı · Orta</a><p>Hər işin qeydləri və gedişi ayrıca saxlanılır.</p>')
}
const questions=[['Çamadanı kim dəyişib?','Nərgiz','Emin','Tural'],['Əslində saat neçə idi?','22:08','22:16','22:24'],['Sərnişini hansı dəlil müəyyən edir?','Çamadanın rəngi','Vaxt düzəlişi və keçid jurnalı','Biletin qiyməti']]
if(two){
 document.body.classList.add('second')
 document.title='Gizli Dosye — Sonuncu sərnişin'
 document.querySelector('h1').textContent='Sonuncu sərnişin'
 document.querySelector('.tag button').textContent='DOSYE № 002 · İŞİ SEÇ'
 document.querySelector('dialog small').textContent='DOSYE № 002'
 document.querySelector('.intro p').textContent='Qatar yola düşəndə yazıçı çamadanını açır. On illik əlyazmasının yerində bir ovuc köhnə bilet var. Kim çamadanı dəyişib?'
 let meta=document.querySelectorAll('.line span')
 ;['Bakı vağzalı','6 dekabr 2025','10–15 dəq.'].forEach((t,i)=>meta[i].lastChild.textContent=t)
 files[0]='<img src="../images/vaqzal.webp" alt="Gecə vağzalın platforması"><p class="stamp">4-cü platforma · Şahid qeydi</p><p>«Qəhvəyi çamadanı götürüb yerinə eynisini qoyanda vağzalın iri saatına baxdım. 22:16 idi. Adamın üzünü çətir örtmüşdü.»</p><p>Yazıçının cibindəki biletin arxasında qeyd var. “Dolabın kodu qatarın cədvəl üzrə çıxış vaxtıdır. Saat və dəqiqəni yanaşı yaz.”</p>'
 files[1]='<h3>Nərgiz · redaktor</h3><p>«Mən platformaya çatanda vağzalın saatı 22:21 idi. Yazıçı artıq vaqonda idi.»</p><h3>Emin · naşir</h3><p>«On birə on dəqiqə qalmış platformada idim. Telefonuma baxmışdım.»</p><h3>Tural · köməkçi</h3><p>«Mən də platformaya çıxdım, amma 22:10-da oranı tərk etmişdim. Çamadanı dəyişəndə mən artıq orada ola bilməzdim.»</p>'
 files[2]='<h3>Yazıçının telefonundan</h3><p class="chat">21:55 · Dəmir yolu<br>4-cü platformadan çıxan qatarın planlaşdırılan yola düşmə vaxtı 22:35-dir. Gecikməyə görə faktiki çıxış 22:55 olacaq.</p><p class="chat">22:00 · Yazıçı<br>İndi telefonumda düz 22:00-dır, amma platformadakı saat artıq 22:08 göstərir.</p><p class="chat">22:27 · Növbətçi<br>İri saatı hələ düzəltməmişik. Axşamdan eyni fərqlə işləyir. Bütün elektron qeydlər telefon vaxtı ilədir.</p>'
 files[3]='<small>DOLAB AÇILDI</small><p>İçəridə sərnişin keçidlərinin çap edilmiş siyahısı var. Üç şübhəlinin 4-cü platformaya giriş və çıxış vaxtları təsdiqlənib.</p><h3>Elektron jurnal</h3><p class="chat">Nərgiz · 22:13 – 22:18<br>Emin · 22:46 – 22:54<br>Tural · 22:05 – 22:10</p><p>Hər biri platformaya yalnız bir dəfə çıxıb. Detektiv müəyyən edib ki, çamadanı bu üç nəfərdən biri dəyişib.</p>'
}
function briefing(){show('İşin xülasəsi','<p>Yazıçı Səlim yeganə əlyazmasını qəhvəyi çamadanda saxlayırdı. Vağzalda onunla görüşən üç nəfərdən biri çamadanı eynisi ilə dəyişib.</p><p>Şahidin gördüyü vaxtı yoxla. Sonra əmanət dolabını aç və keçid jurnalını ifadələrlə tutuşdur.</p>'+btn('Materiallara bax','next()'))}
function lockBox(){show('Əmanət dolabı','<p>Qıfıl dörd rəqəm tələb edir. Platformada tapılan qeydi və dəmir yolunun mesajını nəzərdən keçir.</p><form><input id="locker" aria-label="Dolabın kodu" required inputmode="numeric" maxlength="4" placeholder="0000"> <button class="btn red">Aç</button><p id="warn" role="alert"></p></form><button class="btn" onclick="readFile(0)">Platforma</button> <button class="btn" onclick="readFile(2)">Mesajlar</button>');paper.querySelector('form').onsubmit=e=>{e.preventDefault();if(document.getElementById('locker').value==='2235'){game.unlocked=true;readFile(3)}else document.getElementById('warn').textContent='Kod uyğun gəlmədi. Gecikmədən əvvəlki vaxtı yoxla.'}}
function times(){show('Zaman xətti',[[2,'21:55','Gecikmə barədə bildiriş.'],[2,'22:00','Yazıçı saatları müqayisə edir.'],[3,'22:05','Turalın girişi.'],[3,'22:13','Nərgizin girişi.'],[2,'22:27','Növbətçinin cavabı.'],[3,'22:46','Eminin girişi.'],[-1,'22:55','Qatar yola düşür.']].filter(([i])=>i<0||game.seen.includes(i)).map(([i,t,d])=>'<small>'+t+'</small><p>'+d+'</p>').join('')+(game.seen.includes(0)?'<p>Şahidin dediyi 22:16 platforma saatı ilədir. Jurnalda hansı vaxta uyğun gəlir?</p>':'')+btn('Bağla','modal.close()'))}
function tips(){show('İpucları','<details><summary>Dolabı necə açım?</summary><p>Mesajda göstərilən ilk yola düşmə vaxtını iki nöqtəsiz yaz.</p></details><details><summary>Hansı saat düzdür?</summary><p>Platformanın saatı qabaqdadır. Şahidin dediyi vaxtdan fərqi çıx.</p></details>')}
function solved(){show('İş açıldı!','<h3>Sonuncu sərnişin</h3><p>Vağzalın saatı səkkiz dəqiqə irəli gedirdi. Şahid 22:16-nı görəndə əslində 22:08 idi. Həmin an üç nəfərdən yalnız Tural platformada olub.</p><p>Tural 22:10-da getdiyini doğru deyib. O, saatlar arasındakı fərqi görməyəcəyinə ümid edirdi.</p>'+btn('Digər dosyelər','cases()'))}
draw()
