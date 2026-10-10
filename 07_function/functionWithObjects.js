function calculateCartPrice(...num1){
     return num1;
}

console.log(calculateCartPrice(200, 300,4000, 700));

//. also ------------------------------------------------->

function calculateCartPrice2(val1, val2, ...num1){
     return num1;
}

console.log(calculateCartPrice2(200, 300,4000, 700));

//. usiing objects --------------------------------------->

const user={
    userName: "gourav",
    age: "67",
}

function handleObjects(anyObjects){
    console.log(`userName is ${anyObjects.userName}, and his age is ${anyObjects.age}`);
}
handleObjects(user);

//.   another method to call function ---------------------->

function handleObjects2(anyObjects){
    console.log(`userName is ${anyObjects.userName}, and his age is ${anyObjects.age}`);
}
handleObjects2({
    userName: "akshit",
    age: 50,
});

//.  array in function ---------------------------------->

const arr=[100, 200, 300, 400];
function returnValue(gtArray){
    return gtArray[2];
}
console.log(returnValue(arr));

//. another method without creating array---------------->

function returnValue2(getArray){
    return getArray[2];
}
console.log(returnValue([100, 200, 300, 400]));






















