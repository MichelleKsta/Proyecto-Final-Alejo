/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: main.js

    Este es el archivo principal de nuestra aplicación.
*/

// Importamos las direcciones de las API y el idioma
// desde nuestro archivo config.js
import {
    GEOCODING_API_URL,
    WEATHER_API_URL,
    LANGUAGE
} from "./config.js";

// Comprobamos que las configuraciones se hayan importado correctamente
console.log("Dashboard de Clima iniciado correctamente");

// Mostramos las direcciones de las API en la consola
console.log("API de ciudades:", GEOCODING_API_URL);
console.log("API del clima:", WEATHER_API_URL);

// Mostramos el idioma de nuestra aplicación
console.log("Idioma:", LANGUAGE);