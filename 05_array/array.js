
const arr =[1, 2, 3, 4, 5];
console.log(arr);
console.log(arr[0]);

const arr2=["gourav","akshit","arijit"];
console.log(arr2);

const arr3= new Array(2, 5, 7, 1, 0);  // another way to represent array
console.log(arr3);
arr3.push(8);
console.log(arr3);
arr3.pop();
console.log(arr3);
arr3.unshift(9);
console.log(arr3);
arr3.shift();
console.log(arr3);
console.log(arr3.includes(2)); // check present or not;
console.log(arr3.indexOf(5));
console.log(typeof arr3);  // object

const arr4= arr3.join();
console.log(arr4);
console.log(typeof arr4);  // string


//------------- slice and splice ------------------->

console.log("A" ,arr3);
const ar= arr3.slice(1,3);
console.log("A" ,arr3);   // in array no changes
console.log("slice ",ar);

const ar1=arr3.splice(1, 3);
console.log("B" ,arr3);    // in splice element get rmoved from original array
console.log("splice ",ar1);












