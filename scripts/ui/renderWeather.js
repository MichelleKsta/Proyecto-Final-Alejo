/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: renderWeather.js

    Este archivo se encarga de mostrar la información
    meteorológica de la ciudad seleccionada.
*/


// ==========================================
// IMPORTACIÓN DE FUNCIONES
// ==========================================

// Importamos la función para interpretar los códigos del clima
import { getWeatherInfo } from "../utils/weatherCodes.js";

// Importamos la función para convertir la temperatura
import { formatTemperature } from "../utils/temperature.js";


// ==========================================
// FUNCIÓN PARA MOSTRAR EL CLIMA
// ==========================================

export function renderWeather(city, weather, unit) {

    // Buscamos el contenedor donde mostraremos el clima
    const weatherContainer = document.getElementById("weatherResult");

    // Obtenemos los datos meteorológicos actuales
    const current = weather.current;

    // Obtenemos la descripción y el icono del clima
    const weatherInfo = getWeatherInfo(current.weather_code);

    // Convertimos la temperatura según la unidad seleccionada
    const temperature = formatTemperature(
        current.temperature_2m,
        unit
    );

    // Obtenemos la velocidad del viento
    const windSpeed = current.wind_speed_10m;

    // Obtenemos la hora de consulta
    const time = weather.consultationTime;

    // Obtenemos la fecha actual
    const currentDate = new Date();

    // Formateamos la fecha como día/mes/año
    const date = currentDate.toLocaleDateString("es-CO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    // Organizamos la ubicación de la ciudad
    const location = [
        city.admin1,
        city.country
    ].filter(Boolean).join(" • ");


    // ==========================================
    // MOSTRAR LA INFORMACIÓN DEL CLIMA
    // ==========================================

    weatherContainer.innerHTML = `

        <!-- Encabezado de la ciudad -->
        <div class="weather-header">

            <h2>📍 ${city.name}: ${location}</h2>

        </div>


        <!-- Información principal del clima -->
        <div class="weather-main">

            <!-- Icono del estado del clima -->
            <span class="weather-icon">
                ${weatherInfo.icon}
            </span>

            <!-- Temperatura actual -->
            <h3>${temperature}</h3>

            <!-- Descripción del clima -->
            <p>${weatherInfo.description}</p>

        </div>


        <!-- Detalles adicionales del clima -->
        <div class="weather-details">

            <!-- Velocidad del viento -->
            <div class="weather-detail">

                <span>💨</span>

                <p>Velocidad del viento:</p>

                <strong>${windSpeed} km/h</strong>

            </div>


            <!-- Hora de consulta -->
            <div class="weather-detail">

                <span>🕒</span>

                <p>Hora de consulta:</p>

                <strong>${time}</strong>

            </div>


            <!-- Fecha de consulta -->
            <div class="weather-detail">

                <span>📅</span>

                <p>Fecha de consulta:</p>

                <strong>${date}</strong>

            </div>

        </div>

    `;
}