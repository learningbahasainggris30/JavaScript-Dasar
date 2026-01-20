// Function Declaration adalah cara membuat fungsi dengan kata kunci function diikuti nama fungsi.
function sapa(nama) {
    return "Halo, " + nama + "!";
}

console.log(sapa("Budi")); // Output: Halo, Budi!




// Bisa dipanggil sebelum dideklarasikan (hoisting)
// Ini BISA jalan, meski fungsi dipanggil sebelum ditulis
console.log(tambah(5, 3)); // Output: 8

function tambah(a, b) {
    return a + b;
}