const sum = (a,b) => a+b;
const mul = (a,b) => a*b;
const g =9.8;
const PI = 3.14;

//Approach 1
module.exports = "123";

//Approach 2
let obj = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI
}
module.exports = obj;
//module exports works as exporting information, 
//basically it gives the information stored in module.exports to other files.

//Approach 3
module.exports = {
    sum: sum,
    mul: mul,
    g: g,
    PI: PI
}

//Approach 4
module.exports.sum = (a,b) => a+b;
module.exports.mul = (a,b) => a*b;
module.exports.g =9.8;
module.exports.PI = 3.14;

//Short form of module
exports.sum = (a,b) => a+b;
exports.mul = (a,b) => a*b;
exports.g =9.8;
exports.PI = 3.14;