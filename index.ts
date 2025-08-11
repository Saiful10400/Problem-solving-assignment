// 1. Task: Find Maximum Value:
// Write a function that takes an array of numbers and returns the maximum value.

function findMaxValue(numbers: number[]): number | undefined {
  if (numbers.length === 0) return undefined;

  let max = numbers[0];
  for (const num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

// test.
const values = [10, 5, 20, 8];
console.log(findMaxValue(values));

// 2. Task: Unique Values
// Create an array of numbers with some duplicate values. Write a function to filter out the duplicate values and return a new array with only unique numbers. Print the result.

function uniqueValues(numbers: number[]): number[] {
  return Array.from(new Set(numbers));
}

// test.
const nums = [1, 3, 5, 3, 7, 1, 9];
const uniqueNums = uniqueValues(nums);
console.log(uniqueNums);

// 3.Task: Array Reduction
// Create an array of numbers. Write a function that uses the reduce method to calculate the sum of all even numbers in the array.

function sumEvenNumbers(numbers: number[]): number {
  return numbers.reduce((acc, curr) => {
    if (curr % 2 === 0) {
      return acc + curr;
    }
    return acc;
  }, 0);
}

// test
const arr = [1, 2, 3, 4, 5, 6];
console.log(sumEvenNumbers(arr));

// 4.Task: Find and Modify
// Write a function that searches an array of objects for a specific person by name. If found, modify their age property. Print the updated array.

interface Person {
  name: string;
  age: number;
}

function updateAgeByName(
  people: Person[],
  targetName: string,
  newAge: number
): Person[] {
  return people.map((person) => {
    if (person.name === targetName) {
      return { ...person, age: newAge };
    }
    return person;
  });
}

// test.
const people: Person[] = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
];

const updatedPeople = updateAgeByName(people, "Bob", 40);
console.log(updatedPeople);

// 5.Task: Object Manipulation
// Create an array of objects representing books with properties like title, author, and year. Write a function that takes the array and returns a new array with only the book titles. Print the result.

interface Book {
  title: string;
  author: string;
  year: number;
}

function getBookTitles(books: Book[]): string[] {
  return books.map((book) => book.title);
}

// test.
const books: Book[] = [
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
];

const titles = getBookTitles(books);
console.log(titles);
