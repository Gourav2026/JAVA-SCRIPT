let btn=document.querySelector("#btn");
let fileInput =document.querySelector("#fileInput");


btn.addEventListener("click",function(){
   fileInput.click();
})

fileInput.addEventListener("change", function(Eve){
  console.log(Eve.target.value);
})



