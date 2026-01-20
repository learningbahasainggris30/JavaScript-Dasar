// const tambah = (a, b) => a + b;
// console.log(tambah(3, 4));





// Arrow function adalah bentuk singkat dari function expression
const tambah = (a, b) => {
    return a + b;
};

// Atau lebih singkat lagi (jika hanya 1 baris)
const kali = (a, b) => a * b;

// Jika hanya 1 parameter, tanda kurung bisa dihilangkan
const kuadrat = x => x * x;

console.log(tambah(3, 4));  // 7
console.log(kali(3, 4));    // 12
console.log(kuadrat(5));    // 25