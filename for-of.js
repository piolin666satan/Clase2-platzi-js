/* for(variable of objeto) {
    console.log()
} */


let canasta = ['manzana','pera','mango','chorizo']

for (frutas of canasta) {
    console.log(frutas)
}

console.log('===================================================================')
//asi podemos tambien iterar listas con objetos

const listaCompras = {
    manzana: 1,
    pera: 3,
    mango: 2,
    chorizo: 1
}

for(frutas in listaCompras) {
    console.log(frutas);
}

console.log('=====================================================================')

for(frutas in listaCompras) {
    console.log(`${frutas} : ${listaCompras[frutas]}`)
}