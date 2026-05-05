// ===============================
// STEP 2: var → let / const
// ===============================

// Before (old)
// var name = "John";

// After (ES6)
const name = "John";
let age = 25; // let because it may change

age = 26;

console.log("Name:", name);
console.log("Age:", age);


// ===============================
// STEP 3: Arrow Functions
// ===============================

// Before
// function add(a, b) {
//   return a + b;
// }

// After
const add = (a, b) => a + b;

console.log("Sum:", add(5, 3));


// ===============================
// STEP 4: Template Literals
// ===============================

// Before
// console.log("Hello " + name + ", you are " + age + " years old");

// After
console.log(`Hello ${name}, you are ${age} years old`);


// ===============================
// STEP 5: Modern ES6 Features
// ===============================

// 🔹 Destructuring
const person = {
  firstName: "Alice",
  lastName: "Smith",
  city: "Manila"
};

const { firstName, lastName, city } = person;

console.log(`Person: ${firstName} ${lastName} from ${city}`);


// 🔹 Spread Operator
const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4, 5];

console.log("Numbers:", newNumbers);


// 🔹 Default Parameters
const greet = (user = "Guest") => {
  console.log(`Welcome, ${user}!`);
};

greet("Mark");
greet(); // uses default


// ===============================
// EXTRA: Combined Example
// ===============================

const students = [
  { name: "Anna", score: 85 },
  { name: "Ben", score: 92 }
];

// Arrow + destructuring + template literal
students.forEach(({ name, score }) => {
  console.log(`${name} scored ${score}`);
});