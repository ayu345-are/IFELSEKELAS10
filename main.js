function proses() {
  const JUMLAH_SISWA = 10
  
  let total = 0
  let lulus = 0
  let tidakLulus = 0
  let output = ''
  
  //lop utama 
  for (let i = 1; i <=JUMLAH_SISWA; i++) {
    let nilai = Number(promp=t('masukkan nilai siswa ke-' +i)) ;
    
    if (isNaN(nilai)) {
      nilai = 0;
    }
    
    total += nilai 
    
    if  (nilai >= 75) {
      output += 'siswa ke-' + i + ' :' + nilai + '(LULUS)<br>'
      lulus++
    } else {
      output += "siswa ke-" + i + ":" + nilai + " (TIDAK LULUS)<br>";
      tidakLulus++
    }
  }

let rata = total / JUMLAH_SISWA;

output += `
<div class="ringkasan">
total nilai: ${total}<br>
Rata-rata: ${rata.toFixed(2)}<br>
jumlah lulus: ${lulus}<br>
jumlah tidak lulus: ${tidakLulus}
</div>
`;

document.getElementById("hasil").innerHTML = output;
}