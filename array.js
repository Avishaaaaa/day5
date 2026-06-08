
let cities = ["Delhi", "Mumbai", "Dehradun", "Rishikesh", "Jaipur"];

console.log( cities);

// Add a new city
cities.push("Chandigarh");
console.log( cities);

// Remove the last city
cities.pop();
console.log(cities);

// Remove the first city
cities.shift();
console.log( cities);

// Check if a specific city exists
console.log("Is Jaipur present?", cities.includes("Jaipur"));

// Find the index of a city
console.log("Index of Rishikesh:", cities.indexOf("Rishikesh"));

//  copy of part of the array using slice()
let copiedCities = cities.slice(1, 3);
console.log( copiedCities);

// Remove and add items using splice()
cities.splice(1, 1, "Haridwar", "Pune");
console.log( cities);

// Sort the array alphabetically
cities.sort();
console.log("After Sort:", cities);

//  Reverse the array order
cities.reverse();
console.log("After Reverse:", cities);

// Create an array containing 5 technology names
let technologies = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

console.log("Original Array:", technologies);

// Add a new technology using push()
technologies.push("Python");
console.log("After Push:", technologies);

// Remove the last item using pop()
technologies.pop();
console.log("After Pop:", technologies);

// Add an item at the beginning using unshift()
technologies.unshift("Java");
console.log("After Unshift:", technologies);

// Remove the first item using shift()
technologies.shift();
console.log("After Shift:", technologies);

// Check if a technology exists using includes()
console.log("Does Python exist?", technologies.includes("Python"));

// Display the final array
console.log("Final Array:", technologies);
