let statusi = ["true", "false", "true"];

for (let i = 0; i < statusi.length; i++) {
    document.querySelector("#statusi").innerHTML =
        `<li>${statusi[0]} Logiran</li><li>${statusi[1]} Nije logiran</li>`
}