let brojevi = [1,3,5,7,9];

for (let i = 0; i < brojevi.length; i++) {
    document.querySelector("#neparni").innerHTML =
        `<li>${brojevi[0]}</li><li>${brojevi[1]}</li>
            <li>${brojevi[2]}</li><li>${brojevi[3]}</li>
                <li>${brojevi[4]}</li>`;
}



