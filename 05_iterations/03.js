// for of

// array ke andar object [{},{},{}]

const arr = [1, 2, 3, 4, 5]

for (const i of arr) {
    console.log(i); //no need of iteration (i++)
}

const greetings = "hello world!"
for (const greet of greetings) {
    console.log(`Each char is ${greet}`);
}

// Maps (read mdn first (maps js mdn))

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")

console.log(map);

for (const [key, value] of map) {
    console.log(key, ':- ', value);
}

const myObject = {
    'game1' : 'NFS',
    'game2' : "fortnite"
}

for (const [key,value] of myObject) {
    console.log(key, ':-', value);
    
} //error //cant iterate objects using for of