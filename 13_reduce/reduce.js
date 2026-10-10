//



let arr=[1, 2, 3];
const myTotal= arr.reduce(function(acc, currVal) {
        console.log(`acc ${acc} and currVal ${currVal}`);
        return acc + currVal;
} ,0)

console.log(myTotal);


//. also


const myTotal2= arr.reduce((ac, curr)=> ac + curr,0);

console.log(myTotal2);

//.  using in a cart


