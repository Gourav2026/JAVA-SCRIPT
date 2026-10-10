
const tinderUser = new Object();  // creating objects

// const tinderUser= {};   // another way of creating objects

tinderUser.name= "gourav";
tinderUser.age = 65;
tinderUser.Id =" 456ad";
tinderUser.IsLoggIn = true;

console.log(tinderUser);
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));


//--------------------------------------------------------------------------------->
const regularUser ={
    email: "g@gmail.com",
    fullName: {
        userFullName:{
            firstName: "gourav",
            lastNmae: " chourasia",
        }
    }
}
console.log(regularUser);
console.log(regularUser.fullName.userFullName.firstName);

// combining objects------------------------------------------------------------------>

const obj1={1:"a", 2:"b"};
const obj2={3:"a", 4:"b"};
const obj3={5:"a", 6:"b"};
const obj4= Object.assign({}, obj1, obj2, obj3);  // 1st method of combining
console.log(obj4);
const obj5= {...obj1, ...obj2, ...obj3} // 2nd easy method of combining
console.log(obj5);


