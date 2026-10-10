let sel= document.querySelector("select");
let h1= document.querySelector("h1");

sel.addEventListener("change", function(evts){
  console.log(evts.target.value);
})

sel.addEventListener("change", function(evts){
  h1.textContent=`${evts.target.value} device is connected`;
})