//. for of loop ---------------------->


const arr=[1, 2, 3, 4, 5, 6];
for (const element of arr) {
    console.log(element);
}

//     also--------->

const greeting ="hello world";
for (const element of greeting) {
     console.log(`each char is ${element}`);
}


//     map ----------------->

const map= new Map()
map.set('IN', "India")
map.set('USA', "united state of america")
map.set('js', "japan")
// console.log(map);

for (const key of map) {
    console.log(key);
}

// also
for (const [key, value] of map) {
    console.log(key, ":-", value);
}



