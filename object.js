//  Create a student object
let student = {
  name: "Avisha",
  age: 19,
  course: "BTech CSE"
};

// Display all keys
console.log("Keys:", Object.keys(student));

//  Display all values
console.log("Values:", Object.values(student));

//  Display all key-value pairs
console.log("Entries:", Object.entries(student));

//  Check if a property exists
console.log("Has city?", student.hasOwnProperty("city"));

//  Add a new property
student.city = "Rishikesh";
console.log("After Adding City:", student);

//  Update an existing property
student.age = 20;
console.log("After Updating Age:", student);

//  Delete a property
delete student.course;
console.log("After Deleting Course:", student);

//  Create a nested object
student.address = {
  city: "Dehradun",
  state: "Uttarakhand"
};

console.log("Nested Object:", student);

// 10. Access nested object values
console.log("City:", student.address.city);
console.log("State:", student.address.state);
console.log(student.address);

// Create a student object
let stu = {
  name: "Avisha",
  age: 19,
  course: "BTech CSE",
  city: "Dehradun"
};

// Display all keys
console.log("Keys:", Object.keys(stu));

// Display all values
console.log("Values:", Object.values(stu));

// Display key-value pairs
console.log("Entries:", Object.entries(stu));

// Check if a property exists
console.log("Has course property?", stu.hasOwnProperty("course"));