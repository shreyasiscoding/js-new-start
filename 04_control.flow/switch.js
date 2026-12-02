//switch -> ek value usko multiple cases mai check karna hai
/*Syntax :  
switch (key) {
    case value:
        
        break;

    default:
        break;
}
        */

const month = 3

switch (month) { //month is key and jo bhi taala (case) khule woh apply hoga
    case 1:
        console.log("January"); 
        break;
    case "feb": //if const month = "feb" then it will match //case sensitive
        console.log("February"); 
        break;
    case 3:
        console.log("March"); 
        break; //if no break then it will go to case 4 and will not go to defualt
    case 4:
        console.log("April"); 
        break;

    default:
        console.log("Rest months");
        break;
}