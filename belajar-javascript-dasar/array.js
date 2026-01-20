// contoh mengakses array bersarang (multi-dimensional array)
let myArr = ['hai', 78, true, ['apel', 'jeruk', ['pisang', 'mangga']]];
console.log(myArr[3][2][1]); // "mangga"




// contoh mengakses array bersarang (multi-dimensional array)
var myArr3 = ['teks', 2, false, [4, 5, 6]];
console.log(myArr3[3][2]);




// tes
// let arr = ["satu", "dua", "tiga"];
// arr[1] = undefined;
// console.log(arr);




// tes
// let arr = ["satu", "dua", "tiga"];
// for ( let i = 0; i < 3; i++ ) {
//     console.log(arr[i]);
// }

// ini method length
let ngetes = ["bagus", "suci", "lina", "dina", "arka", "budi", "citra", "rara", "nina", "mega"];
for ( let b = 1; b < ngetes.length; b++ ) {
    console.log("siswa ke-" + b + ":" + ngetes[b]);
}




// ini method join
var arr = ["budi", "citra", "rara", "nina"];
console.log(arr.join("-"));



// ini pop dan push
// cara pengunaaan arr.pop ini menghapush satu dari belakang
// kalau push menambah cara penggunaan arr.push("haris", "bagoes")
// kalau unshif itu menambah di depan nya penggunaan arr.unshift("daddy")
// kalau shift menghapus elemen paling depan penggunaan arr.shift()