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
        info.textContent=id=='uj_foto'?'Nama dan data peserta diubah di Master Data > Data Peserta Didik. Di sini mengisi nomor peserta otomatis dan mengunggah foto.':'Data sekolah dan peserta didik otomatis dari MASTER DATA. Kolom abu-abu diubah di menu Data Sekolah.';
        w.document.querySelector('#mainApp .main-content').prepend(info);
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
