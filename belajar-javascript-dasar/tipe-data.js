// - Tipe Data Primitif (7 jenis) Nilainya tidak bisa diubah langsung (immutable)

//      - String
//                -  "Halo", 'JavaScript', `template`
//      - Number
//                -  42 itu Integer (Bilangan Bulat), 3.14 itu Floating Point (Desimal), NaN Not a Number (hasil perhitungan gagal), Infinity Angka tak terhingga.
//                  console.log(10 / 0);     // Infinity
//                  console.log("a" * 3);   // NaN

//      - Boolean
//                - true, false
//                  let lulus = true;

//                  if (lulus) {
//                    console.log("Selamat!");
//                  }

//      - Undefined
//                -  let x; // x adalah undefined Variabel sudah dibuat tapi belum diberi nilai
//      - Null
//                -  null
//                  let y = null; // y tidak memiliki nilai 
//      - Symbol
//                - Symbol('deskripsi')
//                  let sym1 = Symbol('id');
//                  let sym2 = Symbol('id');
//                  console.log(sym1 === sym2); // false, karena setiap Symbol itu unik
//      - BigInt
//                -  9007199254740991n
                    // 10n + 5   // ❌ error
                    // 10n + 5n // ✅
                    // BigInt tidak bisa dicampur dengan Number




// - Tipe Data Primitif (1 jenis) Nilainya bisa diubah (mutable)

//      - Object
//                - {}, [] ini array, new Date(), function(){}
                // let siswa = {
                //     nama: "Haris",
                //     umur: 17,
                //     lulus: true
                // };
                // console.log(siswa.lulus);

//                - Array
                // let angka = [1, 2, 3, 4, 5]; //karena di mulai angka 0 maka 3 ada di index 2
                // console.log(angka[2]); // 3