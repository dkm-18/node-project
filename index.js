//hello wrold program
function print(message)
{
  console.log(message);
}
print("hello world");

//importing modules from module.js
//node js modules
//ecmascript modules work in node js tool
const calc = require("./module.js");
console.log("sum=",calc.add(5,6));
console.log("product=",calc.mult(5,6));

//object destructuring-an alternative method 
// for whatever is up side
const {add,mult}=require("./module.js");
console.log("sum=",add(7,6));
console.log("product=",mult(9,6));
