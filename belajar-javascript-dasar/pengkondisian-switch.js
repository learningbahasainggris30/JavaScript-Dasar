// ===================================== hanya bisa memasukan value didalam case nya ================================================================
//  ========================================================== kalau break langsung keluar ============================================================================
// switch sangat cocok kalau kita punya satu variabel yang ingin dibandingkan dengan banyak nilai tetap.
let hari = 7;
let namaHari;

switch (hari) {
    case 1:
        namaHari = "Senin";
        break;
    case 2:
        namaHari = "Selasa";
        break;
    case 3:
        namaHari = "Rabu";
        break;
    case 4:
        namaHari = "Kamis";
        break;
    case 5:
        namaHari = "Jumat";
        break;
    case 6:
        namaHari = "Sabtu";
        break;
    case 7:
        namaHari = "Minggu";
        break;
    default:
        namaHari = "Hari tidak valid";
}

console.log(namaHari); // Output: Rabu




// switch adalah alternatif dari if - else if - else yang lebih rapi dan mudah dibaca ketika kita membandingkan satu nilai yang sama dengan banyak kemungkinan nilai tetap (misalnya: hari dalam seminggu, kode status, pilihan menu, dll).
// Struktur sederhana:
// switch (tombolYangDitekan) {
//     case 1:
//         console.log("Kamu dapat Coca Cola");
//         break;
//     case 2:
//         console.log("Kamu dapat Sprite");
//         break;
//     case 3:
//         console.log("Kamu dapat Fanta");
//         break;
//     default:
//         console.log("Minuman tidak tersedia");
// }





let tombol = 2;

switch (tombol) {
    case 1:
        console.log("Coca Cola");
        break;
    case 2:
        console.log("Sprite");
        break;
    case 3:
        console.log("Teh Botol");
        break;
    default:
        console.log("Ga ada minumnya");
}

// Output: Sprite
// Cocok dipakai kalau satu variabel dibandingin dengan nilai-nilai tetap




// let angka = prompt("Masukkan angka: ");
// switch (angka) {
//     case "1":
//         alert("anda memasukan angka satu");
//         break;
//     case "2":
//         alert("anda memasukan angka dua");
//         break;
//     case "3":
//         alert("anda memasukan angka tiga");
//         break;
//     default:
//         alert("yang anda bukan angka satu, dua, atau tiga");
//         break;
// }




let item = prompt("Masukkan nama makanan/minuman: \n (contoh: nasi, daging, susu, hamburger, softdrink)");

switch ( item ) {
    case 'nasi' :
    case 'daging' :
        alert('Makanan SEHAT!');
        break;
    case 'susu' :
        alert('Minuman SEHAT!');
        break;
    case 'hamburger' :
        alert('Makanan TIDAK SEHAT!');
        break;
    case 'softdrink' :
        alert('Minuman TIDAK SEHAT!');
        break;
    default :
        alert('Makanan / minuman TIDAK DIKETAHUI!');
}




