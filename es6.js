
// Template Literals


let nme = "Avisha";

console.log(`Hello, ${nme}! Welcome to JavaScript.`);

// Arrow Function


const greetMessage = (nme) => `Hello ${nme}`;

console.log(greetMessage("Avisha"));

// Object Destructuring


let student = {
  name: "Avisha",
  age: 19,
  course: "BTech CSE"
};

let { age, course } = student;

console.log(age);
console.log(course);

// Array Destructuring


let colors = ["Red", "Blue", "Green"];

let [firstColor, secondColor] = colors;

console.log(firstColor);
console.log(secondColor);


// Spread Operator - Copy Array


let arr1 = [1, 2, 3];

let arrCopy = [...arr1];

console.log(arrCopy);


// Spread Operator - Merge Arrays


let arr2 = [4, 5, 6];

let mergedArray = [...arr1, ...arr2];

console.log(mergedArray);


// Spread Operator - Merge Objects


let obj1 = {
  name: "Avisha"
};

let obj2 = {
  city: "Rishikesh"
};

let mergedObject = {
  ...obj1,
  ...obj2
};

console.log(mergedObject);

// Default Parameters


function welcome(user = "Guest") {
  return `Welcome ${user}`;
}

console.log(welcome());

console.log(welcome("Avisha"));


// Rest Parameters


function displayNumbers(...numbers) {
  console.log(numbers);
}

displayNumbers(10, 20, 30);

// Sum using Rest Parameters


function sum(...numbers) {
  let total = 0;

  for (let num of numbers) {
    total += num;
  }

  return total;
}

console.log(sum(10, 20, 30, 40));


// User Object Practice


let user = {
  name: "Avisha",
  age: 19,
  city: "Dehradun"
};

// Template Literal

console.log(
  `My name is ${user.name}, I am ${user.age} years old and I live in ${user.city}.`
);

// Object Destructuring

let {
  name: userName,
  age: userAge,
  city
} = user;

console.log("Name:", userName);
console.log("Age:", userAge);
console.log("City:", city);

// Spread Operator

let updatedUser = {
  ...user,
  course: "BTech CSE"
};

console.log("Updated User:", updatedUser);

// Default Parameters

function greet(username = "Guest") {
  console.log(`Hello, ${username}!`);
}

greet();

greet(user.name);


// Array of Student Objects

let students = [
  {
    name: "Avisha",
    age: 19,
    course: "BTech CSE"
  },
  {
    name: "Ayushi",
    age: 21,
    course: "BCA"
  },
  {
    name: "Aman",
    age: 18,
    course: "BSc"
  }
];

// Display all students

console.log("All Students:");

console.log(students);

// Filter students above age 18

let filteredStudents = students.filter(
  student => student.age > 18
);

console.log("Students Above 18:");

console.log(filteredStudents);

// Create array of names using map()

let studentNames = students.map(
  student => student.name
);

console.log("Student Names:");

console.log(studentNames);