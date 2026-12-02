const userEmail = "shreyas&google.com" //assumed true

if (userEmail){
    console.log("Got user email");  
}
console.log("Dont have user email");

//              falsy values
// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//              truthy values
// (everything except falsy values)
// "0", 'false' / "false", " ", [], {}, function(){}

if (userEmail.length === 0) { //to check if userEmail is array? and checking if array is empty?
    console.log("Array is empty");
}

const emptyObj = {} //to check if obj is empty

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
}

// Nullish coalescing Operator (??) : null undefined
// In JavaScript, the Nullish Coalescing Operator (??) is a safety check.
// It looks at the value on its left: if that value is null or undefined (missing/empty), it falls back to the value on its right.
// Otherwise, it keeps the left value.

// isse use krte hai cuz we dont want null in our code, so agar null aaye toh uske jagah koi aur function ya value aajaye

let val1; 
val1 = 5 ?? 10
val1 = null ?? 10
val1 = undfined ?? 15
val1 = null ?? 10 ?? 20

console.log(val1);

// Terniary Operator 

condition ? true : false 

const iceTeaPrice = 100
iceTeaPrice >= 80 ? console.log("More than 80") : console.log("Less than 80");




