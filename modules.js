const data = [
  2,
  4,
  534,
  5,
  6,
  5,
  234,
  74,
  "what",
  "is",
  "this",
  "hello",
  "world",
  234,
  5,
  6,
  7,
  8,
  9,
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
];

function filterNumbers(arr) {
  return arr.filter((item) => typeof item === "number");
}

//console.log(filterNumbers(data));

const os = require("os");
//console.log(os.uptime());

function systemInfo() {
  return (object = {
    name: os.hostname(),
    type: os.type(),
    platform: os.platform(),
    totalMem: os.totalmem(),
    freemem: os.freemem(),
  });
}
let object = {};
const result = systemInfo(object);
console.log(result);
