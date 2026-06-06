let uloge = ["admin", "user", "guest"];

for (let i = 0; i < uloge.length; i++) {
    switch(uloge[i]) {
        case uloge[i]:
            document.querySelector("#lista").innerHTML =
                `<li>${uloge[0]} Pristup</li><li>${uloge[1]} Korisnik</li>
                    <li>${uloge[2]} Gost</li>`;
            break;

    }
}

