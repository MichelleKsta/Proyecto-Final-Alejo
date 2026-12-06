/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: weather.js

    Este archivo se encarga de consultar
    el clima actual de una ciudad.
*/

// Importamos la dirección de la API del clima
import { WEATHER_API_URL } from "../config.js";

// Creamos una función para consultar el clima
export async function getCurrentWeather(latitude, longitude) {

    // Construimos la dirección con las coordenadas de la ciudad
    const url = `${WEATHER_API_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto`;

    // Realizamos la solicitud a la API
    const response = await fetch(url);

    // Comprobamos si la respuesta fue correcta
    if (!response.ok) {
        throw new Error("No se pudo consultar el clima");
    }

    // Convertimos la respuesta a formato JSON
    const data = await response.json();

    // Devolvemos los datos del clima actual
    return data;
}