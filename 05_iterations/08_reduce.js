// reduce //used for shopping Cart
// accumulator and current value
const myNums = [1, 2, 3]

const myTotal = myNums.reduce(function (acc, currval) {
    console.log(`acc : ${acc} and currval : ${currval}`);
    return acc + currval
}, 0) // 0 is the initial value that is given to accumulator (acc) in start
console.log(myTotal);

//can also write like this
const myTotal1 = myNums.reduce( (acc, curr) => acc + curr, 0)

console.log(myTotal1);

//example

const shoppingCart = [ 
    {
        itemName: "js course",
        price: 3000
    },
    {
        itemName: "python course",
        price: 9000
    },
    {
        itemName: "webdev course",
        price: 7000
    }
]
const myTotal2 = shoppingCart.reduce( (acc, item) => acc + item.price, 0)
console.log(myTotal2);
