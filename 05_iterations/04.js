// for in loop // to iterate in objecets

const myObject ={
    js: 'javascript',
    cpp: 'C++',
    rp: 'ruby',
    swift: 'Swift by apple'
}

for (const key in myObject) {
    console.log(myObject[key]);
    console.log(`${key} shortcut is for ${myObject[key]}`);   
}

// for in loop for array

const programming = ["js", "rb", "py"]

for (const key in programming) {
    console.log(key);   
    console.log(programming[key]);   
}

// map is not iterable // so when used for in for map it will not give any output


