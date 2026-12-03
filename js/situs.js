(function(){
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function $(id){return document.getElementById(id)}
var SEAL='<svg viewBox="0 0 44 48" aria-hidden="true"><path d="M22 2 41 13v22L22 46 3 35V13z" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="2"/><path d="M14 24l6 6 10-12" fill="none" stroke="var(--gold-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var JENIS={mikro:"Kredensial mikro",kompetensi:"Sertifikat kompetensi",pelatihan:"Pelatihan"};
function link(href,txt){var a=el('a',null,txt);a.href=href;a.target='_blank';a.rel='noopener';return a}
function render(d){
  var p=d.profil||{};
  document.title=p.nama||document.title;
  $('mark').innerHTML='';var n=(p.nama||'').split(' ');$('mark').append(n[0]||'');var s=el('span',null,'.');$('mark').append(s,n.slice(1).join(' '));
  $('eyebrow').textContent=p.eyebrow||'';
  var h=$('h1');h.textContent='';var j=p.judul_hero||'',k=p.sorot_hero||'',i=k?j.indexOf(k):-1;
  if(i<0){h.textContent=j}else{h.append(j.slice(0,i),el('em',null,k),j.slice(i+k.length))}
  $('lead').textContent=p.pengantar||'';
  $('foto').src=p.foto||'';$('foto').alt='Foto '+(p.nama||'');
  $('nama').textContent=p.nama||'';$('role').textContent=[p.jabatan,p.instansi].filter(Boolean).join(' · ');
  var dl=$('ringkas');dl.innerHTML='';(p.ringkas||[]).forEach(function(r){dl.append(el('dt',null,r.label),el('dd',null,r.isi))});
  var t=d.tentang||{};$('tentang-j').textContent=t.judul||'';var tb=$('tentang-p');tb.innerHTML='';(t.paragraf||[]).forEach(function(x){tb.append(el('p',null,x))});
  var ch=$('chips');ch.innerHTML='';(t.keahlian||[]).forEach(function(x){ch.append(el('li',null,x))});
  var g=$('fokus-g');g.innerHTML='';(d.fokus||[]).forEach(function(f){var a=el('article','item');a.append(el('span','tag',f.tag),el('h3',null,f.judul),el('p',null,f.isi));g.append(a)});
  var cr=$('creds');cr.innerHTML='';(d.kredensial||[]).forEach(function(c){
    var a=el('article','cred');a.dataset.kind=c.jenis;
    var top=el('div','top');top.innerHTML=SEAL;top.append(el('div','k',JENIS[c.jenis]||c.jenis));
    var m=el('div','meta');[['Penerbit',c.penerbit],['Terbit',c.terbit],['ID',c.id]].forEach(function(r){if(!r[1])return;var sp=el('span');sp.append(el('b',null,r[0]+': '),r[1]);m.append(sp)});
    var f=el('div','foot');f.append(c.contoh?el('span','contoh','Contoh'):el('span'));if(c.tautan)f.append(link(c.tautan,'Verifikasi →'));
    a.append(top,el('h3',null,c.judul),m,f);cr.append(a)});
  var pu=$('pubs');pu.innerHTML='';(d.tulisan||[]).forEach(function(w){var li=el('li');var b=el('div');var tt=el('div','t');
    if(w.tautan)tt.append(link(w.tautan,w.judul));else tt.append(w.judul);if(w.status)tt.append(' ',el('span','status',w.status));
    b.append(tt,el('div','m',w.keterangan||''));li.append(el('span','kind',w.jenis),b);pu.append(li)});
  var r=d.riset||{};$('riset-j').textContent=r.judul||'';var rb=$('riset-p');rb.innerHTML='';(r.paragraf||[]).forEach(function(x,ix){rb.append(el('p',ix?'sub':null,x))});
  var ev=$('events');ev.innerHTML='';(d.kegiatan||[]).forEach(function(e){var li=el('li');var b=el('div');var tt=el('div','t',e.judul);if(e.contoh)tt.append(' ',el('span','contoh','Contoh'));
    var m=el('div','m');m.append(el('span','role-pill',e.peran),e.keterangan||'');b.append(tt,m);li.append(el('time',null,e.tanggal),b);ev.append(li)});
  var z=d.ezsains||{};$('ez-j').textContent=z.judul||'';$('ez-p').textContent=z.isi||'';var ol=$('ez-ol');ol.innerHTML='';(z.alur||[]).forEach(function(x){ol.append(el('li',null,x))});
  var zc=$('ez-c');zc.innerHTML='';if(z.contoh_video){zc.append('Contoh: ',el('i',null,z.contoh_video))}if(z.tautan){zc.append(' · ',link(z.tautan,'Tonton di YouTube'))}
  var k=d.kontak||{};$('kontak-j').textContent=k.judul||'';$('kontak-p').textContent=k.isi||'';var rows=$('rows');rows.innerHTML='';
  [['Email',k.email,false],['LinkedIn',k.linkedin,true],['Google Scholar',k.scholar,true],['YouTube',k.youtube,true]].forEach(function(x){if(!x[1])return;var row=el('div','row');row.append(el('b',null,x[0]));
    if(x[2])row.append(link(x[1],x[1].replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'')));else{var sp=el('span',null,x[1]);sp.style.userSelect='all';row.append(sp)}rows.append(row)});
  $('copy').textContent='© '+new Date().getFullYear()+' '+(p.nama||'');
  // filters: only types present
  var present={};(d.kredensial||[]).forEach(function(c){present[c.jenis]=1});
  document.querySelectorAll('.filters button').forEach(function(b){var f=b.dataset.f;b.hidden=!(f==='all'||present[f])});
  $('kredensial').hidden=!(d.kredensial||[]).length;$('kegiatan').hidden=!(d.kegiatan||[]).length;
}
var bs=document.querySelectorAll('.filters button');
bs.forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
  document.querySelectorAll('.cred').forEach(function(c){c.hidden=!(f==='all'||c.dataset.kind===f)})})});
fetch('/content/site.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(render).catch(function(e){console.error('Gagal memuat isi',e)});
})();
