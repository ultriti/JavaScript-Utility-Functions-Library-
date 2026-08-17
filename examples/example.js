import {
  removeDuplicates,
  chunkArray,
  flattenArray,
  groupBy,
  sortBy,
  capitalize,
  capitalizeWords,
  slugify,
  reverseString,
  isPalindrome,
  formatDate,
  addDays,
  getDaysDifference,
  roundNumber,
  percentage,
  formatCurrency,
  formatINR,
} from "../src/index.js";

console.log("removeDuplicates:", removeDuplicates([1, 2, 2, 3, 4, 4]));
console.log("chunkArray:", chunkArray([1, 2, 3, 4, 5, 6], 2));
console.log("flattenArray:", flattenArray([1, [2, [3, 4]], 5]));
console.log(
  "groupBy:",
  groupBy(
    [
      { name: "Alice", department: "HR" },
      { name: "Bob", department: "IT" },
      { name: "Carol", department: "HR" },
    ],
    "department",
  ),
);
console.log(
  "sortBy:",
  sortBy(
    [
      { name: "Charlie", score: 12 },
      { name: "Alice", score: 25 },
      { name: "Bob", score: 18 },
    ],
    "score",
    "desc",
  ),
);
console.log("capitalize:", capitalize("hello world"));
console.log("capitalizeWords:", capitalizeWords("hello world from js"));
console.log("slugify:", slugify("Hello, World!"));
console.log("reverseString:", reverseString("javascript"));
console.log("isPalindrome:", isPalindrome("level"));
console.log("formatDate:", formatDate(new Date(2024, 0, 15), "YYYY-MM-DD"));
console.log("addDays:", addDays(new Date(2024, 0, 15), 10));
console.log(
  "getDaysDifference:",
  getDaysDifference(new Date(2024, 0, 10), new Date(2024, 0, 1)),
);
console.log("roundNumber:", roundNumber(12.34567, 2));
console.log("percentage:", percentage(25, 200));
console.log("formatCurrency:", formatCurrency(125000, "INR", "en-IN"));
console.log("formatINR:", formatINR(50000));
