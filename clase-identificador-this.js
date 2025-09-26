//este es un objetos con caracteristicas como dogName y el saludo y estamos accediendo a propiedades desde el mismo objetos con this.

//enlace implicito
const house = {
    dogName: 'DECO',
    saludoPerro: function () {
        console.log(`Hola, yo soy ${this.dogName}`) //accedemos al nombre con el this.
    }
}

house.saludoPerro()

//enlace explicito

function saludoPerro () {
        console.log(`Hola, yo soy ${this.dogName}`) 
}

//objeto reutilizable
const newHouse = {
    dogName: 'TOBY'
}

saludoPerro.call(newHouse)

//////////////////////////////////////////////////////////////////////////////////////////////////
function nuevoSaludoPerro (propietario,direccion) {
    console.log(`Hola, yo soy ${this.dogName} y yo vivo con ${propietario} en ${direccion}`)
    return propietario, direccion
}

const propietario = 'Santiago'
const direccion = 'medellin picacho'
nuevoSaludoPerro.call(newHouse, propietario,direccion)