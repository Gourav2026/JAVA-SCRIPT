function myname() {
    console.log("g");
    console.log("o");
    console.log("u");
    console.log("r");
    console.log("a");
    console.log("v");
}

myname();

function add(n, m){    // n and m are parameter
    console.log(n+m);
}
add(3,5);  // 3 and 5. are arguments

// also----------------------------------------------------->
 
function add2(n, m){
   
    return n+m;

}
const result=add2(4,"5");
console.log(result);

// ------------------------------------------>

function logInUserMessage(userName){
    return `${userName}, just logged in`;

}

console.log(logInUserMessage());  // undefined
console.log(logInUserMessage("gourav"));

// setting default value in parameter--------------------->


function logInUserMessage(userName="akshit"){
    return `${userName}, just logged in`;

}

console.log(logInUserMessage());  
console.log(logInUserMessage("gourav"));




