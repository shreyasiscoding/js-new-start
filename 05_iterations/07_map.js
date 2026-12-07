// maps // everything will return and not like filter jisme condition tru wale hi return honge
// map will iterate to all elements 

const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//const newNums = myNumers.map( (num) => { return num + 10})


//chaining
const newNums = myNumers
               .map( (num) => num * 10) //iska result second chain mai pass ho jayega
               .map( (num) => num + 1) // isme 10,20... pass hoga
               .filter( (num) => num >= 40)


console.log(newNums);

 


