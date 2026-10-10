//

const myarr=[1, 2, 3, 4, 5, 6, 7 ,8, 9 ,10];
const newNums= myarr.filter((nums) => nums> 6);
console.log(newNums);

// also

const newNums2 =myarr.filter((nums) => {return nums>3});
console.log(newNums2);


//.   example

const books=[
    { title: 'book one', genre: 'history', publish: 1992, 
    edition: 2000 },
    { title: 'book two', genre: 'history', publish: 1994, 
    edition: 2003 },
    { title: 'book three', genre: 'science', publish: 1991, 
    edition: 2014 },
    { title: 'book four', genre: 'chemistry', publish: 1999, 
    edition: 2007 },
    { title: 'book five', genre: 'science', publish: 1996, 
    edition: 1999 },
    { title: 'book six', genre: 'fiction', publish: 1992, 
    edition: 2000 },
    { title: 'book seven', genre: 'non-fiction', publish: 1993, 
    edition: 2012 },
    { title: 'book eight', genre: 'history', publish: 1991, 
    edition: 2001 },
];


const userbooks= books.filter( (bk) => bk.genre === 'history');
console.log(userbooks);


const userbooks2= books.filter( (bok) => { 
    return bok.publish >= 1993. && bok.genre === "science"
});
console.log(userbooks2);