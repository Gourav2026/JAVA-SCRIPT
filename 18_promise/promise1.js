
// creating promise 

const promise1= new Promise(function(resolve, reject){
       setTimeout(function(){
        console.log("gourav");
        resolve();  
         // this help to connect "resolve" with "then"
       },1000)
})

//. now consuming


promise1.then(function(){
    console.log("promise task is completed");
})

//.  another method


new Promise(function(resolve, reject ){
        setTimeout(function(){
          console.log("sourav");
        resolve();
        }, 1000) 
        
}).then(function(){
    console.log("second promises is completed");
})

//.   also 

const promise3 = new Promise(function(resolve, reject){
       setTimeout(function(){
        resolve({username:"akshit" , email:"gorav@gmail.com", age:34})
       },1000)
})

promise3.then(function(data){
    console.log(data);
})

// resolve, rejects, then , catch

const promise4= new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false;
        if (!error) {
            resolve({username:"raghav", passsword: 123})
        } else {
            reject('ERROR, something went wrong');
        }
    },1000)
})

promise4.then((data)=>{
    console.log(data);
    return data.username;
}).then((name)=>{
    console.log(name);
}).catch((error)=> {
    console.log(error);
}).finally(()=> {
    console.log(" the promise is either resolve aur rejected");
})




