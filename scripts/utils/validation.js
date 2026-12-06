/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: validation.js

    Este archivo contiene las validaciones
    que utilizaremos en nuestra aplicación.
*/

// Creamos una función para validar el nombre de una ciudad
export function validateCity(city) {

    // Eliminamos los espacios al inicio y al final
    const cleanCity = city.trim();

    // Comprobamos que el campo no esté vacío
    if (cleanCity === "") {
        return {
            valid: false,
            message: "Por favor, escribe el nombre de una ciudad."
        };
    }

    // Comprobamos que tenga mínimo dos caracteres
    if (cleanCity.length < 2) {
        return {
            valid: false,
            message: "Escribe al menos dos caracteres."
        };
    }

    // Si cumple las condiciones, la búsqueda es válida
    return {
        valid: true,
        message: ""
    };
}