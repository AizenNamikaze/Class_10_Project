// ========== Function Basics ==========

// 1) Write a function sayHello that logs "Hello, world!" to the console. Call it.
function sayHello() {
  console.log("Hello, world!");
}
sayHello();

// 2) Write a function greet(name) that takes one parameter and logs "Hello, <name>!".
function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("Kingston");

// 3) Write a function add(a, b) that returns the sum of two numbers. 
//    Call it with arguments 5 and 7, and log the result.
function add(a, b) {
  return a + b;
}
console.log(add(5, 7));//12

// 4) Write a function square(num) that returns the square of a number.
//    Test it with 4 and log the result.
function square(num) {
  return num * num;
}
console.log(square(4)); //16

const square = x => x * x;
console.log(square(4)); //16

// 5) Write a function getLength(arr) that takes an array and returns its length.
let arrNums = [1, 2, 3, 4, 5];

function getLength(arr){
  return arr.length;
}
console.log(getLength(arrNums)); //5


// ========== Parameters & Arguments ==========

// 6) Write a function getFullName(firstName, lastName) that returns a full name string.
//    Example: getFullName("Alice", "Smith") → "Alice Smith"
function getFullName(firstName, Lastname) {
    return firstName + "" + Lastname;
}
console.log(getFullName("Jason", "Voorheese")); //Jason Voorheese

// 7) Write a function multiply(x, y, z) that multiplies three numbers and returns the product.
const multiply = function (x, y, z) {
    return x *y * z;
}
console.log(multiply(5, 6, 7));

// 8) Fix the code: 
   function showMessage(msg) {
    let Message = msg;
     console.log(Message);
   }
   showMessage("Hi there!");

// ========== Return & Scope ==========

// 9) Write a function isEven(n) that returns true if the number is even, false otherwise.
function isEven(n) {
    return n % 2 === 0;
}
console.log(isEven(4), isEven(5)); //true
console.log(isEven(5)); //false

// 10) Write a function getDiscount(cartValue) that returns cartValue * 0.9 
//     if cartValue is greater than 100. Otherwise return cartValue.
function getDiscount(cartValue) {
    if (cartValue > 100) {
        return cartValue * 0.9;
    } else {
        return cartValue;
    }
    }
    console.log(getDiscount(155));//139.5
    console.log(getDiscount(90));//80


// 11) Inside a function, declare a local variable secret = "hidden". 
//     Try logging secret outside the function. What happens?
function revealSecret() {
    let secret = "hidden";
    console.log(secret);
}
revealSecret();

// ========== Loops + Functions ==========

// 12) Write a function sumArray(arr) that loops through an array and returns the total sum.
function sumArray(arr) {
    let total = 0;
    for (let num of arr) {
        total += num;
    }
    return total;
}
console.log(sumArray([1, 2, 3, 4, 5])); //15

// 13) Write a function findMax(arr) that loops through an array and returns the largest number.
function findMax(arr) {
    let max= arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}
console.log(findMax([3, 7, 2, 9, 4])); //9

// 14) Write a function printOdds(limit) that logs all odd numbers up to that limit.
function printOdds(limit) {
    for (let i = 1; i <= limit; i += 2) {
        console.log(i);
    }
    printOdds(10);
}
printOdds(10);

// ========== Debugging (Find & Fix Errors) ==========

15//) What’s wrong here?
    function addTwo(a, b) {
        return a + b;
    }
    console.log(addTwo(5, 6));
    // Fixed: Added missing value in console.log call

// 16) What happens here and why?
    // function test() {
    //     return;
    //     console.log("After return");
    // }
    // test();
// Fixed: The console.log is unreachable because it comes after the return statement

// 17) Fix the bug: 
    function greetUser(name) {
        console.log(Hello + ${name});
    }
    greetUser("Martin");
function greetUser(name) {
    console.log(`Hello ${name}`);
}
greetUser("Martin");

// ========== Mini Project ==========
// Write a function getAverageScore(scores) that:
//   - Accepts an array of numbers
//   - Loops through the array to find the total
//   - Returns the average
//   - If the array has a 0, return "Error: invalid score"
// Call it with [80, 90, 100] and log the result.

function getAverageScore(scores) {
    let total = 0;
    for (let ele of scores) {
        if (ele === 0) {
            return "Error: invalid score";
        }
        total += ele;
    }
    return total /= scores.length;
}
console.log(getAverageScore([80, 90, 100])); //90