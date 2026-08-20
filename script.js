function flipCoin() {

    let random = Math.random();

    if (random < 0.5) {
        document.getElementById("coin").innerHTML = "H";
        document.getElementById("result").innerHTML = "Heads";
    } 
    else {
        document.getElementById("coin").innerHTML = "T";
        document.getElementById("result").innerHTML = "Tails";
    }
}

function refresh() {
    document.getElementById("coin").innerHTML = "?";
    document.getElementById("result").innerHTML = "";
}