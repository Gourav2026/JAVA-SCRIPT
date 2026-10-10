// ggoouurraavv; 

const userName=[];                   // [] is truthy

if(userName){
    console.log("got user name");
}
else{
    console.log("don't have user name");
}
//. <----------- + --------------> another case <-------------- + -------------->

const userName2= "" ;              // "" is falsey

if(userName2){
    console.log("got user name");
}
else{
    console.log("don't have user name");
}


//. some falsey value are

//. false, 0, -0, BigInt 0n, "", null, undefined, NaN

// SOME TRUTHY VALUE IS 

// "0", 'false', " ", [], {}, function(){}





