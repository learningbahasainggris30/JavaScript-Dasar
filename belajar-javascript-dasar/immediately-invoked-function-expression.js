(function() {
  let pesan = "Ini di dalam IIFE!";
  console.log(pesan);
})();
// console.log(pesan); // Error: pesan is not defined (variabel terenkapsulasi)
