// objects
//.  (for in) loop---------------------------->


const myObjects={
    js: 'javascript',
    cpp: 'c++',
    rb: 'ruby',
    py: 'python',
}

for (const key in myObjects) {
      console.log(myObjects[key]);
}

for (const key in myObjects) {
      console.log(`${key} is shortcut for ${myObjects[key]}`);
}

// (for in) loop in array---------------------->

const programming=["js","cpp", "c", "py", "java"];
for (const key in programming) {
    
    console.log(programming[key]);
}