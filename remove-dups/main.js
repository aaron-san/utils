const startTime = new Date();

const fs = require("fs");
const path = require("path");
// const ncp = require("ncp").ncp; // Using ncp for copy operation
const sourceDir = "C:/Users/user/Desktop/Aaron"; // Path to the source directory

const date = new Date();
const today = `${date.getFullYear()} ${(date.getMonth() + 1)
  .toString()
  .padStart(2, "0")} ${date.getDate()}`;
// console.log(ymd);
const destDir = `E:/Aaron partial backup (${today})/Aaron`; // Path to the destination directory

// Function to recursively copy files
function copyFiles(src, dest) {
  // Read the directory contents
  const items = fs.readdirSync(src);

  // Loop through each item in the directory
  items.forEach((item) => {
    const fullPath = path.join(src, item);
    const destPath = path.join(dest, item);

    // Check if the item is a directory or a file
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // Skip any directories named 'node_modules'
      if (item.toLowerCase() !== "node_modules") {
        // Make sure the destination directory exists, create if necessary
        if (!fs.existsSync(destPath)) {
          fs.mkdirSync(destPath, { recursive: true });
        }
        // Recurse into subdirectory
        copyFiles(fullPath, destPath);
      }
    } else {
      // Skip files containing 'node_modules' in their name
      if (!item.toLowerCase().includes("node_modules")) {
        // Make sure the destination directory exists, create if necessary
        const destDirPath = path.dirname(destPath);
        if (!fs.existsSync(destDirPath)) {
          fs.mkdirSync(destDirPath, { recursive: true });
        }
        // Copy file to destination
        fs.copyFileSync(fullPath, destPath);
      }
    }
  });
}

// Ensure the root of the destination directory exists
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

// Start copying files
copyFiles(sourceDir, destDir);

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
