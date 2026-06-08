// String
let sentence = "   Hello I am Avisha Aswal   ";

//  Find length
console.log("Length:", sentence.length);

//  Convert to uppercase
console.log("Uppercase:", sentence.toUpperCase());

//  Convert to lowercase
console.log("Lowercase:", sentence.toLowerCase());

//  Remove extra spaces
let trims = sentence.trim();
console.log("Trimmed:", trims);

//  Check if a word exists
console.log("Contains Avisha:", trims.includes("Avisha"));

//  Replace one word with another
console.log(trims.replace("Avisha", "Avish"));

//  Check if string starts with a specific letter
console.log("Starts with H:", trims.startsWith("H"));

//  Check if string ends with a specific letter
console.log("Ends with l:", trims.endsWith("l"));

//  Split sentence into words
console.log("Split:", trims.split(" "));

//  Extract part of string using slice()
console.log("Slice:", trims.slice(6, 10));

// Create a string containing your full name
let fullName = "Avisha Aswal";

// Convert to uppercase
let upperName = fullName.toUpperCase();

// Convert to lowercase
let lowerName = fullName.toLowerCase();

// Find the length of the string
let nameLength = fullName.length;

// Check if it contains a specific word
let containsAvisha = fullName.includes("Avisha");

// Replace part of the string with another value
let newName = fullName.replace("Avisha", "Diya");

// Display all outputs
console.log("Original Name:", fullName);
console.log("Uppercase:", upperName);
console.log("Lowercase:", lowerName);
console.log("Length:", nameLength);
console.log("Contains 'Avisha'?", containsAvisha);
console.log("After Replace:", newName);