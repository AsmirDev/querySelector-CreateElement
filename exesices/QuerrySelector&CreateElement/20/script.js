let ocijene = [5,4,3,2,1];

for (let i = 0; i < ocijene.length; i++) {


    if(ocijene[i] > 4) {
        document.querySelector("#ocijena").innerHTML +=
            `<li>${ocijene[i]} Odlican</li>`
    } else if (ocijene[i] > 2) {
        document.querySelector("#ocijena").innerHTML +=
            `<li>${ocijene[i]} Dobar</li>`;
    } else if (ocijene[i] < 3) {
        document.querySelector("#ocijena").innerHTML +=
            `<li>${ocijene[i]} Nedovoljan</li>`;
    }
}

