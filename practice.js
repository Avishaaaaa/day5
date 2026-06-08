
// Array Methods 


let hobbies = ["Reading", "Coding", "Music", "Traveling"];

console.log("My Hobbies:", hobbies);

// Add a hobby
hobbies.push("Photography");
console.log("After Adding a Hobby:", hobbies);

// Remove last hobby
hobbies.pop();
console.log("After Removing Last Hobby:", hobbies);

// Add hobby at beginning
hobbies.unshift("Drawing");
console.log("After Adding at Beginning:", hobbies);

// Remove first hobby
hobbies.shift();
console.log("After Removing First Hobby:", hobbies);

// Check if Coding exists
console.log("Do I like Coding?", hobbies.includes("Coding"));



// String Methods 


let introduction = "  Hello, I am Avisha Aswal  ";

console.log("Original Text:", introduction);

console.log("Length:", introduction.length);

console.log("Trimmed Text:", introduction.trim());

console.log("Uppercase:", introduction.toUpperCase());

console.log("Contains Avisha?", introduction.includes("Avisha"));

console.log("Updated Text:", introduction.replace("Avisha", "Avish"));


// Object Operations 


let student = {
  name: "Avisha Aswal",
  age: 19,
  course: "BTech CSE"
};

console.log("Student Details:", student);

// Add new property
student.city = "Dehradun";

// Update age
student.age = 20;

// Delete course
delete student.course;

// Check property
console.log("Has Name Property?", student.hasOwnProperty("name"));

console.log("Updated Student:", student);



// Template Literals


console.log(
  `Hi, my name is ${student.name}. I am ${student.age} years old and I live in ${student.city}.`
);


// Object Destructuring


let { name, age, city } = student;

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);



// Spread Operator


let studentProfile = {
  ...student,
  college: "UPES"
};

console.log("Student Profile:", studentProfile);