/* Aplikasi Olah Nilai Kelas 6 */
var SEM=[7,8,9,10,11,12];
var S={}; try{S=JSON.parse(localStorage.getItem('p6'))||{}}catch(e){}
S.sis=S.sis||[]; S.sch=S.sch||{}; S.nl=S.nl||{};
S.set=S.set||{br:60,min:'',mapel:['Pendidikan Agama dan Budi Pekerti','Pendidikan Pancasila','Bahasa Indonesia','Matematika','IPAS','PJOK','Seni dan Budaya','Bahasa Inggris']};
function simpan(){try{localStorage.setItem('p6',JSON.stringify(S))}catch(e){alert('Penyimpanan browser penuh. Data TIDAK tersimpan.')}}
S.sis.forEach(function(x){x.id=x.id||'s'+Math.random().toString(36).slice(2,10)});
simpan(); sessionStorage.setItem('p6','1');

var G=[{t:'MASTER DATA',i:[['sekolah','Data Sekolah'],['siswa','Data Peserta Didik'],['atur','Mapel & Bobot']]},
 {t:'OLAH NILAI',i:[['rapor','Nilai Rapor (Smt 7-12)'],['asat','Nilai ASAT'],['leger','Leger & Peringkat']]},
 {t:'KELULUSAN',i:[['cek','Cek Data'],['skl','Surat Keterangan Lulus'],['trans','Transkrip Nilai'],['ba','Berita Acara Rapat']]},
 {t:'PENGATURAN',i:[['cadang','Cadangan Data']]}];
var GI={},IM={},V={},openG='',cur='siswa',mp=0;
function $(i){return document.getElementById(i)}
function e(v){return String(v==null?'':v).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function menu(){$('sb').innerHTML=G.map(function(g){return '<h4>'+g.t+'</h4>'+g.i.map(function(i){return '<button class="'+(i[0]==cur?'on':'')+'" onclick="buka(\''+i[0]+'\')">'+i[1]+'</button>'}).join('')}).join('')}
function r(){$('main').innerHTML=V[cur]()}
function buka(id){cur=id;menu();r()}
function tombol(t,js){return '<button class="btn no" onclick="'+js+'">'+t+'</button>'}
function tabel(h,rows){return '<div class="wrap"><table><tr>'+h.map(function(x){return '<th>'+e(x)+'</th>'}).join('')+'</tr>'+rows.map(function(r){return '<tr><td>'+r.join('</td><td>')+'</td></tr>'}).join('')+'</table></div>'}

/* ---- Perhitungan: bilangan bulat (nilai x100) agar pembulatan tepat ---- */
function angka(v){var s=String(v==null?'':v).trim().replace(',','.');if(!/^\d+(\.\d+)?$/.test(s))return null;var n=Number(s);return n<=100?Math.round(n*100):null}
function nl(x){return S.nl[x.id]=S.nl[x.id]||{r:{},a:{}}}
function hitung(x){
  var d=nl(x),br=Number(S.set.br),ba=100-br,total=0,lengkap=S.set.mapel.length>0;
  var per=S.set.mapel.map(function(m){
    var v=SEM.map(function(_,i){return angka((d.r[m]||[])[i])}),a=angka(d.a[m]);
    if(a===null||v.indexOf(null)>=0){lengkap=false;return null}
    var jr=v.reduce(function(p,q){return p+q},0),num=jr*br+6*a*ba;  /* NA x 600 */
    total+=num;return {rapor:Math.round(jr/6),asat:a,na:Math.round(num/600)};
  });
  var rata=lengkap?Math.round(total/(600*S.set.mapel.length)):null,min=angka(S.set.min);
  return {per:per,rata:rata,status:!lengkap?'Belum lengkap':min===null?'Kriteria belum diisi':rata>=min?'LULUS':'BELUM LULUS'};
}
function f(c){return c===null||c===undefined?'-':(c/100).toFixed(2).replace('.',',')}

/* ---- Master data ---- */
var SK=[['nama','Nama Sekolah'],['alamat','Alamat'],['desa','Desa'],['kec','Kecamatan'],['kab','Kabupaten'],['kota','Tempat Tanda Tangan'],['email','Email'],['kepsek','Kepala Sekolah'],['nip','NIP'],['tahun','Tahun Pelajaran'],['nosurat','Nomor Surat SKL'],['tgl','Tanggal Surat']];
V.sekolah=function(){return '<h2>Data Sekolah</h2>'+SK.map(function(k){return '<label>'+k[1]+'<br><input value="'+e(S.sch[k[0]])+'" onchange="S.sch[\''+k[0]+'\']=this.value;simpan()"></label>'}).join('')};
var KOL=[['nisn','NISN'],['nama','Nama'],['jk','JK'],['tp','Tempat Lahir'],['tl','Tanggal Lahir'],['np','No. Peserta']];
V.siswa=function(){return '<h2>Data Peserta Didik</h2><div>'+tombol('Template Excel','tplSiswa()')+tombol('Ekspor Excel','eksSiswa()')+tombol('Impor Excel','pilih(imporSiswa)')+tombol('Tambah','tambah()')+'</div>'+
 tabel(KOL.map(function(k){return k[1]}).concat('Aksi'),S.sis.map(function(x,i){return KOL.map(function(k){return '<input class="t" value="'+e(x[k[0]])+'" onchange="S.sis['+i+'].'+k[0]+'=this.value.trim();simpan()">'}).concat(tombol('Hapus','hapus('+i+')'))}))};
function tambah(){S.sis.push({id:'s'+Date.now(),nisn:'',nama:''});simpan();r()}
function hapus(i){if(!confirm('Hapus '+(S.sis[i].nama||'baris ini')+' beserta nilainya?'))return;delete S.nl[S.sis[i].id];S.sis.splice(i,1);simpan();r()}

/* ---- Excel ---- */
function unduh(n,a){var w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet(a),'Data');XLSX.writeFile(w,n+'.xlsx')}
function pilih(fn){var i=document.createElement('input');i.type='file';i.accept='.xlsx,.xls';i.onchange=function(){var fr=new FileReader();fr.onload=function(){var w=XLSX.read(fr.result,{type:'array'});fn(XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:'',raw:false}))};fr.readAsArrayBuffer(i.files[0])};i.click()}
function tplSiswa(){unduh('Template_Peserta',[KOL.map(function(k){return k[1]})])}
function eksSiswa(){unduh('Peserta_Didik',[KOL.map(function(k){return k[1]})].concat(S.sis.map(function(x){return KOL.map(function(k){return x[k[0]]||''})})))}
function imporSiswa(rows){var n=0;rows.forEach(function(row){var nisn=String(row.NISN||'').trim(),nama=String(row.Nama||'').trim();if(!nama)return;
  var x=S.sis.filter(function(s){return nisn?s.nisn==nisn:s.nama==nama})[0];if(!x){x={id:'s'+Date.now()+n};S.sis.push(x)}
  KOL.forEach(function(k){var v=String(row[k[1]]||'').trim();if(v)x[k[0]]=v});n++});simpan();r();alert(n+' peserta diimpor.')}

/* ---- Nilai ---- */
V.atur=function(){return '<h2>Mapel & Bobot</h2><label>Bobot Rapor (%), angka bulat. Bobot ASAT otomatis '+(100-S.set.br)+'%<br><input type="number" min="0" max="100" step="1" value="'+S.set.br+'" onchange="bobot(this.value)"></label>'+
 '<label>Rata-rata minimal untuk lulus (sesuai keputusan sekolah)<br><input value="'+e(S.set.min)+'" onchange="S.set.min=this.value;simpan()"></label>'+
 '<label>Mata pelajaran, satu per baris (mengganti nama berarti nilainya diisi ulang)<br><textarea rows="10" onchange="S.set.mapel=this.value.split(\'\\n\').map(function(s){return s.trim()}).filter(function(s,i,a){return s&&a.indexOf(s)==i});mp=0;simpan()">'+e(S.set.mapel.join('\n'))+'</textarea></label>'};
function bobot(v){var n=Number(v);if(v===''||n%1||n<0||n>100){alert('Isi bilangan bulat 0-100.');return r()}S.set.br=n;simpan();r()}
function nilai(el,i,jenis,k){var v=el.value.trim();if(v&&angka(v)===null){alert('Nilai harus angka 0-100.');el.value='';v=''}
  var d=nl(S.sis[i]),m=S.set.mapel[mp];if(jenis=='a')d.a[m]=v;else{d.r[m]=d.r[m]||[];d.r[m][k]=v}simpan()}
function lembar(jenis){
  var m=S.set.mapel[mp],kol=jenis=='a'?['ASAT']:SEM.map(function(s){return 'Smt '+s});
  return '<h2>'+(jenis=='a'?'Nilai ASAT':'Nilai Rapor')+'</h2><p><select onchange="mp=+this.value;r()">'+S.set.mapel.map(function(n,i){return '<option value="'+i+'"'+(i==mp?' selected':'')+'>'+e(n)+'</option>'}).join('')+'</select></p>'+
  tombol('Unduh Template','tplNilai(\''+jenis+'\')')+tombol('Impor Excel','pilih(function(a){imporNilai(a,\''+jenis+'\')})')+
  tabel(['NISN','Nama'].concat(kol),S.sis.map(function(x,i){var d=nl(x);return [e(x.nisn),e(x.nama)].concat(kol.map(function(_,k){return '<input inputmode="decimal" value="'+e(jenis=='a'?d.a[m]:(d.r[m]||[])[k])+'" onchange="nilai(this,'+i+',\''+jenis+'\','+k+')">'}))}));
}
V.rapor=function(){return lembar('r')}; V.asat=function(){return lembar('a')};
function kolNilai(j){return j=='a'?['ASAT']:SEM.map(function(s){return 'Smt '+s})}
function tplNilai(j){var m=S.set.mapel[mp];unduh((j=='a'?'ASAT_':'Rapor_')+m.replace(/\W+/g,'_'),[['NISN','Nama','Mapel'].concat(kolNilai(j))].concat(S.sis.map(function(x){var d=nl(x);return [x.nisn,x.nama,m].concat(j=='a'?[d.a[m]||'']:SEM.map(function(_,i){return (d.r[m]||[])[i]||''}))})))}
function imporNilai(rows,j){var m=S.set.mapel[mp],ok=0,salah=[];rows.forEach(function(row){
  if(row.Mapel!=m){salah.push((row.Nama||'?')+' (mapel tidak sama)');return}
  var x=S.sis.filter(function(s){return s.nisn&&s.nisn==String(row.NISN).trim()})[0];if(!x){salah.push((row.Nama||'?')+' (NISN tidak ditemukan)');return}
  var d=nl(x);kolNilai(j).forEach(function(h,k){var v=String(row[h]==null?'':row[h]).trim();if(!v)return;if(angka(v)===null){salah.push(x.nama+' '+h+': '+v);return}
    if(j=='a')d.a[m]=v;else{d.r[m]=d.r[m]||[];d.r[m][k]=v}ok++})});
  simpan();r();alert(ok+' nilai '+m+' diimpor.'+(salah.length?'\n\nDilewati:\n'+salah.slice(0,15).join('\n'):''))}

/* ---- Leger ---- */
function leger(){
  var a=S.sis.map(function(x){return {x:x,h:hitung(x)}});
  a.forEach(function(o){o.rank=o.h.rata===null?'-':1+a.filter(function(p){return p.h.rata>o.h.rata}).length});
  return a;
}
function barisLeger(o){return [o.x.nisn,o.x.nama].concat(o.h.per.map(function(p){return p?f(p.na):'-'}),f(o.h.rata),o.rank,o.h.status)}
function headLeger(){return ['NISN','Nama'].concat(S.set.mapel,'Rata-rata','Peringkat','Status')}
function rataMapel(a){return ['','Rata-rata mapel (yang lengkap)'].concat(S.set.mapel.map(function(_,i){var v=a.map(function(o){return o.h.per[i]}).filter(Boolean);return v.length?f(Math.round(v.reduce(function(s,p){return s+p.na},0)/v.length)):'-'}),'','','')}
V.leger=function(){var a=leger();return '<h2>Leger Nilai Akhir (Rapor '+S.set.br+'% + ASAT '+(100-S.set.br)+'%)</h2>'+tombol('Ekspor Excel','eksLeger()')+tombol('Cetak','print()')+tabel(headLeger(),a.map(barisLeger).concat([rataMapel(a)]).map(function(b){return b.map(e)}))};
function eksLeger(){var a=leger();unduh('Leger_Nilai',[headLeger()].concat(a.map(barisLeger),[rataMapel(a)]))}

/* ---- Cek data ---- */
V.cek=function(){
  var hitungN={},foto={},out=[];
  S.sis.forEach(function(x){if(x.nisn)hitungN[x.nisn]=(hitungN[x.nisn]||0)+1});
  try{(JSON.parse(localStorage.getItem('u6_dbSiswa'))||[]).forEach(function(x){if(x.foto)foto[x.nisn||x.nama]=1})}catch(err){}
  S.sis.forEach(function(x){var d=nl(x),m=[];
    if(!x.nisn)m.push('NISN kosong');else{if(!/^\d{10}$/.test(x.nisn))m.push('NISN bukan 10 angka');if(hitungN[x.nisn]>1)m.push('NISN ganda')}
    if(!foto[x.nisn||x.nama])m.push('Belum ada foto');if(!x.np)m.push('Belum ada nomor peserta');
    S.set.mapel.forEach(function(n){var v=SEM.map(function(s,i){return ['Smt '+s,(d.r[n]||[])[i]]}).concat([['ASAT',d.a[n]]]);
      var kurang=v.filter(function(p){return angka(p[1])===null}).map(function(p){return p[0]+(p[1]?' tidak valid':'')});if(kurang.length)m.push(n+': '+kurang.join(', '))});
    if(m.length)out.push([e(x.nisn),e(x.nama),m.map(e).join('<br>')])});
  return '<h2>Cek Data</h2>'+(!S.sis.length?'<p>Data peserta didik masih kosong.</p>':out.length?tabel(['NISN','Nama','Yang perlu dilengkapi'],out):'<p>Semua data lengkap.</p>');
};

/* ---- Dokumen ---- */
function kop(j){var s=S.sch;return '<h3>'+e(String(s.nama||'').toUpperCase())+'</h3><div style="text-align:center">'+e([s.alamat,s.desa,s.kec,s.kab].filter(Boolean).join(', '))+'</div><hr><h3>'+j+'</h3><div style="text-align:center">Tahun Pelajaran '+e(s.tahun)+'</div>'}
function ttd(){var s=S.sch;return '<div class="ttd">'+e(s.kota)+', '+e(s.tgl)+'<br>Kepala Sekolah<br><br><br><br><u>'+e(s.kepsek)+'</u><br>NIP. '+e(s.nip)+'</div>'}
function identitas(x){return '<p>Nama: <b>'+e(x.nama)+'</b><br>Tempat, tanggal lahir: '+e(x.tp)+', '+e(x.tl)+'<br>NISN: '+e(x.nisn)+'<br>No. Peserta: '+e(x.np)+'</p>'}
function daftarNilai(h){return tabel(['No','Mata Pelajaran','Nilai Akhir'],S.set.mapel.map(function(m,i){return [i+1,e(m),f(h.per[i].na)]}).concat([['','<b>Rata-rata</b>','<b>'+f(h.rata)+'</b>']]))}
function cetak(judul,isi,syarat){var a=leger().filter(syarat);return '<div class="no"><h2>'+judul+'</h2>'+(a.length?tombol('Cetak / Simpan PDF','print()')+'<p>'+a.length+' dokumen dari '+S.sis.length+' peserta.</p>':'<p>Belum ada peserta yang memenuhi syarat. Periksa menu Cek Data dan Mapel & Bobot.</p>')+'</div>'+a.map(isi).join('')}
V.skl=function(){return cetak('Surat Keterangan Lulus',function(o){return '<div class="doc">'+kop('SURAT KETERANGAN LULUS')+'<p style="text-align:center">Nomor: '+e(S.sch.nosurat)+'</p><p>Kepala sekolah menerangkan bahwa:</p>'+identitas(o.x)+'<p>dinyatakan <b>LULUS</b> dengan nilai sebagai berikut.</p>'+daftarNilai(o.h)+ttd()+'</div>'},function(o){return o.h.status=='LULUS'})};
V.trans=function(){return cetak('Transkrip Nilai',function(o){return '<div class="doc">'+kop('TRANSKRIP NILAI')+identitas(o.x)+daftarNilai(o.h)+ttd()+'</div>'},function(o){return o.h.rata!==null})};
V.ba=function(){var a=leger(),n=function(s){return a.filter(function(o){return o.h.status==s}).length};
  return '<div class="no">'+tombol('Cetak / Simpan PDF','print()')+'</div><div class="doc">'+kop('BERITA ACARA RAPAT KELULUSAN')+'<p>Pada hari ........................ tanggal ........................ telah dilaksanakan rapat dewan guru untuk menetapkan kelulusan peserta didik kelas 6, dengan hasil perhitungan:</p><p>Jumlah peserta: '+a.length+'<br>Lulus: '+n('LULUS')+'<br>Belum lulus: '+n('BELUM LULUS')+'<br>Belum dapat ditentukan: '+(a.length-n('LULUS')-n('BELUM LULUS'))+'</p>'+tabel(['No','NISN','Nama','Rata-rata','Status'],a.map(function(o,i){return [i+1,e(o.x.nisn),e(o.x.nama),f(o.h.rata),o.h.status]}))+ttd()+'</div>'};

/* ---- Cadangan ---- */
var KUNCI=/^(p6|p6_nopes|u6_.*)$/;
V.cadang=function(){return '<h2>Cadangan Data</h2><p>Unduh cadangan secara rutin. Data hanya tersimpan di browser ini.</p>'+tombol('Unduh Cadangan','cadangkan()')+tombol('Pulihkan Cadangan','pulihkan()')};
function cadangkan(){var o={};Object.keys(localStorage).filter(function(k){return KUNCI.test(k)}).forEach(function(k){o[k]=localStorage.getItem(k)});
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='cadangan-nilai.json';a.click()}
function pulihkan(){var i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=function(){i.files[0].text().then(function(t){var o=JSON.parse(t);if(!o.p6)throw 0;if(!confirm('Data sekarang akan diganti. Lanjutkan?'))return;Object.keys(o).filter(function(k){return KUNCI.test(k)}).forEach(function(k){localStorage.setItem(k,o[k])});location.reload()}).catch(function(){alert('File cadangan tidak valid atau penyimpanan penuh.')})};i.click()}
menu(); r();
