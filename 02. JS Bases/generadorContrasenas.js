function checkLongitud(longitud) {
/* TU CODIGO */
  if(longitud === null){
    return("Debe ingresar la longitud");
  }

  if(typeof longitud != "string"){
    return("La longitud recibida no es válida")
  }

  if (longitud < 3){
    return("La longitud debe ser mayor o igual a 3")
  }

  if (longitud > 10){
    return("La longitud debe ser menor o igual a 10")
  }

if
}



function generarContrasena(longitud, incluirEspeciales, incluirNumeros, incluirMayusculas ) {
  /* TU CODIGO */
  var letras = "abcdefghijklmnñopqrstuvwxyz";

  var numeros = "0123456789";

  var especiales = "(){}[]-_!?/.,<>*#$@%";

  var letrasMayusculas ="ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"

  var caracteresDisponibles = "abcdefghijklmnñopqrstuvwxyz";

  if () {
      
  }

  if () {
      
  }

  if () {
      

  }

  var contrasena = null;

  if () {

  }

  return null;
}

// <------- NO TOCAR -------->
module.exports = {
  checkLongitud,
  generarContrasena,
};
