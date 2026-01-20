let nilai = 70;

if(nilai >= 80) {
    console.log("Selamat Anda Lulus");
} else {
    console.log("Maaf Anda Tidak Lulus");
}





let n = 6; // Total baris
let s = "";

for (let i = 0; i <= n; i++) { // pengulangan untuk baris
    // 1. Tambahkan spasi di awal baris
    // Jumlah spasi = total baris dikurangi indeks baris saat ini
    for (let k = 0; k < n - i; k++) {
        s += " ";
    }

    // 2. Tambahkan bintang
    // Agar bentuknya lebih rapi seperti segitiga sama kaki, 
    // tambahkan spasi setelah setiap karakter "*"
    for (let j = 0; j <= i; j++) {
        s += "* "; 
    }

    s += "\n";
}

console.log(s);




let namaS = 6;

if(namaS <= 75) {
    console.log("Selamat Anda Tidak Lulus!");
} else {
    console.log("Maaf Anda Lulus!");
}




// let n = 6; 
// let s = "";


// for (let i = n; i >= 0; i--) { 

//     for (let k = 0; k < n - i; k++) {
//         s += " ";
//     }

//     for (let j = 0; j <= i; j++) {
//         s += "* "; 
//     }

//     s += "\n";
// }

// console.log(s);