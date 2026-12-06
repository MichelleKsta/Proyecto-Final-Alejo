/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: weatherService.js

    Este archivo conecta la búsqueda de ciudades
    con la consulta del clima.
*/

// Importamos la función que busca ciudades
import { searchCities } from "../api/geocoding.js";

// Importamos la función que consulta el clima
import { getCurrentWeather } from "../api/weather.js";


// Función para buscar el clima de una ciudad seleccionada
export async function getWeatherByCity(city) {

    // Comprobamos que la ciudad tenga coordenadas
    if (!city || city.latitude == null || city.longitude == null) {
        throw new Error("La ciudad seleccionada no tiene coordenadas válidas");
    }

    // Consultamos el clima utilizando las coordenadas
    const weather = await getCurrentWeather(
        city.latitude,
        city.longitude
    );

    // Devolvemos la información de la ciudad y su clima
    return {
        city: city,
        weather: weather
    };
}


// Función para buscar ciudades por su nombre
export async function findCities(cityName) {

    // Buscamos las ciudades utilizando la API de geocodificación
    const cities = await searchCities(cityName);

    // Devolvemos la lista de ciudades encontradas
    return cities;
}