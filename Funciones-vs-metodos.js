//capcidades que tienes las funciones al igual que otros objetos

// 1. pasar funciones como argumentos -> callback
/*
function a () {}
function b (a) {}
b(a)

//retonar funciones

function a () {
    function b () {
        return b
    }
}

//asignar funciones a variables -> declaracion de funciones

const a = function() {}

//anidar funciones

function a () {
    function b () {
        function c () {
            function d () {

            }
        }
    }
}
a()

*/

//¿es posible almacenar funciones en metodos?

const rocket = {
    name: 'cohete santiago 9',
    mostrarMensajeDespuesDelDespegue: function mensaje () {
        console.log('¡HOLA FELIZ JUEVES Y NO REGRESES!!!! :D');
    }
}

//asi ejecutamos la funcion con el metodo
rocket.mostrarMensajeDespuesDelDespegue()