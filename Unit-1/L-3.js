// Problem 1. "Good Bad String" Remove consicutive string form given array.
function goodBadString(str) {
  let bag = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i + 1] !== str[i]) {
      bag += str[i];
    }
  }
  return bag;
}
console.log(
  "Problem 1 : remove consicutive string (good bad string) -",
  goodBadString("abbbba"),
);

// Problem 2. Lower to upper and upper to lower string convert.
// Input : AzDUut
// Output : aZduUT
function convertStringCase(str) {
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let answer = "";
  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < 26; j++) {
      if (str[i] == lower[j]) {
        answer += upper[j];
      } else if (str[i] == upper[j]) {
        answer += lower[j];
      }
    }
  }
  return answer;
}

console.log(`Problem 2 : string case convert -`, convertStringCase("AzDUut"));

// Problem 3. Pattern printing of N length.
// Input : N = 1
// Output : 0
// Input : N = 5
// Output :

// 0 1 0 3 0
// 1 1 1 3 1
// 2 1 2 3 2
// 3 1 3 3 3
// 4 1 3 3 4

function printPattenofNlength(N) {
  for (let i = 0; i < N; i++) {
    let ans = "";
    for (let j = 0; j < N; j++) {
      if (j % 2 == 0) {
        ans += i + " ";
      } else {
        ans += j + " ";
      }
    }
    console.log(ans);
  }
}
console.log("Problem 3 :");
printPattenofNlength(5);

// Problem 4. Generate substrings of given str.
function generateSubstring(str) {
  for (let i = 0; i < str.length; i++) {
    let bag = "";
    for (let j = i; j < str.length; j++) {
      bag += str[j];
      console.log(bag);
    }
  }
}
console.log("Problem 4 :");
generateSubstring("Harsh");

// Problem 5. Find the all substrings that starts and ends with the same characters.
// Input : naman
// Output :
// naman
// ama

function subStringWithSameChar(str) {
  for (let i = 0; i < str.length; i++) {
    let container = "";
    let bag = "";
    for (let j = i; j < str.length; j++) {
      container += str[j];
      if (
        container[0] === container[container.length - 1] &&
        container.length !== 1
      ) {
        bag = container;
        console.log(bag);
      }
    }
  }
}
console.log("Problem 5 :");
subStringWithSameChar("naman");
