// Immediately Invoked Function Expression. IIFE. 
//.  ()()

(function chai(){
    // named iife
    console.log(`db connected`);
})();


//. for arraow fuct. with unnamed iife 


((name) => {
    console.log(`db connected ${name}`);
})("gourav")





