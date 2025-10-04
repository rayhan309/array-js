let mamaBri = ["mama", "bri", "sister", "brother", "cousin"];

console.log(mamaBri);

console.log(mamaBri.length);

console.log(mamaBri.includes("bri")); // true

console.log(mamaBri.includes("uncle")); // false

if (mamaBri.includes("sister")) {
    console.log("sister is present");
} else {
    console.log("sister is not present");

}

// array isarray

console.log(Array.isArray(mamaBri)); // true
console.log(Array.isArray("harry")); // false