// Function Expression adalah fungsi/function yang disimpan dalam variabel.
const sapa = function(nama) {
    return "Halo, " + nama + "!";
};

console.log(sapa("Andi")); // Output: Halo, Andi!

// Function Expression juga bisa anonim (tanpa nama).
const kali = function(a, b) {
    return a * b;
};

console.log(kali(3, 4)); // Output: 12