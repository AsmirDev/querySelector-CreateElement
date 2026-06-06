let ocjene = [5,3,4,2,5];
let zbir = 0;

for (let i = 0; i < ocjene.length; i++) {
    zbir += ocjene[i];

    document.querySelector("#zbir").innerHTML = zbir;

}