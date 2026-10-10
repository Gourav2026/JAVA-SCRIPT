// objects literals

const mySym= Symbol("key1");

let jsUser={
    name: "gourav",
    "full name": "gourav chouarsia",
    [mySym]: "myKey1",  // way to use symbol
    age: 45,
    isActive: false,
    lastLodInDays: ["monday", "tuesday"],
}


console.log(jsUser.name);
console.log(jsUser["name"]);
console.log(jsUser["age"]);
console.log(jsUser["full name"]);  // this one can't access by dot
console.log(jsUser[mySym]);  
console.log(typeof jsUser[mySym]);  

console.log(jsUser);

//. using function in objects

jsUser.greeting = function(){
    console.log("hello js user");
}
jsUser.greeting2 = function(){
    console.log(`hello js user , ${this.name}`);
}

console.log(jsUser.greeting());
console.log(jsUser.greeting2());





