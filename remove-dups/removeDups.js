const fs = require("fs");
const path = require("path");
// const sourceDir = "./files/SQL"; // Path to the source directory
const sourceDir = "E:/Aaron partial backup (2025 01 11)/Aaron"; // Path to the source directory

// Function to remove duplicate files
// If a filename has "(1)" or "(1)" and removing it gives us
// the filename of another file and both files have the same
// size, remove the duplicate with (1)
function removeDups(src) {
  // Read the directory contents
  const items = fs.readdirSync(src);
  // console.log(items);
  // Loop through each item in the directory (file name and extension or directory name)
  items.forEach((item) => {
    const fullPath = path.join(src, item);
    // Check if the item is a directory or a file
    const stat = fs.statSync(fullPath);
    // console.log(stat);
    if (stat.isDirectory()) {
      removeDups(fullPath);
    } else {
      // if (!stat.isDirectory()) {
      const itemMatch = item.match(/\(1\)/g);
      if (itemMatch && itemMatch.length > 1) {
        console.log(item);
      }
      if (itemMatch) {
        const origItem = item.replace(/\s?\(1\)/, "");
        console.log("original: ", origItem);
        // console.log(dupItem, origItem);
        // console.log(fullPath);
        const dupStat = fs.statSync(fullPath);
        // console.log(path.join(src, origItem));
        const origStat = fs.statSync(path.join(src, origItem));
        if (origStat.size === dupStat.size) {
          console.log(fullPath);
          fs.unlink(fullPath, function (err) {
            if (err) {
              throw err;
            }
          });
        }
      }
    }
  });
}

// Start removing duplicates
removeDups(sourceDir);
