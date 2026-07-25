// Problem 1. electricity bill calculation with fixed tax of 80 rs on each bill.
// First 50 units -> 3 rs / unit
// 51-150 units -> 5 rs / unit
// 151 or above -> 10rs / unit


// solution->
let N = 151; // Example units consumed
const tax = 80;
let bill = 0;
if (N <= 50) {
    bill = (N * 3) + tax;
} else if (N > 50 && N < 151) {
    bill = 50 * 3 + (N - 50) * 5 + tax;
} else {
    bill = 50 * 3 + (N - 50) * 5 + (N - 150) * 10 + tax;
}
console.log(` electricity bill ${bill} Rs`)