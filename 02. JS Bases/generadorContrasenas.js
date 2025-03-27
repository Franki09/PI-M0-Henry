function checkLongitud(longitud) {
  /* TU CODIGO */
  if (!longitud) {
    return "Debe ingresar la longitud";
  }

  if (typeof longitud !== "string") {
    return "La longitud recibida no es válida"
  }

  if (longitud < 3) {
    return "La longitud debe ser mayor o igual a 3"
  }

  if (longitud > 10) {
    return "La longitud debe ser menor o igual a 10"
  }

  return longitud;
}



function generarContrasena(longitud, incluirEspeciales, incluirNumeros, incluirMayusculas) {
  /* TU CODIGO */
  var letras = "abcdefghijklmnopqrstuvwxyz";

  var numeros = "0123456789";

  var especiales = "!$%&/()=?¿|@#~€¬[]{}^*Ç";

  var letrasMayusculas = letras.toUpperCase();

  var caracteresDisponibles = letras;

  if (incluirEspeciales) {
    caracteresDisponibles += especiales;
  }

  if (incluirNumeros) {
    caracteresDisponibles += numeros;
  }

  if (incluirMayusculas) {
    caracteresDisponibles += letrasMayusculas;
  }

  var contrasena = "";

  if (longitud >= 3) {
    var valorAleatorio = Math.random() * caracteresDisponibles.length;
    var indice = Math.floor(valorAleatorio);
    var caracter = caracteresDisponibles.charAt(indice);
    contrasena += caracter;

    while (longitud <= 10) {
      return (contrasena + 1)
    }

  }

  // var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;

  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 4) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 5) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 6) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 7) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 8) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 9) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  // if (longitud >= 10) {
  //   var valorAleatorio = Math.random() * caracteresDisponibles.length;
  //   var indice = Math.floor(valorAleatorio);
  //   var caracter = caracteresDisponibles.charAt(indice);
  //   contrasena += caracter;
  // }

  return "Contraseña generada: " + contrasena;
}

// <------- NO TOCAR -------->
module.exports = {
  checkLongitud,
  generarContrasena,
};
