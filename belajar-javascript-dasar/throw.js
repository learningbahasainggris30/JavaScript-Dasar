function bagi(a, b) {
    if (b === 0) {
        throw new Error("Tidak bisa membagi dengan nol!");
    }
    return a / b;
}

try {
    console.log(bagi(10, 2)); // 5
    console.log(bagi(10, 0)); // Error dilempar
} catch(error) {
    console.log("Terjadi kesalahan:", error.message);
}
// Output: 
// 5
// Terjadi kesalahan: Tidak bisa membagi dengan nol!