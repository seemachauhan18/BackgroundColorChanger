// const body = document.body;
// const red = document.getElementById('red');
// const orange = document.getElementById('orange');
// const pink = document.getElementById('pink');
// const yellow = document.getElementById('yellow');
// const green = document.getElementById('green');

// red.addEventListener('click',()=>{
//     body.style.backgroundColor = red.id;
// })
// orange.addEventListener('click',()=>{
//     body.style.backgroundColor = orange.id;
// })
// pink.addEventListener('click',()=>{
//     body.style.backgroundColor = pink.id;
// })
// yellow.addEventListener('click',()=>{
//     body.style.backgroundColor = yellow.id;
// })
// green.addEventListener('click',()=>{
//     body.style.backgroundColor = green.id;
// })

// ---------------------do more otimise---------------------

// const buttons = document.querySelectorAll('button');
// // console.log(buttons);
// const body = document.body;
// buttons.forEach((button)=>{
//     button.addEventListener('click',()=>{
//         body.style.backgroundColor = button.id;
//     })

// })
     


// more otimise
const root = document.getElementById('root');
// console.log(root);
root.addEventListener('click',(event)=>{
   document.body.style.backgroundColor = event.target.id;
//   console.log(event.target);
})











//////////////////event bubbling//////////////////////

// const grandParent = document.getElementById('grandParent');
// const parent = document.getElementById('parent');
// const child=document.getElementById('child');

// grandParent.addEventListener('click',()=>{
//     console.log("grand click")
//  } ,true);

//  parent.addEventListener('click',()=>{
//     console.log("parent click")
//  } ,true);

//  child.addEventListener('click',()=>{
//     console.log("child click")
//  } ,true);