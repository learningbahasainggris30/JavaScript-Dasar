let jmlAngkot = 10;
let angkotBeroperasi = 6;


// mengunakan pengkondisian didalam perulangan
for ( let noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++ ) { // pengulangan dari noAngkot 1 sampai jmlAngkot 10

    if ( noAngkot <= 6 ) { // pengkondisian, jika noAngkot kurang dari sama dengan 6
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.'); 
    } else { // // kalau else tidak perlu pakai kondisi lagi
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi.'); // selain itu angkot tidak beroperasi
    }

}