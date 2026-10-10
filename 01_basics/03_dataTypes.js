// primitive data types (stored in STACK)


// 7 types----> string, number, boolean, null , undefined, symbol, BigInt;

const id=Symbol('567');
const anotherId=Symbol('567');

console.log(id === anotherId);

// non primitive or reference data types. (stores in HEAP)

// types ----->. array, objects, function //


const heros=["sktiman","nagraj","krish","spider"];

let object ={
    name: "gourav",
    age: 56,
}
console.log(object);



const myFunction= function(){
    console.log("hello world");
}

myFunction();














