let points = 72;

if(points <=30) {
    document.querySelector("#result").innerHTML = "Nedovoljan";
} else if (points <= 70 ) {
    document.querySelector("#result").innerHTML = "Dobar";
} else if (points > 70) {
    document.querySelector("#result").innerHTML = "Odlican";
}

