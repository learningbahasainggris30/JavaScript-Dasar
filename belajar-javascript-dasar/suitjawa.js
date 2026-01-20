// menangkap pilihan player
let p = prompt("Pilih :gajah, semut, orang");

// menangkap pilihan computer
// membangkitkan bilangan random
let comp = Math.random();
console.log(comp);

if( comp < 0.49 ) {
    comp = "gajah";
} else if ( comp >= 0.50 && comp < 0.80 ) {
    comp = "semut";
} else {
    comp = "orang";
}
console.log(comp);

let hasil = "";
// menentukan rules
if( p == comp ) {
    hasil = "SERI!";
} else if( p == "gajah" ) {
    // if( comp == "orang" ) {
    //     hasil = "MENANG!";
    // } else {
    //     hasil = "KALAH!";
    // }
    hasil = ( comp == "orang" ) ? "MENANG!" : "KALAH!";
} else if( p == "orang" ) {
    hasil = ( comp == "gajah" ) ? "KALAH!" : "MENANG!";
} else if( p == "semut" ) {
    hasil = ( comp == "orang" ) ? "KALAH!" : "MENANG!";
} else {
    hasil = "Memasukan pilihan yang salah!";
}

// tampilkan hasilnya
alert("Kamu memilih : " + p + " dan komputer memilih : " + comp + "\nMaka hasilnya : Kamu " + hasil);