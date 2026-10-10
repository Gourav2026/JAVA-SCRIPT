let email=document.querySelector("#email");
let password=document.querySelector("#password");

let form=document.querySelector("form");

form.addEventListener("submit", function(evt){
  evt.preventDefault();

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const Passwordregex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

let em= emailRegex.test(email.value);
let pw= Passwordregex.test(password.value);

let isValid=true;

if(!em){
   document.querySelector("#emailError").innerHTML="Invalid email format";
   document.querySelector("#emailError").style.display="initial";
   isValid=false;
}

if(!pw){
   document.querySelector("#passwordError").innerHTML="Password is Incorrect";
   document.querySelector("#passwordError").style.display="initial";
   isValid=false;
}

if(isValid){
  document.querySelector("#results").textContent="Everything is Correct";
}

})