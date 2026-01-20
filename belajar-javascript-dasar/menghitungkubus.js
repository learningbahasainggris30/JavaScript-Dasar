// let a = 8;
// let b = 3;
// let volumeA;
// let volumeB;
// let total;

// volumeA = a * a * a;
// volumeB = b * b * b;

// total = volumeA + volumeB;
function jumlahVolumeDuaKubus(a, b) {
    let volumeA;
    let volumeB
    let total;

    volumeA = a * a * a;
    volumeB = b * b * b;
    total = volumeA + volumeB;

    return total;
}
console.log(jumlahVolumeDuaKubus(8, 3)); // 539
alert(jumlahVolumeDuaKubus(1, 2));
console.log(jumlahVolumeDuaKubus(1, 1)); // 2




// tes refactoring dari fungsi di atas
function jumlahVolumeDuaKubusRefactor(a, b) {
    return (a * a * a) + (b * b * b);
}
alert(jumlahVolumeDuaKubusRefactor(4, 5));