/* Menu PENGATURAN UJIAN (khusus kelas 6) */
(function(){
  var U=[['uj_kartu','Cetak Kartu','printer','cetak'],
    ['uj_meja','Cetak No Meja','user','cetak-presisi'],
    ['uj_ljk','Cetak LJK','file','cetak-ljk'],
    ['uj_denah','Cetak Denah','building','cetak-denah','main'],
    ['uj_hadir','Cetak Daftar Hadir','book','cetak-denah','absen'],
    ['uj_awas','Daftar Hadir Pengawas','users','cetak-denah','pengawas'],
    ['uj_jadwal','Jadwal Ujian','file','jadwal'],
    ['uj_panitia','Data Panitia / Pengawas','users','panitia'],
    ['uj_kop','Kop & Judul Ujian','cog','sekolah']];
  var i=G.findIndex(function(g){return g.t=='PENGATURAN'});
  G.splice(i<0?G.length:i,0,{t:'PENGATURAN UJIAN',i:U.map(function(u){return [u[0],u[1]]})});
  GI['PENGATURAN UJIAN']='printer';
  U.forEach(function(u){
    IM[u[0]]=u[2];
    V[u[0]]=function(){
      return '<iframe src="ujian.html?v=1" title="'+u[1]+'" style="width:100%;height:calc(100% - 4px);min-height:520px;border:0;background:#fff" onload="bukaUjian(this,\''+u[0]+'\')"></iframe>';
    };
  });
  window.bukaUjian=function(f,id){
    var u=U.filter(function(x){return x[0]==id})[0], w=f.contentWindow, n=0;
    (function coba(){
      if(w.showPage){ w.showPage(u[3]); if(u[4]) w.dnMenu(u[4]); }
      else if(n++<50) setTimeout(coba,100);
    })();
  };
  if(cur.indexOf('uj_')==0) openG='PENGATURAN UJIAN';
  menu(); if(cur.indexOf('uj_')==0) r();
})();
