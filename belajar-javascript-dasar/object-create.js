// Method ini membuat object baru dengan prototype yang ditentukan. Berguna untuk inheritance dan membuat object yang mewarisi properti dari object lain.
// Kelebihan: Kontrol penuh atas prototype chain, cocok untuk inheritance patterns, bisa mengatur property descriptors (writable, enumerable, configurable).
const personPrototype = {
  greet: function() {
    console.log("Hello, I'm " + this.name);
  }
};

const person = Object.create(personPrototype);
person.name = "John";
person.age = 30;

person.greet(); // "Hello, I'm John"

// Atau dengan properti langsung
const person2 = Object.create(personPrototype, {
  name: { value: "Jane", writable: true },
  age: { value: 25, writable: true }
});