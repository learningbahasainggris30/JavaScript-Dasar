// 1. var (lama)
var nama = "Andi";
var nama = "Budi"; // boleh deklarasi ulang
nama = "Cici";     // boleh ubah nilai
console.log(nama); // "Cici"

// 2. let (modern, nilai bisa berubah)
let umur = 20;
umur = 21;         // boleh ubah nilai
// let umur = 22;  // Error! tidak boleh deklarasi ulang

{
  let umur = 15;   // variabel berbeda, hanya di block ini
  console.log(umur); // 15
}
console.log(umur); // 21 (yang di luar block)

// 3. const (modern, nilai tetap)
const jenisKelamin = "Laki-laki";
// jenisKelamin = "Perempuan"; // Error! tidak boleh ubah

const mobil = { merk: "Toyota", tahun: 2020 };
mobil.tahun = 2022;         // boleh ubah properti objek
console.log(mobil.tahun);  // 2022
// mobil = { merk: "Honda" }; // Error! tidak boleh ganti referensi