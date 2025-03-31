// <------- Arreglo de actividades sospechosas -----> modificar el valor de ser necesario
var actividadesSospechozas = [];

function agregarActividad(descripcion, nivelRiesgo) {
    /* TU CODIGO */
    if (!descripcion || !nivelRiesgo) return "Descripcion o nivel de riesgo no valido";

    // var nivelesValidos = ["bajo", "medio", "alto"];
    // if (nivelesValidos.includes(nivelRiesgo)) return "Nivel de riesgo no válido, el nivel debe ser: bajo, medio o alto";

    if (nivelRiesgo !== "bajo" || "medio" || "alto") return "Nivel de riesgo no valido, el nivel debe ser: bajo, medio o alto";

    if (nivelRiesgo === true) {
        actividadesSospechozas.push(`Descripcion: ${descripcion} , Riesgo - ${nivelRiesgo}`)
        return `Actividad: ${descripción} con Nivel de riesgo: ${nivelRiesgo} fue agregada con exito`
    }
}

function eliminarActividad(indice) {
    /* TU CODIGO */
    if (indice !== Number) return "El indice no es valido, debe ser un numero";

    if (indice !== 0) return "El indice no es valido, se encuentra fuera del rango"

    if (indice === true) {
        actividadesSospechozas.pop()
        return "Actividad eliminada con exito";
    }
}

function filtrarActividadesPorRiesgo(nivelRiesgo) {
    /* TU CODIGO */
    if (!nivelRiesgo.trim()) return "Nivel de riesgo no valido";

    if (nivelRiesgo !== "bajo" || "medio" || "alto") return "Nivel de riesgo no valido, el nivel debe ser: bajo, medio o alto";

    // HASTA ACA LLEGUE

}


function generarReporteDeActividades() {
    /* TU CODIGO */
    nuevoArr = [`Id: 0, Description: ${descripción}, Riesgo - ${nivelRiesgo}`]

    if (nuevoArr === "") return "No hay actividades para mostrar";

    return nuevoArr;

}

// <------- NO TOCAR -------->
module.exports = {
    agregarActividad,
    eliminarActividad,
    filtrarActividadesPorRiesgo,
    generarReporteDeActividades
}




