let jmlAngkot = 10;
let angkotBeroperasi = 6;


// mengunakan pengkondisian didalam pegulangan
for ( let noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++ ) { // pengulangan dari noAngkot 1 sampai jmlAngkot 10

    if ( noAngkot <= 2 && noAngkot !== 5 ) { // pengkondisian, jika noAngkot kurang dari sama dengan 2 dan tidak sama dengan 5
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.'); // maka angkot beroperasi
    } else if( noAngkot === 7 || noAngkot === 10) { // pengkondisian, jika noAngkot sama dengan 7 atau 10
        console.log('Angkot No. ' + noAngkot + ' sedang lembur.'); 
    } else if ( noAngkot === 9 || noAngkot === 8) { // pengkondisian, jika noAngkot sama dengan 8 atau 9
        console.log('Angkot No. ' + noAngkot + ' sedang dicuci.'); 
    }
     else { // selain itu
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi.'); // selain itu angkot tidak beroperasi
    }

}