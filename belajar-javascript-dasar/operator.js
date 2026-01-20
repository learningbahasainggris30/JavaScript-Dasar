// 1. Arithmetic Operators (Aritmatika)
let a = 10;
let b = 3;

console.log("Penjumlahan:", a + b);        // 13
console.log("Pengurangan:", a - b);        // 7
console.log("Perkalian:", a * b);          // 30
console.log("Pembagian:", a / b);          // 3.3333...
console.log("Modulus:", a % b);            // 1 ini Modulo (sisa bagi)
console.log("Pangkat:", a ** b);           // 1000 (10 pangkat 3)
console.log("Increment:", ++a);            // 11
console.log("Decrement:", --b);            // 2

// Versi,Penempatan,Kapan Nilai Berubah
// Prefix,Operator di depan variabel (++a atau --b),"Nilai berubah dulu, baru digunakan (ditampilkan)."
// Postfix,Operator di belakang variabel (a++ atau b--),"Nilai digunakan dulu (ditampilkan), baru diubah."


// 2. Assignment Operators (Penugasan) selalu diambil dari hasil penugasan (assignment) yang terakhir kali dilakukan.
let x = 5;
x += 3;  // x = x + 3 
console.log("x += 3:", x); // Penjumlahan lalu tugas hasil 8

x -= 2;  // x = x - 2
console.log("x -= 2:", x); // Pengurangan lalu tugas hasil 6

x *= 4;  // x = x * 4
console.log("x *= 4:", x); // Perkalian lalu tugas hasil 24

x /= 3;  // x = x / 3
console.log("x /= 3:", x); // Pembagian lalu tugas hasil 8

x %= 5;  // x = x % 5
console.log("x %= 5 :", x); // Modulus lalu tugas hasil 3

x **=2; // x = x ** 2
console.log("x **=2 :", x); // Pangkat lalu tugas hasil 9


// 3. Comparison Operators (Perbandingan)
let num1 = 10; // Tipe data number
let num2 = "10"; // Tipe data string 

console.log("10 == '10':", num1 == num2);   // true (loose, ada konversi tipe) Operator == disebut Loose Equality (Kesamaan Longgar) karena mengabaikan tipe data saat membandingkan, hanya melihat nilainya saja.
console.log("10 === '10':", num1 === num2); // false (strict, tipe beda) Operator === disebut Strict Equality (Kesamaan Ketat) karena sangat disiplin dan hanya akan menghasilkan true jika kedua syarat ini terpenuhi: nilai sama dan tipe data sama.
console.log("10 != '10':", num1 != num2);   // false
console.log("10 !== '10':", num1 !== num2); // true
// Tips penting: Selalu pakai === dan !== di JavaScript biar tidak ada konversi tipe yang membingungkan.

console.log("5 > 3 :", 5 > 3);     // true
console.log("5 < 3 :", 5 < 3);     // false
console.log("5 >= 5 :", 5 >= 5);   // true Operator ini akan mengembalikan nilai true jika angka di sebelah kiri lebih besar daripada angka di kanan, ATAU jika keduanya sama persis.
console.log("5 <= 10 :", 5 <= 10); // true Operator ini akan mengembalikan nilai true jika angka di sebelah kiri lebih kecil daripada angka di kanan, ATAU jika keduanya sama persis.


// 4. Logical Operators (Logika)
let benar = true;
let salah = false;

console.log("true && false :", benar && salah); // false (AND)
console.log("true || false :", benar || salah); // true (OR) 
console.log("!true :", !benar);                 // false (NOT)

// Contoh short-circuit
console.log(false && anything()); // tidak error, karena kanan tidak dieksekusi
console.log(true || anything());  // tidak error, karena kanan tidak dieksekusi

function anything() {
  console.log("Ini tidak akan dicetak");
  return "apa saja";
}


// 5. String Concatenation dengan +
let nama = "Budi";
let umur = 25;
console.log("Nama saya " + nama + ", umur " + umur + " tahun."); 
// Nama saya Budi, umur 25 tahun.


// 6. Operator Lainnya
let obj = { nama: "Andi", kota: "Jakarta" };
console.log("'nama' in obj :", "nama" in obj);           // true
console.log("'email' in obj :", "email" in obj);         // false

let arr = [1, 2, 3];
console.log("arr instanceof Array :", arr instanceof Array); // true
console.log("arr instanceof Object :", arr instanceof Object); // true

// Optional Chaining (?.)
let user = { profil: { nama: "Cici" } };
console.log(user?.profil?.nama);     // "Cici"
console.log(user?.alamat?.kota);     // undefined (tanpa error)

// Nullish Coalescing (??)
let input = null;
let defaultNama = "Guest";
console.log(input ?? defaultNama);    // "Guest" (hanya jika null atau undefined)

// Comma Operator
let hasil = (1 + 2, 3 + 4, 5 + 6);
console.log("Comma operator:", hasil); // 11 (nilai terakhir)

// typeof
console.log(typeof 42);           // "number"
console.log(typeof "halo");       // "string"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof null);         // "object" (bug lama)
console.log(typeof {});           // "object"
console.log(typeof function(){}); // "function"