// find the count of such numbers which are greater than both of its neighbors ->
let arr1 = [1, 2, 1, 5, 6, 10, 4, 9, 6, 0, 5, 4];
let num_greater_than_both_neighbor = 0;
for (let i = 1; i < arr1.length; i++) {
  if (arr1[i] > arr1[i - 1] && arr1[i] > arr1[i + 1]) {
    num_greater_than_both_neighbor += 1;
  }
}
console.log(
  `count of numbers which are greater than its neighbor - ${num_greater_than_both_neighbor}`,
);

// find the count of such numbers which themselves are odd but one of the neighbor is even ->
let arr2 = [1, 1, 1, 2, 5, 5, 6, 9];
let odd_With_Even_Neighbor = 0;
for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] % 2 == 1 && (arr2[i + 1] % 2 == 0 || arr2[i - 1] % 2 == 0)) {
    odd_With_Even_Neighbor += 1;
  }
}
console.log(
  `count of numbers which themselves are odd but one of the neighbor is even - ${num_greater_than_both_neighbor}`,
);

// find the count of such numbers whose one of the neighbor is prime number 3,5,7,11 ... -?

let arr3 = [1, 1, 1, 2, 5, 5, 6, 9];
let num_with_neighbor_prime = 0;
for (let i = 0; i < arr3.length; i++) {
  //   if () {
  //    // prime numnber check logic here
  //   }
}
console.log(
  `count of numbers whose one of the neighbor is prime number - ${num_with_neighbor_prime}`,
);

// print all the characters of string whose nexr element (right neighbor) is vowel "a,e,i,o,u". ->
let str1 = "character"; // output : "hrt"
let string_with_right_neighbor_vowel = "";

for (let i = 0; i < str1.length; i++) {
  if (
    str1[i + 1] === "a" ||
    str1[i + 1] === "e" ||
    str1[i + 1] === "i" ||
    str1[i + 1] === "o" ||
    str1[i + 1] === "u"
  ) {
    string_with_right_neighbor_vowel += str1[i];
  }
}

console.log(
  `char string with right neighbor is vowel -  "${string_with_right_neighbor_vowel}" `,
);

// check if given number is pallendrome or not ->
let N = 1221;
let reverse = 0;
let temp = N;
while (N > 0) {
  let rem = N % 10;
  reverse = reverse * 10 + rem;
  N = Math.floor(N / 10);
}
if (temp === reverse) {
  console.log(`numner is palindromic`);
} else {
  console.log(`numner is not palindromic`);
}
