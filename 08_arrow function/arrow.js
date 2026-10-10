



const user={
    userName: "gourav",
    price: 67,
    welcomeMessage: function(){
        console.log(`${this.userName}, you are welcome`);
        console.log(this);
  }
}

user.welcomeMessage();
user.userName="akshit";
user.welcomeMessage();

console.log(this);

//--------- arrow function ---------------------->



const addTwo = (num1, num2) => {
    return num1 + num2;
}
console.log(addTwo(5,3));

// another method---------------------------------------->


const addTwo2 = (num1, num2) => (num1 + num2)
console.log(addTwo2(5,3));


// for objects--------------------------------------------->

const addTwo3 = () =>({userName: "gourav"})


