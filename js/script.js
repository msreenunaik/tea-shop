let teaCost = 15
let samosaCost = 12

let quantityTea = Number(prompt("Enter Tea Count"))
let quantitySamosa = Number(prompt("Enter Samosa Count"))

let bill = (quantityTea * teaCost) + (quantitySamosa * samosaCost)
let custAmount = Number(prompt("Enter Customer Given Amount"))

let customerChange = custAmount - bill
console.log("Bill: " + bill)
Bill: 66

console.log("Change: " + customerChange)
Change: 34
