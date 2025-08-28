const lodash = require("lodash");


const names = ["sanjid", "akash", "rifat","hasan","jabed"]
const capitalize = lodash.map(names, lodash.capitalize)

console.log(capitalize)