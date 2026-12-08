document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();
  var g=function(i){return document.getElementById(i).value};
  var body='Nama: '+g('n')+'\nPerusahaan: '+g('p')+'\n\nKebutuhan:\n'+g('k');
  window.location.href='mailto:info@krisnadwimitra.co.id?subject='+encodeURIComponent('Permintaan penawaran dari '+g('n'))+'&body='+encodeURIComponent(body);
});
