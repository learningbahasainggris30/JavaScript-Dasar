function Angkot (sopir, trayek, penumpang, kas) {
    this.sopir = sopir;
    this.trayek = trayek;
    this.penumpang = penumpang;
    this.kas = kas;
}
// dan dibawah ini itansiasi
let angkot1 = new Angkot("daffa", ["penggung", "klaten"], [], 0);
let angkot2 = new Angkot("")