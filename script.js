// let n =5

// for(let i=0; i<n; i++){
//     console.log("Hiiii",i)
// }

// let args = process.argv
// for(let i =2; i<args.length; i++){
//     console.log("Hello to",args[i]);
// }

// const someValue = require("./math");
// console.log(someValue)

// ./ means we're accessing files in same directory/folder
//require basically is used to import or get the information stored in module.export

const math = require("./math")
console.log(math.mul(5,7))