let myDate= new Date();
console.log(myDate);
console.log(myDate.getDate());
console.log(myDate.getDay());
console.log(myDate.getHours());
console.log(myDate.getMonth());
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(typeof myDate);

myDate.toLocaleString('default',{
 weekday: "long",
});



let myCreatedDate= new Date(2023, 0 , 23, 5, 4);
console.log(myCreatedDate);
console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.toLocaleString());
console.log(myCreatedDate.getTime());


let myTimeStamp= Date.now();
console.log(myTimeStamp); // in mili sec

console.log(Date.now());  // in mili sec
console.log(Date.now()/1000); // in sec
console.log(Math.floor(Date.now()/1000));  // in sec with roundoff



