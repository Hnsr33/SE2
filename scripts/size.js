const fs = require("fs");
const path = require("path");

function getDirSize(dir) {
  let size = 0;

  function walk(current) {
    const stats = fs.statSync(current);
    if (stats.isDirectory()) {
      fs.readdirSync(current).forEach(f => walk(path.join(current, f)));
    } else {
      size += stats.size;
    }
  }

  walk(dir);
  return size;
}

function humanFileSize(bytes) {
  const thresh = 1024;
  if (Math.abs(bytes) < thresh) return bytes + " B";
  const units = ["KB","MB","GB","TB"];
  let u = -1;
  do {
    bytes /= thresh;
    ++u;
  } while (Math.abs(bytes) >= thresh && u < units.length - 1);
  return bytes.toFixed(2) + " " + units[u];
}

const dir = path.resolve(__dirname, "../build");
if (fs.existsSync(dir)) {
  console.log("Finished build with size:", humanFileSize(getDirSize(dir)));
} else {
  console.log("No build directory found.");
}
