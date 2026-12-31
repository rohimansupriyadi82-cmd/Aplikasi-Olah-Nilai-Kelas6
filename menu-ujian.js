/* Menu PENGATURAN UJIAN (khusus kelas 6) */
(function(){
  var U=[['uj_kop','1. Kop & Judul Ujian','cog','sekolah'],
    ['uj_jadwal','2. Jadwal Ujian','file','jadwal'],
    ['uj_panitia','3. Panitia / Pengawas','users','panitia'],
    ['uj_foto','4. No. Peserta & Foto','user','siswa'],
    ['uj_kartu','Cetak Kartu','printer','cetak'],
    ['uj_meja','Cetak No Meja','user','cetak-presisi'],
    ['uj_ljk','Cetak LJK','file','cetak-ljk'],
    ['uj_denah','Cetak Denah','building','cetak-denah','main'],
    ['uj_hadir','Cetak Daftar Hadir','book','cetak-denah','absen'],
    ['uj_awas','Daftar Hadir Pengawas','users','cetak-denah','pengawas']];
  var i=G.findIndex(function(g){return g.t=='PENGATURAN'});
  G.splice(i<0?G.length:i,0,{t:'PENGATURAN UJIAN',i:U.map(function(u){return [u[0],u[1]]})});
  GI['PENGATURAN UJIAN']='printer';
  var A=[['uj_ba','Cetak Berita Acara','file','cetak-ba'],
    ['uj_hp','Cetak Daftar Hadir Panitia','users','cetak-hadir-panitia'],
    ['uj_pos','Cetak POS Kegiatan','chart','cetak-pos']];
  G.splice(G.findIndex(function(g){return g.t=='PENGATURAN UJIAN'})+1,0,{t:'ADMINISTRASI KEGIATAN',i:A.map(function(u){return [u[0],u[1]]})});
  GI['ADMINISTRASI KEGIATAN']='users';
  U=U.concat(A);
  U.forEach(function(u){
    IM[u[0]]=u[2];
    V[u[0]]=function(){
      return '<iframe class="uj" src="ujian.html?v=7" title="'+u[1]+'" style="width:100%;height:100%;min-height:520px;border:0;display:block" onload="bukaUjian(this,\''+u[0]+'\')"></iframe>';
    };
  });
  window.bukaUjian=function(f,id){
    var u=U.filter(function(x){return x[0]==id})[0], w=f.contentWindow, n=0;
    (function coba(){
      if(w.showPage && w.pakaiMaster){
        w.showPage(u[3]); if(u[4]) w.dnMenu(u[4]);
        var info=w.document.createElement('div'); info.className='dm-info';
        info.textContent=id=='uj_foto'?'Nama dan data peserta diubah di Master Data > Data Peserta Didik. Nomor peserta otomatis dan unggah foto ZIP juga ada di menu tersebut.':'Data sekolah dan peserta didik otomatis dari MASTER DATA. Kolom abu-abu diubah di menu Data Sekolah.';
        w.document.querySelector('#mainApp .main-content').prepend(info);
        /* unggah ZIP sudah dipindah ke Master Data > Data Peserta Didik */
        var sembunyi=w.document.createElement('style'); sembunyi.textContent='button[onclick*="fileImportZip"]{display:none!important}';
        w.document.head.appendChild(sembunyi);
        [50,800,1800].forEach(function(t){ setTimeout(w.pakaiMaster,t) });
      }
      else if(n++<50) setTimeout(coba,100);
    })();
  };
  var css=document.createElement('style');
  css.textContent='#main:has(iframe.uj){padding:0!important;overflow:hidden}#main:has(iframe.uj)>button{display:none}';
  document.head.appendChild(css);
  if(cur.indexOf('uj_')==0) openG=G.find(function(g){return g.i&&g.i.some(function(x){return x[0]==cur})}).t;
  menu(); if(cur.indexOf('uj_')==0) r();
})();

/* Tombol "No. Peserta Otomatis" di Master Data > Data Peserta Didik */
(function(){
  var KUNCI='p6_nopes', F=[['th','Tahun',2,'26'],['prov','Kode Provinsi',2,'02'],['rayon','Kode Rayon',2,''],['skl','Kode Sekolah',3,'064'],['awal','No. Urut Awal',3,'001']];
  function pad(v,n){ v=String(v); while(v.length<n) v='0'+v; return v; }
  function panel(){
    var s={}; try{ s=JSON.parse(localStorage.getItem(KUNCI))||{}; }catch(e){}
    var d=document.createElement('div'); d.id='npm'; d.style.cssText='border:1px solid #9db7e8;background:#f2f6ff;border-radius:10px;padding:14px;margin:12px 0;display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end';
    d.innerHTML=F.map(function(f){ return '<label style="font-size:13px">'+f[1]+'<br><input data-k="'+f[0]+'" inputmode="numeric" maxlength="'+f[2]+'" style="width:110px;padding:8px"></label>'; }).join('')+
      '<label style="font-size:13px">Pemisah<br><select data-k="sep" style="padding:8px"><option value="-">Strip (-)</option><option value="">Tanpa pemisah</option></select></label>'+
      '<label style="font-size:13px;padding-bottom:8px"><input type="checkbox" data-k="abjad"> Urut abjad nama</label>'+
      '<button type="button" style="padding:9px 18px;border:0;border-radius:8px;background:#1f6feb;color:#fff;cursor:pointer">Isi Sekarang</button><div style="width:100%;font-size:13px"></div>';
    var q=function(k){ return d.querySelector('[data-k="'+k+'"]'); };
    F.forEach(function(f){ q(f[0]).value=s[f[0]]!=null?s[f[0]]:f[3]; });
    q('sep').value=s.sep!=null?s.sep:'-'; q('abjad').checked=!!s.abjad;
    function isi(){ var o={sep:q('sep').value,abjad:q('abjad').checked}; F.forEach(function(f){ o[f[0]]=q(f[0]).value.trim(); }); return o; }
    function kurang(o){ return F.filter(function(f){ return !/^\d+$/.test(o[f[0]]); }).map(function(f){ return f[1]; }); }
    function nomor(o,i){ return [pad(o.th,2),pad(o.prov,2),pad(o.rayon,2),pad(o.skl,3),pad((parseInt(o.awal,10)||1)+i,3)].join(o.sep); }
    function contoh(){ var o=isi(), k=kurang(o); d.lastChild.textContent=k.length?'Lengkapi (angka): '+k.join(', '):'Contoh: '+nomor(o,0)+', '+nomor(o,1)+', dst.'; }
    d.addEventListener('input',contoh); d.addEventListener('change',contoh); contoh();
    d.querySelector('button').onclick=function(){
      var o=isi(), k=kurang(o); if(k.length){ alert('Isi dulu dengan angka: '+k.join(', ')); return; }
      var S; try{ S=JSON.parse(localStorage.getItem('p6')); }catch(e){}
      var sis=(S&&S.sis)||[]; if(!sis.length){ alert('Data peserta didik masih kosong.'); return; }
      var urut=sis.slice(); if(o.abjad) urut.sort(function(a,b){ return String(a.nama||'').localeCompare(String(b.nama||''),'id'); });
      var lama=sis.filter(function(x){ return x.np; }).length;
      if(!confirm('Isi nomor peserta untuk '+sis.length+' peserta didik?'+(lama?'\n'+lama+' nomor yang sudah ada akan diganti.':''))) return;
      urut.forEach(function(x,i){ x.np=nomor(o,i); });
      localStorage.setItem(KUNCI,JSON.stringify(o)); localStorage.setItem('p6',JSON.stringify(S)); location.reload();
    };
    return d;
  }
  /* ---------- Unggah Foto ZIP (nama file = NISN) ---------- */
  var FOTO='u6_dbSiswa';  /* simpanan foto yang dibaca menu kartu ujian */
  function baca(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
  function kunci(x){ return x.nisn||x.nama; }
  function angka(v){ v=String(v==null?'':v).replace(/\s+/g,''); return /^\d+$/.test(v)?pad(v,10):''; }
  function kecilkan(blob){
    return new Promise(function(ok,gagal){
      var url=URL.createObjectURL(blob), img=new Image();
      img.onload=function(){
        var k=Math.min(1,300/img.width,400/img.height), c=document.createElement('canvas');
        c.width=Math.max(1,Math.round(img.width*k)); c.height=Math.max(1,Math.round(img.height*k));
        var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
        URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg',0.82));
      };
      img.onerror=function(){ URL.revokeObjectURL(url); gagal(); };
      img.src=url;
    });
  }
  function unggah(file,tombol){
    if(!window.JSZip){ alert('Berkas jszip.js belum termuat. Muat ulang halaman.'); return; }
    var sis=((baca('p6')||{}).sis)||[];
    if(!sis.length){ alert('Data peserta didik masih kosong.'); return; }
    var peta={}; sis.forEach(function(x){ var n=angka(x.nisn); if(n) peta[n]=x; });
    var teks=tombol.textContent, hasil={}, asing=[], rusak=[];
    function selesai(){ tombol.disabled=false; tombol.textContent=teks; }
    tombol.disabled=true; tombol.textContent='Memproses...';
    JSZip.loadAsync(file).then(function(zip){
      var antre=Promise.resolve();
      Object.keys(zip.files).forEach(function(jalur){
        var f=zip.files[jalur], nama=jalur.split('/').pop(), m=nama.match(/^(.+)\.(jpe?g|png|webp|bmp)$/i);
        if(f.dir || !m || nama.charAt(0)=='.' || jalur.indexOf('__MACOSX')>=0) return;
        var s=peta[angka(m[1])];
        if(!s){ asing.push(nama); return; }
        antre=antre.then(function(){ return f.async('blob').then(kecilkan).then(function(u){ hasil[kunci(s)]=u; },function(){ rusak.push(nama); }); });
      });
      return antre;
    }).then(function(){
      var simpan=baca(FOTO)||[], ada={};
      simpan.forEach(function(x){ ada[kunci(x)]=x; });
      Object.keys(hasil).forEach(function(k){
        if(ada[k]) ada[k].foto=hasil[k];
        else{ var s=sis.filter(function(x){ return kunci(x)==k; })[0]; simpan.push({nisn:s.nisn||'',nama:s.nama||'',foto:hasil[k]}); }
      });
      try{ localStorage.setItem(FOTO,JSON.stringify(simpan)); }
      catch(e){ selesai(); alert('Penyimpanan browser penuh, foto tidak tersimpan. Coba unggah ZIP berisi foto yang lebih sedikit atau lebih kecil.'); return; }
      selesai();
      var daftar=function(a){ return a.slice(0,10).join(', ')+(a.length>10?', dan '+(a.length-10)+' lainnya':''); };
      alert(Object.keys(hasil).length+' foto tersimpan.'+
        (asing.length?'\n\nNISN tidak ditemukan ('+asing.length+'): '+daftar(asing):'')+
        (rusak.length?'\n\nGambar rusak ('+rusak.length+'): '+daftar(rusak):''));
    }).catch(function(){ selesai(); alert('File ZIP tidak bisa dibaca.'); });
  }
  function tombolFoto(sebelum,kelas){
    var b=document.createElement('button'), f=document.createElement('input');
    b.type='button'; b.id='npf'; b.className=kelas; b.textContent='Unggah Foto ZIP'; b.title='Nama file foto = NISN, contoh: 0123456789.jpg';
    b.style.cssText='background:#fff;color:#0b57d0;border:2px solid #0b57d0;margin-right:8px';
    f.type='file'; f.accept='.zip'; f.hidden=true;
    f.onchange=function(){ var z=f.files[0]; f.value=''; if(z) unggah(z,b); };
    b.onclick=function(){ f.click(); };
    sebelum.insertAdjacentElement('beforebegin',b); b.insertAdjacentElement('afterend',f);
  }
  function pasang(){
    var main=document.getElementById('main'); if(!main || document.getElementById('npb')) return;
    var eks=[].find.call(main.querySelectorAll('button'),function(b){ return b.textContent.trim()=='Ekspor Excel'; });
    if(!eks || main.textContent.indexOf('Data Peserta Didik')<0) return;
    var b=document.createElement('button'); b.type='button'; b.id='npb'; b.className=eks.className; b.textContent='Otomatis Nomor';
    b.style.cssText='background:#fff;color:#d00000;border:2px solid #e00000;margin-right:8px';
    b.onclick=function(){
      var p=document.getElementById('npm'); if(p){ p.remove(); return; }
      var bar=eks.parentElement, baris=bar.querySelector('h1,h2,h3')?bar:(bar.parentElement!==main?bar.parentElement:bar);
      baris.insertAdjacentElement('afterend',panel());
    };
    var tpl=[].find.call(main.querySelectorAll('button'),function(x){ return x.textContent.trim()=='Template Excel'; });
    (tpl||eks).insertAdjacentElement('beforebegin',b);
    tombolFoto(tpl||eks,eks.className);
  }
  new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true}); pasang();
})();
