// 1. Increment (++)
// Digunakan untuk menambah nilai variabel sebesar 1. 
// Contoh: Jika x = 5, maka x++ membuat nilai x menjadi 6.
// 2. Decrement (--)
// Digunakan untuk mengurangi nilai variabel sebesar 1. 
// Contoh: Jika x = 5, maka x-- membuat nilai x menjadi 4.

// Jenis 	    Penulisan	    Penjelasan
// Prefix	    ++x atau --x	Nilai diubah terlebih dahulu, baru kemudian digunakan dalam ekspresi.
// Postfix	    x++ atau x--	Nilai digunakan dalam ekspresi terlebih dahulu, baru kemudian diubah.

// == Post-increment (variabel++)
// let x = 5;
// let y = x++;  // y = 5, kemudian x menjadi 6
// console.log(x); // Output: 6
// console.log(y); // Output: 5

// Pre-increment (++variabel)
// let x = 5;
// let y = ++x;  // x menjadi 6, kemudian y = 6
// console.log(x); // Output: 6
// console.log(y); // Output: 6



// == Post-decrement (variabel--)
// let x = 5;
// let y = x--;  // y = 5, kemudian x menjadi 4
// console.log(x); // Output: 4
// console.log(y); // Output: 5

// Pre-decrement (--variabel)
// let x = 5;
// let y = --x;  // x menjadi 4, kemudian y = 4
// console.log(x); // Output: 4
// console.log(y); // Output: 4




// Perbedaan Utama Pre vs Post
// Operator	    Nama	        Cara Kerja	                Contoh
// ++x	        Pre-increment	Tambah dulu, lalu gunakan	let y = ++x;
// x++	        Post-increment	Gunakan dulu, lalu tambah	let y = x++;
// --x	        Pre-decrement	Kurangi dulu, lalu gunakan	let y = --x;
// x--	        Post-decrement	Gunakan dulu, lalu kurangi	let y = x--;




// 1. Loop dengan For
// Pre-increment dalam loop
// for (let i = 0; i < 5; ++i) {
//     console.log(i); // 0, 1, 2, 3, 4
// }

// Post-increment dalam loop (lebih umum)
// for (let i = 0; i < 5; i++) {
//     console.log(i); // 0, 1, 2, 3, 4
// }
// Hasil sama karena nilai i dicek dulu baru di-increment

// 2. Manipulasi Array 
// let arr = [1, 2, 3, 4];
// let index = 0;

// Ambil elemen, lalu increment index
// console.log(arr[index++]); // Output: 1 (index sekarang = 1)
// console.log(arr[index++]); // Output: 2 (index sekarang = 2)

// 3. Perbandingan
// let a = 5;
// let b = 5;

// Post-increment dalam ekspresi
// let result1 = a++ * 2;  // 5 * 2 = 10, lalu a = 6
// console.log(result1); // 10

// Pre-increment dalam ekspresi
// let result2 = ++b * 2;  // b = 6, lalu 6 * 2 = 12
// console.log(result2); // 12



// Penggunaan dalam Ekspresi Kompleks
let counter = 1;
let result = counter++ + ++counter * 2;
// Langkah-langkah:
// 1. counter++ = 1, counter menjadi 2
// 2. ++counter = counter menjadi 3, nilai = 3
// 3. 3 * 2 = 6
// 4. 1 + 6 = 7
console.log(result); // Output: 7
console.log(counter); // Output: 3


