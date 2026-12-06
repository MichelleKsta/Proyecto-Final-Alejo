/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: storage.js

    Este archivo permite guardar y recuperar
    el historial de ciudades y la unidad de temperatura
    utilizando LocalStorage.
*/

// Creamos una clave para identificar el historial
const HISTORY_KEY = "weatherSearchHistory";

// Creamos una clave para guardar la unidad de temperatura
const TEMPERATURE_KEY = "weatherTemperatureUnit";


// ==========================================
// FUNCIONES DEL HISTORIAL DE BÚSQUEDAS
// ==========================================

// Función para obtener el historial de búsquedas
export function getSearchHistory() {

    try {

        // Recuperamos los datos guardados en LocalStorage
        const savedHistory = localStorage.getItem(HISTORY_KEY);

        // Convertimos los datos de JSON a JavaScript
        const history = savedHistory ? JSON.parse(savedHistory) : [];

        // Comprobamos que los datos sean una lista
        return Array.isArray(history) ? history : [];

    } catch (error) {

        // Si ocurre un error, devolvemos una lista vacía
        return [];
    }
}


// Función para guardar una ciudad en el historial
export function saveSearchHistory(city) {

    // Obtenemos el historial actual
    const history = getSearchHistory();

    // Eliminamos una búsqueda anterior de la misma ciudad
    const updatedHistory = history.filter(
        item => item.id !== city.id
    );

    // Agregamos la ciudad al inicio del historial
    updatedHistory.unshift(city);

    // Conservamos solamente las últimas cinco ciudades
    const limitedHistory = updatedHistory.slice(0, 5);

    try {

        // Convertimos el historial a JSON y lo guardamos
        localStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(limitedHistory)
        );

    } catch (error) {

        // Mostramos un mensaje si no se puede guardar
        console.error("No se pudo guardar el historial:", error);
    }
}


// Función para eliminar una ciudad del historial
export function removeSearchHistory(cityId) {

    // Obtenemos el historial guardado
    const history = getSearchHistory();

    // Filtramos el historial y quitamos la ciudad seleccionada
    const updatedHistory = history.filter(
        item => item.id !== cityId
    );

    try {

        // Guardamos nuevamente el historial actualizado
        localStorage.setItem(
            HISTORY_KEY,
            JSON.stringify(updatedHistory)
        );

    } catch (error) {

        // Mostramos un mensaje si ocurre un problema
        console.error("No se pudo actualizar el historial:", error);
    }
}


// ==========================================
// FUNCIONES DE LA UNIDAD DE TEMPERATURA
// ==========================================

// Función para obtener la unidad de temperatura guardada
export function getTemperatureUnit() {

    try {

        // Recuperamos la unidad guardada en LocalStorage
        const savedUnit = localStorage.getItem(TEMPERATURE_KEY);

        // Comprobamos que sea Celsius o Fahrenheit
        if (savedUnit === "C" || savedUnit === "F") {
            return savedUnit;
        }

        // Si no existe una preferencia, utilizamos Celsius
        return "C";

    } catch (error) {

        // Si ocurre un error, utilizamos Celsius por defecto
        return "C";
    }
}


// Función para guardar la unidad de temperatura
export function saveTemperatureUnit(unit) {

    // Comprobamos que la unidad sea válida
    if (unit !== "C" && unit !== "F") {
        return;
    }

    try {

        // Guardamos la unidad seleccionada en LocalStorage
        localStorage.setItem(TEMPERATURE_KEY, unit);

    } catch (error) {

        // Mostramos un mensaje si no se puede guardar
        console.error("No se pudo guardar la unidad de temperatura:", error);
    }
}