function cajaFuerte(codigoSecreto, cantidadIntentos) {
  /* TU CODIGO */
  if (!codigoSecreto === 4) {
    return "El codigo debe tener exactamente 4 digitos";
  }

  if (typeof codigoSecreto !== Number) {
    return "El codigo secreto solo puede estar conformado por numeros"
  }

  if (validarNumerosRepetidos === true) {
    return "el codigo no puede tener numeros repetidos"
  }

}

function validarNumerosRepetidos(codigo) {
  /* TU CODIGO */

  // ni idea de como validar numeros repetidos

}

// <------- Contador de intentos -----> no modificar
var contadorIntentos = 1

function desbloquearCajaFuerte(codigoSecreto, cantidadIntentos, codigoDesbloqueo) {
  /* TU CODIGO */

}

// <------- NO TOCAR -------->
module.exports = {
  cajaFuerte,
  desbloquearCajaFuerte,
  validarNumerosRepetidos
}