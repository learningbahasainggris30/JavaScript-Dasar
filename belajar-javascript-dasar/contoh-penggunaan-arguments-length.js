function contoh(a, b) {
  console.log("Jumlah parameter yang didefinisikan:", contoh.length); // Selalu 2
  console.log("Jumlah argumen yang diteruskan:", arguments.length);   // Tergantung pemanggilan

  // Looping semua argumen menggunakan arguments
  for (let i = 0; i < arguments.length; i++) {
    console.log("Argumen ke-" + i + ": " + arguments[i]);
  }
}

// Pemanggilan 1: dengan 2 argumen
contoh(10, 20);
// Output:
// Jumlah parameter yang didefinisikan: 2
// Jumlah argumen yang diteruskan: 2
// Argumen ke-0: 10
// Argumen ke-1: 20

// Pemanggilan 2: dengan 3 argumen (lebih banyak)
contoh(1, 2, 3);
// Output:
// Jumlah parameter yang didefinisikan: 2
// Jumlah argumen yang diteruskan: 3
// Argumen ke-0: 1
// Argumen ke-1: 2
// Argumen ke-2: 3

// Pemanggilan 3: dengan 1 argumen (lebih sedikit)
contoh("hanya satu");
// Output:
// Jumlah parameter yang didefinisikan: 2
// Jumlah argumen yang diteruskan: 1
// Argumen ke-0: hanya satu