// Task 1: Adding and Removing Elements
let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");   // add to end
fruits.shift();          // remove first
fruits.unshift("grape"); // add to beginning

console.log("Task 1:", fruits);

// Task 2: Query and Access
let colors = ["red", "blue", "green", "blue", "yellow"];

let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");

console.log("Task 2:", [includesResult, firstIndex, lastIndex]);

// Task 3: Combining Arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB);
allTeams.push("Eve");

console.log("Task 3:", allTeams);

// Task 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];

let middleNumbers = numbers.slice(1, 3); // 20,30

numbers.splice(3, 2, 60, 70); // replace last two

console.log("Task 4 middle:", middleNumbers);
console.log("Task 4 numbers:", numbers);

// Task 5: Sorting and Reversing
let scores = [85, 70, 95, 60, 75];

scores.sort((a, b) => a - b); // ascending
scores.reverse();

console.log("Task 5:", scores);