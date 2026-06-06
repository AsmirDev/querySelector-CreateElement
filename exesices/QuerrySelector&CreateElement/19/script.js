let container = document.querySelector('.container');
let paragraf = document.createElement("p");
container.appendChild(paragraf);

paragraf.innerHTML = "Paragraf 1";

for (let i = 0; i < container.children.length; i++) {
    paragraf.innerHTML += "<br>Paragraf 2<br> Paragraf 3<br> Paragraf 4";
}

