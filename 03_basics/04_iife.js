// Immediately Invoked Function Expressions (IIFE)
// function likhte hi immediately exucte krana and we dont want ki global scope ke variable function ko affect/pollute kare
// interview ques is 2 iife kaise likhna hai saath mai

(function chai(){
    // named IIFE //cuz chai()
    console.log(`DB CONNECTED`);
})();

// iife syntax => (function)(); , function ko paranthesis mai daalna, then () se invoke karna, and then ; se end karna

( (name) => {
    console.log(`db connected two ${name}`);
    
})('shreyas');  //just two ways to write function


