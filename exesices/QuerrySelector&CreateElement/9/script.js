let brojevi = [2,4,6,8,10];

let listaBrojeva = document.querySelector("#listaBrojeva");

for (let i = 0; i < brojevi.length; i++) {
    listaBrojeva.innerHTML = `<li>${brojevi[0]*2}</li><li>${brojevi[1]*4}</li>
     <li>${brojevi[2]*6}</li><li>${brojevi[3]*8}</li><li>${brojevi[4]*10}</li>`;
}
