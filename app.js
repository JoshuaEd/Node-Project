// console.log(__dirname);
// console.log(module);

// console.log(process);
// console.log(__filename);

require("./modules.js");

const { readFileSync, writeFileSync } = require("fs");

const first = readFileSync("./first.txt", "utf-8");
const second = readFileSync("./second.txt", "utf-8");

console.log(first, second);

writeFileSync("./text.txt", `This is the result : ${first}, ${second}`, {
  flag: "a",
});
