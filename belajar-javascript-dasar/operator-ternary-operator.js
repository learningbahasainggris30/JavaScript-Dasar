// let umur = 17;
// let bolehNonton = umur >= 17 ? "Boleh naik gunung" : "Tidak boleh"
// console.log(bolehNonton);




let umur = 16;
let statusText = umur >= 18 ? "Boleh nyetir" : "Belum boleh nyetir";
console.log(statusText);
// Output: Belum boleh nyetir




let suhu = 32;
let keterangan = suhu > 35 ? "Panas banget!" :
                 suhu > 25 ? "Hangat" :
                 suhu > 15 ? "Sejuk" : "Dingin";

console.log(keterangan);
// Output: Hangat




let harga = 50000;
let total = harga + (harga > 100000 ? 0 : 5000); // ongkir gratis kalau >100rb
console.log("Total bayar: Rp" + total);




let nilai = 88;
let predikat;

if (nilai >= 85) {
    predikat = "Sangat Baik";
} else if (nilai >= 70) {
    predikat = "Baik";
} else {
    predikat = "Cukup";
}

console.log(predikat);