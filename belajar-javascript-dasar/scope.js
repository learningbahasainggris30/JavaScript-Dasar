// 1. Global Scope
var globalVar = "Saya global";

function contoh() {
    console.log(globalVar); // Bisa diakses
}

console.log(globalVar); // Bisa diakses




// 2. Function Scope (Local Scope)
function contoh() {
    var lokal = "Saya lokal";
    console.log(lokal); // Bisa diakses
}

console.log(lokal); // Error: lokal is not defined




// 3. Block Scope
if (true) {
    let blockVar = "Saya block scope";
    var functionVar = "Saya function scope";
    console.log(blockVar); // Bisa diakses
}

console.log(blockVar); // Error: blockVar is not defined
console.log(functionVar); // Bisa diakses (var tidak memiliki block scope)




// 4. Lexical Scope (Static Scope)
function luar() {
    let varLuar = "Dari luar";
    
    function dalam() {
        console.log(varLuar); // Bisa mengakses variabel dari fungsi luar
    }
    
    dalam();
}

luar(); // Output: "Dari luar"




// 5. Module Scope (ES6+)
// file: modul.js
let privateVar = "Private";
export let publicVar = "Public";

// file lain
import { publicVar } from './modul.js';
console.log(publicVar); // Bisa diakses
console.log(privateVar); // Error: tidak bisa diakses




