let h1=document.querySelector("h1");
let p=document.querySelector("p");

h1.addEventListener("click", function(){  //. click is events
  h1.style.color="red";
})

p.addEventListener("dblclick", function(){
  p.style.color="green";
})

//. to remove eventlistener

let h2=document.querySelector("h2");

function changeColor(){
  h2.style.color="pink";
}

h2.addEventListener("click",changeColor);


h2.removeEventListener("click", changeColor);


// for input

let input=document.querySelector("input");
input.addEventListener("input", function(evt){
  if(evt.data !== null){
  console.log(evt.data);
  }
})