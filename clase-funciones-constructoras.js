//creamos una funcion flecha con un mensjae perzonalisado esto sucede es cuando el mensaje es demasiado grande
const mensajePersonalizado = () => 'El cohete despegara en 3..2...1...0'

function Rocket (name,unMensaje) {
    this.name = name;
    this.mensaje = unMensaje
}

const falcon9Rocket = new Rocket('Falcon 9', mensajePersonalizado); //y ponemos que el parametro que reciba la funcion rocket es la funcion flecha de mensaje personalizado como segundo parametro de rocket
const falconHeavyRocket = new Rocket('Falcon Heavy', 'Hasta la proxima!!!:D');
console.log(falcon9Rocket.name)
console.log(falcon9Rocket.mensaje())


//crear constructores con funciones flecha

const RocketConFuncionFlecha = (name, unMensaje) => ({
    name: name,
    mensaje: unMensaje
})

const mensajePersonalizadoFuncionFlecha = () => 'Adios mamahuevaso :D!!!!'
const falcon9RocketFuncionFlecha = RocketConFuncionFlecha('Falcon 9 con funcion flecha:D', mensajePersonalizadoFuncionFlecha)
console.log(falcon9RocketFuncionFlecha.name)
console.log(falcon9RocketFuncionFlecha.mensaje())

