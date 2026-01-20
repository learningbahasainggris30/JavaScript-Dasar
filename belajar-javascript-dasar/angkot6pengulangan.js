let jmlAngkot = 10;
let angkotBeroperasi = 6;

for ( let noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++ ) {

    if ( noAngkot <= 6 && noAngkot !== 5 ) { // “Jika noAngkot kurang dari atau sama dengan 6, dan noAngkot tidak sama dengan 5.” kondisi true unutk 1, 2, 3, 4, 6 dan false untuk 5
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.');
    } else if ( noAngkot === 8 || noAngkot === 10 || noAngkot === 5) {
        console.log('Angkot No. ' + noAngkot + ' sedang lembur.');
    } else {
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi.');
    }

}