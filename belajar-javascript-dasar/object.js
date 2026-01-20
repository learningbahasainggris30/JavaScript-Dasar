// object adalah kumpulan nilai, yang memiliki nama kalau array kumpulan nilai yang memiliki index, array adalah variabel yanng lebih sakti kalau object adalah array yang lebih sakti
// let msh = {
//     nama : "Haris Bagus",
//     umur : 17,
//     ips : [3.20, 2.90, 3.99],
//     alamat : {
//         jalan : "Jl. Teratai No.66",
//         kota : "Klaten",
//         provinsi : "Jawa Tengah",
//     }
// };

// object literal
// let msh = {
//     nama : "Haryo Satriyo",
//     nrp : "0840329",
//     email : "Haryodrio@.ac.id",
//     jurusan : "informatika",
// }

// let msh2 = {
//     nama : "Miningo",
//     nrp : "019328712",
//     email : "Miningo@.ac.id",
//     jurusan : "informatika",
// }

// function declaration
// function buatobjectMahasiswa(nama, nrp, email, jurusan) {
//     let msh3 = {};
//     msh.nama = nama;
//     msh.nrp = nrp;
//     msh.email = email;
//     msh.jurusan = jurusan;
//     return msh;
// }
// let msh3 = buatobjectMahasiswa ("Haris", "03928412", "Harisbagoes@.ac.id", "teknik informatika");
// let msh4 = buatobjectMahasiswa ("Ronaldo", "09348726", "Ronaldo@.ac.id", "informasi");

// constructor ini sudah di buatkan variable sendiri dan return sendiri dan jika membuat constructor wajib menggunakan new
// function Mahasiswa(nama, nrp, email, jurusan) {

//     this.nama = nama;
//     this.nrp = nrp;
//     this.email = email;
//     this.jurusan = jurusan;

// }

// let msh4 = new Mahasiswa("Erik", "093428743", "Erik@gmail.com", "teknik elektro");





// cara 1 - function declaration
// jadi this pada function declaration mengembalikan object global
// function halo() {
//     console.log(this);
//     console.log("halo");
// }
// this.halo();





// cara 2 - object literal
// this mengembalikan object yang bersangkutan
let obj = {a : 10, nama : "Haris Bagus"};
obj.hallo = function(){
    console.log(this)
    console.log("hallo");
}

obj.hallo();





// cara 3 - constractor
function Halo() {
    console.log(this);
    console.log("halo");
}
let obj1 = new Halo();
let obj2 = new Halo();
// this mengembalikan object  yang baru di buat






// 1. contoh object dengan properti saja
// let siswa = {
//   nama: "Haris",
//   umur: 17,
//   jurusan: "RPL"
// };
// 
// console.log(siswa.nama);     // Haris
// console.log(siswa.umur);     // 17
// console.log(siswa.jurusan);  // RPL





// 2. contoh object dengan properti dan method
// let siswa = {
//   nama: "Haris",
//   umur: 17,
//   jurusan: "RPL",

//   perkenalan: function () {
//     return "Halo, nama saya " + this.nama;
//   }
// };

// console.log(siswa.perkenalan());





// 3. Method Mengubah Properti
let siswa = {
  nama: "Haris",
  umur: 17,

  ulangTahun: function () {
    this.umur += 1;
  }
};

console.log(siswa.umur); // 17
siswa.ulangTahun();
console.log(siswa.umur); // 18


// 📌 Penjelasan:

// Method bisa mengubah nilai properti

// this.umur += 1 → menambah umur







