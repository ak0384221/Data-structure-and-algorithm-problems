// Question 1: How do you reverse a string in JavaScript?
function reverseStr1(string) {
  let name = "";
  for (let i = string.length - 1; i >= 0; i--) {
    name += string[i];
  }
  return name;
}
function reverseStr2(string) {
  return string.split("").reverse().join("");
}

// Question 2: How do you count the number of vowels in a string?
function countVowels1(str) {
  str = str.toLowerCase();
  let vowels = 0;
  for (let i = 0; i < str.length; i++) {
    if (
      str[i] == "a" ||
      str[i] == "e" ||
      str[i] == "i" ||
      str[i] == "o" ||
      str[i] == "u"
    ) {
      vowels++;
      console.log(str[i]);
    }
  }
  return vowels;
}
function countVowels2(str) {
  const vowels = "aeiou";
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

// Question 3: How do you find the sum of all elements in an array?
function sumOfArr(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
function sumOfArr2(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
function sumOfArr3(arr) {
  return arr.reduce((total, num) => total + num);
}

// Question 4: How do you find the maximum and minimum number in an array?
function findMaxMin(arr) {
  let max = arr[0];
  let min = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    } else if (arr[i] < min) {
      min = arr[i];
    }
  }
  return { max, min };
}
function findMaxMin2(arr) {
  return {
    max: Math.max(...arr),
    min: Math.min(...arr),
  };
}

// Question 5: How do you check if a string is a palindrome?
function palindromeChecker(str) {
  str = str.toLowerCase();
  let reversedStr = str.split("").reverse().join("");
  return str === reversedStr;
}
function palindromeChecker2(str) {
  str = str.toLowerCase();

  let str1 = "";
  for (let i = str.length - 1; i >= 0; i--) {
    str1 += str[i];
  }
  console.log(str, str1);
  return str === str1;
}

// Question 6: How do you check if a number is prime?
function checkPrime(num) {
  let divisor = [1];
  for (let i = 2; i <= num; i++) {
    if (num % i === 0) {
      divisor.push(i);
    }
  }
  if (divisor.length === 2) {
    return num + " is a prime number";
  } else {
    return num + " is not a prime number";
  }
}

// Question 7: How do you calculate the factorial of a number?
function makefactorial(num) {
  if (num < 0) return "factorial doesnt work on neg number";
  let fac = 1;
  for (let i = num; i > 0; i--) {
    fac *= i;
  }
  return fac;
}

// Question 8: How do you generate a Fibonacci series of 'n' terms?
function fibonacci(n) {
  let arr = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      arr.push(i);
    } else if (i === 1) {
      arr.push(i);
    } else {
      arr.push(arr[i - 1] + arr[i - 2]);
    }
  }
  return arr;
}

// Question 9: How do you remove duplicate elements from an array?
function removeDuplicates(arr) {
  let Newarr = [];
  for (let i = 0; i < arr.length; i++) {
    if (!Newarr.includes(arr[i])) {
      Newarr.push(arr[i]);
    }
  }
  return Newarr;
}
function removeDuplicates2(arr) {
  return [...new Set(arr)];
}

// Question 10: How do you count the occurrences of a character in a string?
function strOcc(str, char) {
  let number = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      number++;
    }
  }
  console.log(number);
}
function strOcc2(str, char) {
  let num = 0;
  for (let i of str) {
    i === char ? num++ : null;
  }
  console.log(num);
}
function strOcc3(str, char) {
  console.log(str.split(char).length - 1);
}

// Question 11: How do you find the maximum number in an array?
function findMax(arr) {
  console.log(Math.max(...arr));
}

// Question 12: How do you capitalize the first letter of each word in a sentence?
function capitalize(str) {
  let arr = str.split(" ");
  let final = [];

  for (let i = 0; i < arr.length; i++) {
    let newArr = arr[i][0].toUpperCase() + arr[i].slice(1);
    final.push(newArr);
  }

  console.log(final.join(" "));
}

// Question 13: How do you capitalize the first letter of each word using map?
function capitalize2(str) {
  let newArr = str.split(" ").map((word) => {
    return word[0].toUpperCase() + word.slice(1);
  });
  let final = newArr.join(" ");
  console.log(final);
}

// Question 14: How do you implement FizzBuzz from 1 to N?
function fizzBuzz(number) {
  let arr = [];
  for (let i = 1; i <= number; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      arr.push("fizzbuzz");
    } else if (i % 3 === 0) {
      arr.push("fizz");
    } else if (i % 5 === 0) {
      arr.push("buzz");
    } else {
      arr.push(i);
    }
  }
  console.log(arr);
}

// Question 15: How do you find the intersection of two arrays?
function arrIn(arr1, arr2) {
  let Intersetion = [];
  arr1.forEach((element) => {
    if (arr2.includes(element)) {
      Intersetion.push(element);
    }
  });
  console.log(Intersetion);
}

// Question 16: How do you generate a "likes" message based on array input?
function funSignature(arr) {
  let str = "";
  if (arr.length < 1) {
    str = "no one likes this";
  } else if (arr?.length === 1) {
    str = `${arr?.[0]} liked this`;
  } else if (arr.length === 2) {
    str = `${arr?.[0]} and ${arr?.[1]} liked this`;
  } else if (arr.length === 3) {
    str = `${arr?.[0]}  ${arr?.[1]} and ${arr?.[2]} liked this`;
  } else {
    str = `${arr?.[0]} , ${arr?.[1]} , ${arr?.[2]} and ${arr.length} others liked this`;
  }
  return str;
}

// Question 17: How do you check if all characters in a string are unique?
function uniqueChar(str) {
  let arr = [];
  let isUnique = true;
  let length = str.length;
  for (let i = 0; i < length; i++) {
    console.log(str[i]);
    if (!arr.includes(str[i])) {
      arr.push(str[i]);
    } else {
      isUnique = false;
    }
  }
  return isUnique;
}
function uniqueChar2(str) {
  const unique = {};
  let status = true;
  for (let i = 0; i < str.length; i++) {
    if (unique[str[i]]) {
      status = false;
    } else {
      unique[str[i]] = true;
    }
  }
  return { status, unique };
}
function uniqueChar3(str) {
  const seen = new Set();
  let status;

  for (let i = 0; i < str.length; i++) {
    if (seen.has(str[i])) {
      status = false;
    } else {
      seen.add(str[i]);
      status = true;
    }
  }
  return { status, seen };
}

// Question 18: How do you find the first non-repeating character in a string?
function findFirstNonRepeatingNumber(str) {
  const set = new Set();
  const NRA = [];

  for (let i = 0; i < str.length; i++) {
    if (!set.has(str[i])) {
      NRA.push(str[i]);
    } else {
      set.add(str[i]);
    }
    return NRA;
  }
}
