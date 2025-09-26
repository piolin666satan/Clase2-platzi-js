//funciones puras

//efectos secundarios que no la haran pura
//1. modificar variables globales
//2. modificar parametros de una funcion
//3. solicitudes HTTP
//4. imprimir mensajes en pantalla o en consola
//5. Manipulaciin del DOM
//6. obtener la hora actual

function suma (a, b) {
    return a + b
}

//funciones impuras

//ya que muestra un mensaje en consola por dentro de la funcion
function suma (a, b) {
    console.log('la variable A: ', a)
    return a + b
}

//manipula la variable global entonces es impura
let total = 0

function sumaConEfecto () {
    total = total + a
    total += a
    return total
}
