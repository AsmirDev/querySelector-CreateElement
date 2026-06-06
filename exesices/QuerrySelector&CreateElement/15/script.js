let myBox = document.querySelector('.box');

let myParagraf = document.createElement("p");

myBox.appendChild(myParagraf);

myParagraf.innerHTML = "Hello";
myParagraf.style.color = "blue";