javascript execution context 

1) {} -> Global execution context (this)
2) -> function execution context 
3) -> Eval execution context 

{} -> memory creation phase / creation phase
   -> execution phase

how will code execute in this code 

let val1 = 10
let val2 = 5
function addNum (num1, num2){
    let total = num1 + num2
    return total 
}
let result1 = addNum(val1,val2)
let result2 = addNum(10,2)

Steps : 
1) Global Execution / Environment
   ye aata hai this ke andar

2) Creation phase / memory phase
   saare variables ko ikatha krke rakha jaata hai
   val1 -> undefined
   val2 -> undefined //sbse pehle undefined hi rakhte hai
   addNum -> definition // just declared the function 
   result1 -> undefined
   result2 -> undefined

3) Execution phase 
   val1 -> 10 //val1 mai value 10 gayi
   val2 -> 5
   addNum ->  ek alag execution context 
          new variable environment + execution thread
          jitne baar bhi ye function execute honge utne baar ye execution context banta hai jisme
          new variable environment and execution thread aata hai. eg ab result1 ke liye phirse memory phase
          and execution phase hoga 
          result1 ka memory phase and execution phase
          1) memory phase : val1 -> undefined
                            val2 -> undefined 
                            total -> undefined
          2) execution phase : num1 -> 10ā
                               num2 -> 5
                               total -> 15 
                               //now total is returning so it will return to global execution context
          /*now ab ye execution thread delete ho jayega
          ab result1 ke andar aa gyi hai value 15 
          result2 ke liye new variable enviroment and execution thread
          result2 ke liye firse memory phase and execution phase same as result1 */
          
CALL STACK
(imagine this is a stack and its adding from bottom )(lifo concept is used)
1) Global execution 
2) Chrome -> inspect -> sources -> new snippet -> check in call stack how it works (basically like stack)
use this code -> 
function one(){
    console.log("one")
    two()
}
function two(){
    console.log("two")
    three()
}
function three(){
    console.log("three")
}

one()
two()
three()