let user = {
    nama: "Budi",
    kontak: null
};

// Kode Aman:
let kota = user.kontak?.kota; // Akan mengembalikan undefined, BUKAN error.

console.log(kota); // Output: undefined