const startTime = new Date();

const fs = require("fs");
const path = require("path");
const sourceDir = `E:/Aaron partial backup (2025 01 11)`; // Path to the source directory

// Function to recursively count files
function countFiles(src, count = 0) {
  // Read the directory contents
  const items = fs.readdirSync(src);

  // Loop through each item in the directory
  items.forEach((item) => {
    const fullPath = path.join(src, item);

    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Skip any directories named 'node_modules' or '.git'
      if (!item.match(/(node_modules|\.git)/i)) {
        // Recurse into subdirectory and accumulate count
        count = countFiles(fullPath, count); // Capture the updated count
      }
    } else if (!fullPath.match(/\.tmp$/i)) {
      count += 1; // Increment count for valid file
    }
  });

  return count;
}

// Start copying files
const count = countFiles(sourceDir, 0);
console.log("####################################");
console.log("Total count of valid files: ", count);

let endTime = new Date();

// Calculate the difference in milliseconds
let timeDifference = endTime - startTime;

// Convert the difference to hours, minutes, and seconds
let hours = Math.floor(timeDifference / (1000 * 60 * 60));
let minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
let seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

console.log(
  `Time difference is ${hours} hours, ${minutes} minutes, and ${seconds} seconds.`
);
console.log("####################################");
