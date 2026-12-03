// while 

let index = 0
while ( index <= 5 ) {
    console.log(`Value of index is ${index}`);
    index += 2
}

let myArray = ['flash', 'superman', 'ironman']

let arr = 0
while (arr < myArray.length){
    console.log(`Value is ${myArray[arr]}`);
    arr++
}

// do while

let score = 6 //special case //it will print 6 and then check the condition (thats why its do while)
do {
    console.log(`Score is ${score}`); 
    score++

} while ( score <= 5);