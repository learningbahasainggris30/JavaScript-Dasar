let jumlahPengikut = 0;
let nilaiDefault = 10;

// Solusi: Operator ?? hanya mengambil nilai default jika yang kiri adalah null/undefined
let hasil = jumlahPengikut ?? nilaiDefault;

console.log(hasil); // Output: 0 (Nilai 0 dianggap valid dan dipertahankan)