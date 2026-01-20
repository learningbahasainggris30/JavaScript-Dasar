let jmlAngkot = 10;
let angkotBeroperasi = 6;

for ( let noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++ ) { //pengulangan angkot 1 sampai 10

    if ( noAngkot <= 6 ) { // no lebih kecil sama dengan 6 lakukan baris dibawah
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.');
    } else if ( noAngkot === 8 ) { // no sama dengan 8 lakukan baris dibawah
        console.log('Angkot No. ' + noAngkot + ' sedang lembur.');
    } else { // kalau else tidak perlu pakai kondisi lagi
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi.')
    }

}