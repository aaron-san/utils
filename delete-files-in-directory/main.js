const fs = require("fs");
const path = require("path");

// Toggle dry run mode: true = don't delete, just list
const dryRun = false;
// Replace with the path to your target directory
// const targetDirectory = path.resolve("C:/texlive/2024/texmf-dist/doc/fonts");
const targetDirectory = path.resolve("C:/texlive/2024");

let deletedFiles = [];
let totalBytesFreed = 0;

/**
 * Recursively finds (and optionally deletes) all .pdf files.
 * @param {string} dir - The root directory to start.
 */
function handlePdfFiles(dir) {
  fs.readdirSync(dir).forEach((item) => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      handlePdfFiles(fullPath);
    } else if (stat.isFile() && path.extname(item).toLowerCase() === ".pdf") {
      deletedFiles.push({ path: fullPath, size: stat.size });
      totalBytesFreed += stat.size;

      if (dryRun) {
        console.log(`[Dry Run] Found: ${fullPath}`);
      } else {
        try {
          fs.unlinkSync(fullPath);
          console.log(`Deleted: ${fullPath}`);
        } catch (err) {
          console.error(`Failed to delete: ${fullPath}`, err);
        }
      }
    }
  });
}

try {
  handlePdfFiles(targetDirectory);

  // Summary
  console.log(`\nSummary (${dryRun ? "Dry Run" : "Deleted"}) PDF Files:`);
  deletedFiles.forEach((file) => {
    console.log(`- ${file.path} (${(file.size / 1024).toFixed(2)} KB)`);
  });
  console.log(
    `\nTotal files ${dryRun ? "found" : "deleted"}: ${deletedFiles.length}`
  );
  console.log(
    `Total space ${dryRun ? "would be freed" : "freed"}: ${(
      totalBytesFreed /
      (1024 * 1024)
    ).toFixed(2)} MB`
  );
} catch (err) {
  console.error("Error handling PDF files:", err);
}
