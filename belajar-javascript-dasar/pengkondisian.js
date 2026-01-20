// di dalam kondisi memasukan nilai boolean atau ekspresi yang menghasilkan nilai boolean true/false, contohnya kondisi (cuaca === "cerah")
// else, artinya: "Kalau kondisinya benar lakukan, kalau salah lakukan yang lain.
let cuaca = "hujan";

if (cuaca === "cerah") {
    console.log("Ayo main ke luar!");
} else {
    console.log("Mending stay di rumah aja.");
}
// Output: Mending stay di rumah aja.


// lebih baik menggunakan else seperti di atas daripada menggunakan dua if terpisah seperti di bawah ini:
// let angka = 6;
// if (angka % 3 == 0) {
//     alert(angka + " adalah bilangan genap");
// }

// if (angka % 3 != 0) {
//     alert(angka + " adalah bilangan ganjil");
// }

// If-else (jika benar lakukan ini, jika salah lakukan itu)
// if (kondisi) {
//      kode jika true
// } else {
//      kode jika false
// }


const exsamScore = 25;

if (exsamScore >= 70) {
    console.log("Nilai Anda A");
} else {
    console.log("Nilai Anda B");
}


// Kalau kondisi di dalam if (...)benar (true) → jalankan kode di dalam blok if
// Kalau kondisi salah (false) → langsung lompat ke blok else dan jalankan kode di sana
// let umur = 19;

// if (umur > 17) {
//     console.log("Kamu sudah cukup umur buat bikin KTP.");
// } else {
//     console.log("Kamu belum cukup umur buat bikin KTP.");
// }
// Hanya ada satu yang dijalankan: entah blok if atau blok else. Tidak pernah keduanya sekaligus.


let nilaiSekolah = 80;

if (nilaiSekolah >= 70) {
    console.log("Selamat, Anda lulus!");
} else {
    console.log("Maaf, Anda harus mengulang tahun depan.");
}
// Output: Selamat, Anda lulus! Karena 80 >= 70 → true → masuk ke blok if.


let lapar = false;

if (lapar) {
    console.log("Makan dong!");
} else {
    console.log("Belum laper ya.");
}
// Karena lapar bernilai false → langsung ke else.


// Struktur If - Else If - Else
//if (kondisi pertama) {
    // jalankan ini kalau kondisi pertama BENAR
//} else if (kondisi kedua) {
    // jalankan ini kalau kondisi pertama SALAH, tapi kondisi kedua BENAR
//} else if (kondisi ketiga) {
    // jalankan ini kalau dua kondisi sebelumnya SALAH, tapi kondisi ketiga BENAR
//} else {
    // jalankan ini kalau SEMUA kondisi di atas SALAH
//}
// Penting: JavaScript memeriksa kondisi dari atas ke bawah, dan berhenti begitu menemukan yang true. Yang di bawahnya tidak dicek lagi.

// Contoh nyata
let umur1 = 17;

if (umur1 >= 18) {
    console.log("Dewasa");
} else if (umur1 >= 13) {
    console.log("Remaja");
} else {
    console.log("Anak-anak");
}
// Cek umur >= 18 → 15 >= 18? → false → lewati blok if
// Lanjut ke else if (umur >= 13) → 15 >= 13? → true → jalankan "Remaja"
// Karena sudah ketemu yang true, langsung selesai. Blok else di bawahnya diabaikan.
// coba
// umur = 20 → Output: Dewasa (karena kondisi pertama langsung true, yang bawah tidak dicek)
// umur = 10 → Output: Anak-anak (kedua kondisi atas false, baru masuk else)
// umur = 13 → Output: Remaja


// Contoh Lain: Nilai Sekolah
let nilai = 85;

if (nilai >= 90) {
    console.log("A");
} else if (nilai >= 80) {
    console.log("B");
} else if (nilai >= 70) {
    console.log("C");
} else if (nilai >= 60) {
    console.log("D");
} else {
    console.log("E");
}

// Output: B
// JavaScript cek dari atas ke bawah, dan begitu ketemu kondisi yang true, langsung jalankan blok itu dan SELESAI. Yang di bawahnya diabaikan total, meskipun sebenarnya juga true.
// Kenapa B, bukan C? Karena 85 ≥ 90? false → lanjut → 85 ≥ 80? true → langsung cetak B dan berhenti.
// boleh pakai banyak else if sebanyak yang dibutuhkan.
// else di paling bawah bersifat opsional (boleh tidak ada).

let umur = 17;
let punyaSIM = true;

if (umur >= 17 && punyaSIM) {
    console.log("Boleh nyetir sendiri");
} else {
    console.log("Belum boleh nyetir sendiri");
}
// Output: Boleh nyetir sendiri

let nilai8 = 80;

if (nilai8 > 90) {
  console.log("Lulus");
} else {
  console.log("Tidak lulus");
}




// melakukan pengkondisian didalam perulangan
let jmlAngkot = 10;
let angkotBeroperasi = 6;


// mengunakan pengkondisian didalam perulangan
for ( let noAngkot = 1; noAngkot <= jmlAngkot; noAngkot++ ) { // pengulangan dari noAngkot 1 sampai jmlAngkot 10

    if ( noAngkot <= 6 ) { // pengkondisian, jika noAngkot kurang dari sama dengan 6
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.'); // maka angkot beroperasi
    } else { // // kalau else tidak perlu pakai kondisi lagi
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi.'); // selain itu angkot tidak beroperasi
    }

}




let angka = prompt("Masukkan angka: "); // ini menghasilkan integer dalam bentuk string

if (angka % 2 === 0) {
    alert(angka + " adalah bilangan genap.");
} else if (angka % 2 === 1) {
    alert(angka + " adalah bilangan ganjil.");
} else {
    alert("Yang anda masukkan bukan angka.");
}
