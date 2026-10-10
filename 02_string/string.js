const name= "gourav";
const repoCount= 78;
console.log(name + repoCount + " value");
// also
console.log("\n");
console.log(`hello, my name is ${name}, with repocount ${repoCount}`);

//. another method to create string

const gameName = new String('gourav-kumar-chourasia');  
console.log(gameName);
console.log(gameName[0]);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('v'));

const newString=gameName.substring(0,4);
console.log(newString);

const anotherString = gameName.slice(0, 4);
console.log(anotherString);

const newStringOne="  akshit  ";
console.log(newStringOne);
console.log(newStringOne.trim());   // it cuts extra space from string 
console.log(newStringOne.replace('a','b'));


// replace function
const url ="https://gourav.com/gourav%20chourasia"
console.log(url.replace('%20','-'));

// check present or not
console.log(url.includes('gourav'));
console.log(url.includes('sourav'));

// spliting string based on '-' of gameName into array
console.log(gameName.split('-'));






