const user = {
    username: "Shreyas",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username}, Welcome to website`);  
        console.log(this); //gives me the context
        
    }

}
//this -> refers to current context (inside function)
//context matlab kiske baare mai baat ho rhi hai

user.welcomeMessage()
user.username ="Sam" //context changes
user.welcomeMessage()

console.log(this); //empty cuz we in node environment and global context is empty

//browser ke andar global object is window object thats why we can capture all events of windows

function chai(){
    let username = "Shreyas"
    console.log(this) //this cant be used in functions only in objects
}

chai()

const bread = function() {
    let username = "Shreyas"
    console.log(this.username);
}

bread()

//arrow functions
const butter = () => {
    let username = "Shreyas"
    console.log(this.username);
}

bread()

// array function syntax () => {}

//explicit return

const addTwo = (num1,num2) => {
    return num1 + num2
}

console.log(addTwo(2,3));

//implicit return (no {}) (only one line)

const addThree = (num1,num2,num3) => ( num1 + num2 + num3 ) //no use of return
const addFour = (num1,num2,num3) => ({username:"Shreyas"})




