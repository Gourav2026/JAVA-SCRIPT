let arr=[1, 2, 3, 4, 5 ,6 ,7 ,8 ,9 ,10];

const newNums= arr.map((nums) => {return nums + 10});
console.log(newNums);

//. also

const newNums2=arr
            .map((num)=> {return num * 10})
            .map((num)=> {return num + 10})
            .filter((num)=> num>=50)

     console.log(newNums2);       