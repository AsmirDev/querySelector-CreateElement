let gradovi = ["Varaždin", "Nin", "Split", "Novalja"];
let nGradovi = document.querySelector("#gradovi");


for (let i = 2; i < gradovi.length; i++) {
    gradovi[i] = nGradovi.innerHTML =
        `<li>${gradovi[1]}</li><li>${gradovi[3]}</li>`;
}