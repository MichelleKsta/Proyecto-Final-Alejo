/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: temperature.js

    Este archivo contiene las funciones necesarias
    para convertir temperaturas entre Celsius y Fahrenheit.
*/

// Función para convertir Celsius a Fahrenheit
export function celsiusToFahrenheit(celsius) {

    // Aplicamos la fórmula de conversión
    const fahrenheit = (celsius * 9 / 5) + 32;

    // Devolvemos la temperatura convertida
    return fahrenheit;
}


// Función para convertir Fahrenheit a Celsius
export function fahrenheitToCelsius(fahrenheit) {

    // Aplicamos la fórmula de conversión
    const celsius = (fahrenheit - 32) * 5 / 9;

    // Devolvemos la temperatura convertida
    return celsius;
}


// Función para mostrar la temperatura según la unidad seleccionada
export function formatTemperature(celsius, unit) {

    // Comprobamos si la unidad seleccionada es Fahrenheit
    if (unit === "F") {

        // Convertimos la temperatura a Fahrenheit
        const fahrenheit = celsiusToFahrenheit(celsius);

        // Devolvemos la temperatura redondeada con su unidad
        return `${Math.round(fahrenheit)} °F`;
    }

    // Si la unidad es Celsius, devolvemos la temperatura original
    return `${Math.round(celsius)} °C`;
}