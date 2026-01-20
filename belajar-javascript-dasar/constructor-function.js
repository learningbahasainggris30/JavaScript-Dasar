// Menggunakan function sebagai template untuk membuat multiple object dengan struktur yang sama. Biasanya nama function dimulai dengan huruf kapital sebagai konvensi.
// Kelebihan: Bisa membuat banyak instance dari template yang sama. Keyword new menciptakan object baru dan mengikat this ke object tersebut.
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.greet = function() {
    console.log("Hello, I'm " + this.name);
  };
}

const person1 = new Person("John", 30);
const person2 = new Person("Jane", 25);

console.log(person1.name); // "John"
person2.greet(); // "Hello, I'm Jane"

