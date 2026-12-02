// hmesha saara code run nahi hona chahiye 
// for eg : jab login ho toh koi code run hona chahiye, jab logout ho toh differet
// this is called control flow

//control flow

//if
const isUserLoggedIn = true
const temperature = 41

if( temperature < 50 ){
    console.log("temperature is less than 50");
}
else{
    console.log("temperature is more than 50");
}



if(2 == "2"){ // it is true but if(2==="2") then it is false as its strict checking
    console.log("executed"); 
}
//comparisions -> <, >, <=, >=, ==, != ,=== (strictcheck = checks datatype also )

const score = 200

if (score > 100) {
    const power = "fly"
    console.log(`User Power : ${power}`);
}
// console.log(`User Power : ${power}`); //error (power defined in if scope)

const balance = 1000

// if(balance > 500) console.log("Test"), console.log("Test 2"); //never do this // code readibility is low

if (balance < 500 ){
    console.log("Less than 500");
}
else if (balance <750) {
    console.log("Less than 750");
}
else if (balance < 900){
    console.log("Less than 900");
}
else{
    console.log("More than 900");
}

// real life use 

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = false

if (userLoggedIn && debitCard && loggedInFromGoogle){ //AND condition all should be true
    console.log("Allow to buy courses");  
}

if(loggedInFromEmail || loggedInFromGoogle){ //OR condition if any is true
    console.log("USer logged in");
}






