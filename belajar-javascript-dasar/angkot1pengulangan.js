let jmlAngkot = 2;
let noAngkot = 1;

while(noAngkot <= jmlAngkot) {
    console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.');
    // nilaiAwal = nilaiAwal + 1;    itu sama dengan nilaiAwal++;
    noAngkot++;
}



let hari = 2;
switch(hari) {
    case 1:
        console.log("Senin");
        break; // Keluar dari switch
    case 2:
        console.log("Selasa");
        break;
    case 3:
        console.log("Rabu");
        break;
    default:
        console.log("Hari lain");
}
// Output: Selasa






for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // Berhenti saat i = 5
    }
    console.log(i);
}
// Output: 0, 1, 2, 3, 4






for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
        continue; // Lewati angka genap
    }
    console.log(i);
}
// Output: 1, 3, 5, 7, 9 (hanya angka ganjil)