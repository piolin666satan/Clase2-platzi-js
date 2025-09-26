function unaFuncion () {
    let acceso = 'yo puedo accedera a este funcion'

    function unaFuncionDiferente () {
        console.log(acceso)
    }

    return unaFuncionDiferente;
}

const FuncionEjemplo = unaFuncion()
FuncionEjemplo()

function newContador () {
    let count = 0;

    return function () {
        count++
        console.log(count)
    }
}


//no podemos abusar de estos clousures o si no tendran problemas de memoria tambien lo mejor es que se ejecuten una sola vez
const contadorA = newContador() //bien
const contadorB = newContador() //mal


contadorA()
contadorA()
contadorB()
contadorB()


//modificaciones

function otraFuncion () {
    const mensaje = '¡Hello!'

    function saludo (name) {
        console.log(`${mensaje} ${name}`)
    }

    return saludo
}


const clousure1 = otraFuncion();
const clousure2 = otraFuncion();

clousure1('Santiago')
clousure1('Maria')