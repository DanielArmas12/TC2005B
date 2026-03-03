/*
My first JavaScript program

Daniel Armas
2025-02-16
*/

"use strict";

console.log("Hello World");

// Use 'let' to declare variables
let name = "Daniel";

// Do not use 'var' to avoid possible problems
var surname = "Armas";

// Use 'const' to declare
const school = "Tec";

console.log(`Good job ${name}`);
console.log(`Your surname is ${surname}`);

function test(a, b) {
    return a + b;
}

console.log(test(1, 2));