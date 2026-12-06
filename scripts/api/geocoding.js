/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: geocoding.js

    Este archivo se encarga de buscar ciudades
    utilizando la API de Open-Meteo.
*/

// Importamos la dirección de la API y el idioma
import {
    GEOCODING_API_URL,
    LANGUAGE
} from "../config.js";

// Creamos una función para buscar ciudades
export async function searchCities(city) {

    // Construimos la dirección para realizar la búsqueda
    const url = `${GEOCODING_API_URL}?name=${encodeURIComponent(city)}&count=5&language=${LANGUAGE}&format=json`;

    // Realizamos la solicitud a la API
    const response = await fetch(url);

    // Comprobamos si la respuesta fue correcta
    if (!response.ok) {
        throw new Error("No se pudo realizar la búsqueda de ciudades");
    }

    // Convertimos la respuesta a formato JSON
    const data = await response.json();

    // Devolvemos las ciudades encontradas
    return data.results || [];
}