// 1. push() - Menambah elemen di akhir array
// let buah = ['apel', 'jeruk'];
// buah.push('mangga');
// console.log(buah);

// 2. pop() - Menghapus elemen terakhir
// let buah = ['apel', 'jeruk', 'mangga'];
// buah.pop();
// console.log(buah);

// 3. unshift() - Menambah elemen di awal array
// let buah = ['jeruk', 'mangga'];
// buah.unshift('apel');
// console.log(buah);

// 4. shift() - Menghapus elemen pertama
// let buah = ['apel', 'jeruk', 'mangga'];
// buah.shift();
// console.log(buah);

// 5. length - Menghitung jumlah elemen
// let buah = ['apel', 'jeruk', 'mangga'];
// console.log(buah.length);

// 6. concat() - Menggabungkan array
// let buah1 = ['apel', 'jeruk'];
// let buah2 = ['mangga', 'pisang'];
// let semua = buah1.concat(buah2);
// console.log(semua);

// 7. join() - Mengubah array jadi string
// let buah = ['apel', 'jeruk', 'mangga'];
// let text = buah.join(', ');
// console.log(text);

// 8. slice() - Memotong sebagian array (tidak mengubah array asli)
// let buah = ['apel', 'jeruk', 'mangga', 'pisang'];
// let potong = buah.slice(1, 3);
// console.log(potong);
// console.log(buah);

// 9. splice() - Menambah/menghapus elemen di tengah array
// let buah = ['apel', 'jeruk', 'pisang'];
// buah.splice(3, 0, 'pelem');
// console.log(buah);

// 10. indexOf() - Mencari posisi elemen
// let buah = ['apel', 'jeruk', 'mangga'];
// console.log(buah.indexOf('mangga'));
// console.log(buah.indexOf('durian'));

// 11. includes() - Mengecek apakah elemen ada
// let buah = ['apel', 'jeruk', 'mangga'];
// console.log(buah.includes('jeruk'));
// console.log(buah.includes('durian'));

// 12. find() - Mencari elemen pertama yang sesuai kondisi
// let angka = [5, 12, 8, 130, 44];
// let hasil = angka.find(x => x > 10);
// console.log(hasil);

// 13. findIndex() - Mencari index elemen yang sesuai kondisi
// let angka = [5, 12, 8, 130, 44];
// let index = angka.findIndex(x => x > 10);
// console.log(index);

// 14. forEach() - Melakukan sesuatu untuk setiap elemen
// let buah = ['apel', 'jeruk', 'mangga'];
// buah.forEach(item => {
//   console.log('Saya suka ' + item);
// });

// 15. map() - Membuat array baru dengan transformasi
// let angka = [1, 2, 3, 4];
// let kali2 = angka.map(x => x * 2);
// console.log(kali2);

// 16. filter() - Menyaring elemen sesuai kondisi
// let angka = [5, 12, 8, 130, 44];
// let besar = angka.filter(x => x > 10);
// console.log(besar);

// 17. reduce() - Menggabungkan semua elemen jadi satu nilai
// let angka = [1, 2, 3, 4];
// let total = angka.reduce((sum, x) => sum + x, 0);
// console.log(total);

// 18. some() - Mengecek apakah ada yang memenuhi kondisi
// let angka = [1, 2, 3, 4];
// let adaBesar = angka.some(x => x > 3);
// console.log(adaBesar);

// 19. every() - Mengecek apakah semua memenuhi kondisi
// let angka = [1, 2, 3, 4];
// let semuaBesar = angka.every(x => x > 0);
// console.log(semuaBesar);

// 20. sort() - Mengurutkan array
// let angka = [3, 1, 4, 1, 5];
// angka.sort((a, b) => a - b);
// console.log(angka);

// 21. reverse() - Membalik urutan array
// let angka = [1, 2, 3, 4];
// angka.reverse();
// console.log(angka);

// 22. flat() - Meratakan array bersarang
// let nested = [1, [2, 3], [4, [5, 6]]];
// let rata = nested.flat(2);
// console.log(rata);

// 23. fill() - Mengisi array dengan nilai tertentu
// let angka = [1, 2, 3, 4];
// angka.fill(3, 3, 3);
// console.log(angka);

// 24. toString() - Mengubah array jadi string
// let buah = ['apel', 'jeruk', 'mangga'];
// console.log(buah.toString());