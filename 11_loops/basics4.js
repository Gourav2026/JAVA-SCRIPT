//   (forEach) loop. -------------------------->

const coding=["js", "cpp", "java", "py"];

coding.forEach(function (val) {
         console.log(val);
})

//. using arrow function ------------------->

coding.forEach((items) => {
    console.log(items);
})


// normal function-------------->

function printme(item){
    console.log(item);
}
coding.forEach(printme);


// also printing index with array---------->


coding.forEach((items, index, arr) => {
    console.log(items, index , arr);
})


//----------------- another concepts -------------------------->

const coding2=[
    {
        laguageName: "javascript",
        languageFileName: "js",
    },
     {
        laguageName: "java",
        languageFileName: "java",
    },
     {
        laguageName: "python",
        languageFileName: "py",
    },
]

coding2.forEach((item) => {
    console.log(item.laguageName);
})







