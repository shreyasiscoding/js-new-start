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

