const {kill,f,name} = require("./call");

console.log("hello world");
let l=[1,2,3,4,5]
l.forEach((val,i)=>{
    console.log(val,i)
})
console.log("hello Node Mon")
console.log(f())
console.log(kill())
console.log(name)
