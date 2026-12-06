/*
    PROYECTO: Dashboard de Clima
    ARCHIVO: main.js

    Este es el archivo principal de nuestra aplicación.
    Aquí conectamos las funciones de los demás archivos.
*/


// ==========================================
// IMPORTACIÓN DE FUNCIONES
// ==========================================

import {
    findCities,
    getWeatherByCity
} from "./services/weatherService.js";

import { validateCity } from "./utils/validation.js";

import {
    getSearchHistory,
    saveSearchHistory,
    removeSearchHistory,
    getTemperatureUnit,
    saveTemperatureUnit
} from "./utils/storage.js";

import { renderCities } from "./ui/renderCities.js";
import { renderWeather } from "./ui/renderWeather.js";
import { renderHistory } from "./ui/renderHistory.js";

import {
    renderMessage,
    clearMessage
} from "./ui/renderStatus.js";


// ==========================================
// ELEMENTOS DEL HTML
// ==========================================

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const citySelect = document.getElementById("citySelect");
const unitSelect = document.getElementById("unitSelect");


// ==========================================
// VARIABLES DE LA APLICACIÓN
// ==========================================

let foundCities = [];
let selectedCity = null;
let currentWeather = null;


// ==========================================
// CONFIGURACIÓN INICIAL
// ==========================================

// Recuperamos la unidad de temperatura guardada
unitSelect.value = getTemperatureUnit();

// Mostramos el historial guardado
updateHistory();


// ==========================================
// FUNCIÓN PARA ACTUALIZAR EL HISTORIAL
// ==========================================

function updateHistory() {

    // Obtenemos las ciudades guardadas
    const history = getSearchHistory();

    // Mostramos el historial y conectamos sus botones
    renderHistory(
        history,
        showWeather,
        handleRemoveHistory
    );
}


// ==========================================
// FUNCIÓN PARA ELIMINAR UNA CIUDAD
// ==========================================

function handleRemoveHistory(cityId) {

    // Eliminamos la ciudad del historial
    removeSearchHistory(cityId);

    // Comprobamos si eliminamos la ciudad seleccionada
    if (selectedCity && selectedCity.id === cityId) {

        // Limpiamos el campo de búsqueda
        cityInput.value = "";

        // Quitamos la ciudad seleccionada
        selectedCity = null;

        // Limpiamos la información del clima
        currentWeather = null;

        // Limpiamos las ciudades encontradas
        foundCities = [];

        // Reiniciamos el selector de ciudades
        renderCities([]);

        // Mostramos el mensaje inicial
        document.getElementById("weatherResult").innerHTML = `
            <h2>Consulta el clima de tu ciudad</h2>
        `;

        // Limpiamos los mensajes anteriores
        clearMessage();
    }

    // Actualizamos el historial
    updateHistory();
}


// ==========================================
// FUNCIÓN PARA BUSCAR CIUDADES
// ==========================================

async function handleSearch(event) {

    // Evitamos que el formulario recargue la página
    event.preventDefault();

    // Obtenemos el nombre escrito por el usuario
    const cityName = cityInput.value;

    // Validamos el nombre de la ciudad
    const validation = validateCity(cityName);

    // Comprobamos si el nombre es válido
    if (!validation.valid) {

        // Mostramos el mensaje de validación
        renderMessage(validation.message, "error");

        return;
    }

    // Desactivamos el botón mientras buscamos
    searchButton.disabled = true;

    // Mostramos un mensaje de carga
    renderMessage("Buscando ciudades...", "loading");

    try {

        // Buscamos las ciudades utilizando su nombre
        foundCities = await findCities(cityName.trim());

        // Comprobamos si encontramos resultados
        if (foundCities.length === 0) {

            // Limpiamos las ciudades anteriores
            foundCities = [];

            // Limpiamos el selector
            renderCities([]);

            // Mostramos un mensaje de error
            renderMessage(
                "No se encontraron ciudades. Intenta con otro nombre.",
                "error"
            );

            return;
        }

        // Mostramos las ciudades encontradas
        renderCities(foundCities);

        // Indicamos que debe seleccionar una ciudad
        renderMessage(
            "Selecciona una ciudad para consultar su clima.",
            "info"
        );

    } catch (error) {

        // Mostramos un mensaje si ocurre un problema
        renderMessage(
            "Ocurrió un error al buscar las ciudades.",
            "error"
        );

        // Mostramos el error en la consola
        console.error("Error al buscar ciudades:", error);

    } finally {

        // Activamos nuevamente el botón
        searchButton.disabled = false;
    }
}


// ==========================================
// FUNCIÓN PARA CONSULTAR EL CLIMA
// ==========================================

async function showWeather(city) {

    // Mostramos un mensaje de carga
    renderMessage("Consultando el clima...", "loading");

    try {

        // Consultamos el clima de la ciudad seleccionada
        const result = await getWeatherByCity(city);

        // Guardamos la ciudad seleccionada
        selectedCity = city;

        // Guardamos la información del clima
        currentWeather = result.weather;

        // Obtenemos la hora exacta de la consulta
        const consultationTime = new Date();

        // Formateamos la hora local
        const exactTime = consultationTime.toLocaleTimeString("es-CO", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });

        // Guardamos la hora de consulta en los datos del clima
        currentWeather.consultationTime = exactTime;

        // Mostramos el nombre de la ciudad en la barra
        cityInput.value = city.name;

        // Obtenemos la unidad de temperatura seleccionada
        const unit = unitSelect.value;

        // Mostramos la información del clima
        renderWeather(
            result.city,
            currentWeather,
            unit
        );

        // Guardamos la ciudad en el historial
        saveSearchHistory(city);

        // Actualizamos el historial
        updateHistory();

        // Limpiamos los mensajes anteriores
        clearMessage();

    } catch (error) {

        // Mostramos un mensaje si ocurre un problema
        renderMessage(
            "No se pudo consultar el clima. Intenta nuevamente.",
            "error"
        );

        // Mostramos el error en la consola
        console.error("Error al consultar el clima:", error);
    }
}


// ==========================================
// EVENTO DEL FORMULARIO DE BÚSQUEDA
// ==========================================

searchForm.addEventListener("submit", handleSearch);


// ==========================================
// EVENTO DEL SELECTOR DE CIUDADES
// ==========================================

citySelect.addEventListener("change", () => {

    // Comprobamos que haya seleccionado una opción válida
    if (citySelect.value === "") {
        return;
    }

    // Obtenemos la posición de la ciudad seleccionada
    const selectedIndex = Number(citySelect.value);

    // Recuperamos la ciudad correspondiente
    const city = foundCities[selectedIndex];

    // Consultamos el clima
    if (city) {
        showWeather(city);
    }
});


// ==========================================
// EVENTO DEL SELECTOR DE TEMPERATURA
// ==========================================

unitSelect.addEventListener("change", () => {

    // Obtenemos la unidad seleccionada
    const unit = unitSelect.value;

    // Guardamos la preferencia
    saveTemperatureUnit(unit);

    // Comprobamos si tenemos una ciudad y su clima
    if (selectedCity && currentWeather) {

        // Actualizamos la temperatura
        renderWeather(
            selectedCity,
            currentWeather,
            unit
        );
    }
});


// ==========================================
// MENSAJE DE INICIO
// ==========================================

console.log("Dashboard de Clima iniciado correctamente...");