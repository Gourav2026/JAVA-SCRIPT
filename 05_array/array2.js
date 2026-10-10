const marvel=["thor","ironMan", "spiderman"];
const dc=["superhero", "batman", "flash"];

const allHeros= marvel.concat(dc); // merging two array
console.log(allHeros);

//.  also another method 

const allnewheros= [...marvel, ...dc];
console.log(allnewheros);


//.  flat

const arr=[1, 2, 3, [8 ,9,3], 2,[2,[4 ,6]]];
const arr2= arr.flat(Infinity);
console.log(arr2);

// makinfg array

console.log(Array.isArray("gourav"));
console.log(Array.from("gourav"));
console.log(Array.from({name: "gourav"}));  // gives empty array

// making array of defferent variables

let score1=100;
let score2=200;
let score3=300;

console.log(Array.of(score1,score2,score3));


