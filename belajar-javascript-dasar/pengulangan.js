//  ======================================================== contoh penggunaan while loop =================================================================
// let ulang = true;

// while (ulang) {
//     console.log("Hello World!");
//     ulang = confirm("Ulangi lagi?"); 
// }
// confirm untuk menghentikan perulangan


// let nilaiAwal = 1;

// while (nilaiAwal <= 5) {
//     console.log('Hello World');
//     nilaiAwal++;
// }



// ======================================================= contoh penggunaan for loop =================================================
// for (inisialisasi; kondisi; increment/decrement) {
    // Blok kode yang akan diulang
// }

// Contoh sederhana
for (let i = 0; i < 5; i++) {
    console.log(`Iterasi ke-${i}`);
}
// Output:
// Iterasi ke-0
// Iterasi ke-1
// Iterasi ke-2
// Iterasi ke-3
// Iterasi ke-4




for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // Berhenti saat i = 5
    }
    console.log(i);
}
// Output: 0, 1, 2, 3, 4