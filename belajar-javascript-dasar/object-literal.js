// Ini adalah cara paling sederhana dan paling sering digunakan. Anda mendefinisikan object dengan kurung kurawal {} dan langsung menambahkan properti-properti di dalamnya.
// Kelebihan: Sintaks sederhana, mudah dibaca, cocok untuk object yang hanya dibuat sekali.

const person = {
  name: "John",
  age: 30,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};

console.log(person.name); // "John"
person.greet(); // "Hello, my name is John"