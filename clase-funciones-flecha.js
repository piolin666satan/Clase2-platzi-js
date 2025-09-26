const saludo = function (nombre) {
    return `Hola, ${nombre}`
}

//funcion flecha - con retorno explicito

const nuevoSaludo = (nombre) => {
    return `Hola, ${nombre}`
}

//Funcion flecha - con  retorno implicito

//cuando es solo un parametro no es necesario ponerle los parentesis
const nuevoSaludoImplicito = nombre => `Hola, ${nombre}`
const nuevoSaludoImplicitoConParametros = (nombre, apellido) => `Hola, ${nombre} ${apellido}`

//enlace lexico

const funcionalCaracter = {
    name: 'tio ben',
    mensajeTradicional: function (mensaje) {
        console.log(`El ${this.name} dice ${mensaje}`)
    },

    mensajeTradicionalFuncionFlecha: mensaje => {console.log(`El ${this.name} dice ${mensaje}`)}
}

funcionalCaracter.mensajeTradicional('Un gran poder conlleva una gran responsabilidad.')
funcionalCaracter.mensajeTradicionalFuncionFlecha('Joder, que ricas tetas.')