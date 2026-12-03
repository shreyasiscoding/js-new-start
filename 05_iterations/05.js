// for each loop for arrays

const coding = ["js", "ruby", "java", "python", "cpp"]

coding.forEach(function (item) { //call back function
    console.log((item));
});

// using array function 

coding.forEach( (item) => {
    console.log(item);
} )

function printMe(item){
    console.log(item);                                                                                                                                                                                                      
}

coding.forEach(printMe)

// for each loop needs callback function
// and since it is callback it will not declare function name
// arrow function typically used in for each loop

coding.forEach ( (item, index, arr) => {
    console.log(item, index, arr);
    
} )

// myCoding is array and it has objects inside it
// database se jo value aati hai woh array ke format mai hota hai and har value object hi hota hai
// and can be accessed by for each

const myCoding = [
    {
        languageName: "Javascript",
        languageFileName: "JS"
    },
    {
        languageName: "Java",
        languageFileName: "Java"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    }
]

myCoding.forEach( (item) => {
    console.log(item.languageName); // using dot object ke andar access kar skte hai
    console.log(item.languageFileName); 
    
})

// summary 
// for of for accessing maps 
// for in for accessing objects
// for each for accessing array