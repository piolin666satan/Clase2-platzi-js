const numeroSecreto = Math.floor(Math.random() * 10 + 1);

const numeroJugador = parseInt (prompt('Adivina el numero'));

alert(` ${numeroJugador} es con el que estas jugando miremos si adivinaste.... -_-`)

if (numeroJugador === numeroSecreto) {
    alert('omaiga no puede ser adivinaste el numero :O!!!!!')
} else {
    alert(`el numero era ${numeroSecreto} buen intento vuelvelo a hacer :D!!!`)
}