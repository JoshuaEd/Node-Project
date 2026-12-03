const { readFile, writeFile } = require("fs");

readFile("./first.txt", "utf-8", (error, result) => {
  if (error) {
    console.log(error);
    return;
  }

  const first = result;

  readFile("./second.txt", "utf-8", (error, result) => {
    if (error) {
      console.log(error);
      return;
    }
    const second = result;
    

    writeFile(
      "./created.txt",
      `This file was created afterwards: ${first}, ${second}`,
      { flag: "a" },
      (error, result) => {
        if (error) {
          console.log(error);
          return;
        }
        console.log(result);
      },
    );
  });
});
