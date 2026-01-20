// Function adalah blok kode yang dapat digunakan kembali untuk melakukan tugas tertentu.
// Function membantu mengorganisir kode, menghindari pengulangan, dan membuat program lebih modular.


// function name(parameter1, parameter2, ... parameterN) {
//   ...body...
// }

// tes
function tambah(a, b) { // a, b adalah parameter
    let hasil = 0;
    for( let i = 0; i < arguments.length; i++ ) {
        hasil += arguments[i];
    }
    return hasil;
}
let coba = tambah (1, 2, 3, 4, 5); // 1, 3, 3, 4, 5 adalah argumen
console.log(coba); // 15




// tes
// function perkalian(a, b) {
//     return a * b;
// }

// let hasilKali = prompt("Masukkan angka yang akan dikalikan:");
// let angkaKali = prompt("Masukkan angka pengali:");
// let totalKali = perkalian(hasilKali, angkaKali);
// console.log("Hasil perkalian " + hasilKali + " dengan " + angkaKali + " adalah: " + totalKali);




// tes
function ditambah(x, y) {
    return x + y;
}

function dikali(x, y) {
    return x * y;
}

let hasil = dikali (ditambah(2, 3), ditambah(4, 5));
console.log(hasil); // Output: 45




// tes
function tambahP() {
    let hasilP = 0;
    for (var i = 0; i < arguments.length; i++) {
        hasilP += arguments[i];
    }
    return hasilP;
}

var totalP = tambahP(1, 2, 3, 4, 5);
console.log(totalP); // Output: 15




// tes
function tampilPesan (nama) {
    alert('halo' + nama);
}

tampilPesan('');




// tes
akuCoba("Halo Dunia!");

function akuCoba(pesan) {
    console.log(pesan);
}