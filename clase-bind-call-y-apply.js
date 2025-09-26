const dueño = 'Santiago'
const dirreccion = 'Bello Amazonika'

function saludoPerro (dueño, dirreccion) {
    console.log(`Hola, yo soy ${this.dogName} mi dueño es ${dueño} y vivo en ${dirreccion} adios!!! :D`)
}

const newHouse = {
    dogName: 'Deco'
}

saludoPerro.call(newHouse, dueño, dirreccion)

//metodo con APPLY

const valoresNecesarios = [dueño, dirreccion]
saludoPerro.apply(newHouse, valoresNecesarios)

const caricatura = {
    nombre: 'vaca y pollito'
}

function recuerdo (personaje) {
    console.log(`recuerdo que de niño me encantaba ver mucho ${this.nombre}, me gustaban mucho las aventuras de ${personaje}`)
}

recuerdo.call(caricatura, 'vaca') //bien, estamos llamando el objeto con call,es importante solo cuando se llaman objetos(this) y definiendo el parametro
recuerdo.bind(caricatura, 'pollito') //mal debemos crear primero una variable cuando es con bind