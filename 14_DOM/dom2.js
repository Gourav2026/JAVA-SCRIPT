const parents= document.querySelector('.parents');
console.log(parents);
console.log(parents.children);
console.log(parents.children[1]);
console.log(parents.children[1].innerHTML);

//. loops

for (let i = 0; i < parents.children.length; i++) {
    console.log(parents.children[i].innerHTML);
    
}

// also


console.log(parents.firstElementChild.innerHTML);
console.log(parents.lastElementChild);

const dayOne= document.querySelector('.day');
console.log(dayOne);

// getting parents from children

console.log(dayOne.parentElement);
console.log(dayOne.nextElementSibling);

//. nodes

console.log("NODES: ",parents.childNodes);









