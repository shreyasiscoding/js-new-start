//{} is scope in function, ifelse etc
let a = 300

if(true) {
    let a = 10
    const b = 20
    var c = 30           //declaring inside scope => block scope
    d = 40
}
//let and const work according to scope and thats why those are used

console.log(a); // 300
// console.log(b);
console.log(c); //30 (value is present even tho it is declared inside scope)
console.log(d); //40 (same as above)

/*for (let i = 0; i< Array.length; i++){
    const element = array[i];

}*/               

function one(){
    const username = "Shreyas"

    function two(){
        const website = "Youtube"
        console.log(username);
    }
    // console.log(website); //error cuz website is declared inside two

    two()
    
}

one()

if(true){
    const username = "shreyas"
    if(username === "shreyas"){
        const website = " Youtube"
        console.log(username + website);
    }
    // console.log(website); //error
    
}
// console.log(username); //error cuz username is inside score and not global

//*************interesting************** */
//two ways of making functions

console.log(addOne(5))

function addOne(num){
    return num + 1
}

//hoesting concept
console.log(addTwo(5));
const addTwo = function(num){
    return num + 2
} // error in this as function is put in variable
