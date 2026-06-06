let glavni = document.querySelector("#glavni");

let heading = document.createElement("h2");

let paragraf = document.createElement("p");

glavni.appendChild(heading);
glavni.appendChild(paragraf);

heading.innerHTML = "Naslov";
paragraf.innerHTML = "Paragraf";

document.getElementById("glavni").appendChild(paragraf).innerHTML
    = "Promjenjen paragraf";











