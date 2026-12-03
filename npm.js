// Using lodash for the first time to flatten an array
// For naming convention lodash uses _ (underscore) as a variable name
const _ = require("lodash");

const arrays = [1, [2, [3, [5, [6, [7, [8, [9, [10]]]]]]]]];

class ArrayFlattener {
  constructor(arrays) {
    this.arrays = arrays;
    this.arrays = _.flattenDeep(this.arrays);
    console.log(this.arrays);
  }
}

new ArrayFlattener(arrays);

