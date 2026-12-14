let age = 16;

// check driving eligibility
let canDrive = age >= 16 ? "Yes, you can drive." : "No, you cannot drive yet.";
console.log(canDrive);

// Check grade status
let grade = 85;
let result = grade >= 50 ? "Pass" : "Fail";
console.log("Result: " + result);

// Nested ternary operator example
let user = {
    profile : {
        name : "Phern Sopheng",
    },
};
console.log(user?.profile);
console.log(user?.address?.city);

// function
function funtionName(parameter){
    // block code 
}
const functionName = (parameter) => {
    // block code
}
function greet(name){
    return `Hello, ${name}!`;
}
console.log(greet("Phern Sopheng")) ;

// array 
let fruits = ["Apple", "Banana", "Cherry"];
fruits.pop(); // Removes the last element
fruits.push("Orange"); 
console.log('fruits:', fruits); // Output: ["Apple", "Banana", "Orange"]

// object
let person = {
    name: "Phern Sopheng",
    age: 18,
    isStudent: true
};
console.log(person.name); // Accessing object property
console.log('Person obj: ', person); // Accessing object property using bracket notation

// For...of loop
const numbers = [1, 2, 3, 4, 5];
for (let num of numbers){
    console.log(num);
}

// For...in loop
const persons = {name: "Phern Sopheng", age: 19, isStudent: true};
for (let key in persons){
    console.log(`${key}: ${persons[key]}`);
}

// ForEach loop
const colors = ["Red", "Green", "Blue"];
colors.forEach(function(color){
    console.log(color);
}); 
const cars = ["Toyota", "Honda", "Ford"];
cars.forEach((car, index) => {
    console.log(`${index}: ${car}`);
});