


let score="56abs"; 
console.log(typeof score);
let valueInNumber= Number(score);


console.log(typeof valueInNumber);
console.log(valueInNumber);  // NaN ----> not a number

let score1=null;
console.log(typeof score1);
let valueInNumber1= Number(score1);

console.log(typeof valueInNumber1);
console.log(valueInNumber1);


let score2=undefined;
console.log(typeof score2);
let valueInNumber2= Number(score2);

console.log(typeof valueInNumber2);
console.log(valueInNumber2);



//*****************************************  opteration  ************************************************* */


console.log(2+3);
console.log(5-3);
console.log(2*3);
console.log(2**3);  // power
console.log(2/3);
console.log(2%3);

let str1="hello";

let str2=" gourav";

let str3= str1 + str2;

console.log(str3);

console.log("1"+2);
console.log(1+"2");

console.log("1"+1+2+6);
console.log(1+2+"1");


let age=34;
console.log(age++); // 34
console.log(age); // 35

console.log(++age); // 36


console.log("2" == 2);
console.log("2" === 2);
