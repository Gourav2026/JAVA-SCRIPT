// for

for (let index = 0; index <= 10; index++) {
    const element = index;
    if(element== 5){
        console.log("5 is best number");
    }
    console.log(element);
}

// inner loop

for (let i = 1; i <=10; i++) {
    console.log(`outer loop is ${i}`);
    for (let j = 1; j <= 10; j++) {
        console.log(i + '*' + j + '=' + i*j);
    }
    
}



