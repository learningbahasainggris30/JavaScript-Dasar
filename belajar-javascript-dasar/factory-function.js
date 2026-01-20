// Function biasa yang mengembalikan object baru setiap kali dipanggil. Tidak menggunakan new keyword dan tidak menggunakan this.
// Kelebihan: Tidak perlu menggunakan new keyword (menghindari error jika lupa), mudah membuat private variables menggunakan closure, lebih fleksibel daripada constructor function.
function createPerson(name, age) {
  return {
    name: name,
    age: age,
    greet() {
      console.log(`Hello, I'm ${name}`);
    },
    // Private variable menggunakan closure
    getSecret() {
      const secret = "This is private";
      return secret;
    }
  };
}

const person1 = createPerson("John", 30);
const person2 = createPerson("Jane", 25);

person1.greet(); // "Hello, I'm John"