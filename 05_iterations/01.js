// for 
                               
const array = [1,2,3,4]
for (let index = 0; index < array.length; index++) {
    const element = array[index];
    if (element == 4) {
        console.log("4 is best number");     
    }
    console.log(element);
}

for (let index = 0; index < 4; index++) {
    console.log(`Outer loop values : ${index}`)
    for (let j = 0; j < 4; j++) {
        //console.log(`Inner loop values ${j} and inner loop ${index}`);
        console.log(index + '*' + 'j' + ' = ' + index*j);               
    } 
}

let myArray = ["flash", "batman", "superman"]
console.log(myArray.length);

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);  
}

// break and continue

for (let index = 1; index <= 10; index++){
    if(index == 5){
        console.log("5 is detected");
        break; //comes outside loop 
    }
    console.log(`Value of i is ${index}`);
    
}

for (let index = 1; index <= 10; index++){
    if(index == 5){
        console.log("5 is detected");
        continue; //ek baar skip krna hai
    }
    console.log(`Value of i is ${index}`);
    
}