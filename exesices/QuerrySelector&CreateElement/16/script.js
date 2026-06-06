let imena = ["Lea", "Klara", "Maja"];

for (let i = 0; i < imena.length; i++) {
    if (imena[i]) {
        document.querySelector("#imena").innerHTML =
            `<li>${imena[1]}</li><li>${imena[2]}</li>`;
    }
}

