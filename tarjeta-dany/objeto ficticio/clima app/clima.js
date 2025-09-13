const API_KEY = "3ae6e125c324ca703098bb966b849288"; // Clave de la API de OpenWeatherMap
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const body = document.body;
const loadingSpinner = document.getElementById("loading-spinner");
const weatherCard = document.getElementById("weather-card");
const cityNameElement = document.getElementById("city-name");
const weatherDescriptionElement = document.getElementById("weather-description");
const weatherIconElement = document.getElementById("weather-icon");
const temperatureElement = document.getElementById("temperature");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windSpeedElement = document.getElementById("wind-speed");
const cityInputContainer = document.getElementById("city-input-container");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const errorMessageElement = document.getElementById("error-message");
const welcomeMessageElement = document.querySelector(".welcome-message");

// Función para mostrar el spinner de carga
function showLoadingSpinner() {
    loadingSpinner.style.display = "block";
    weatherCard.style.display = "none";
    cityInputContainer.style.display = "none";
    welcomeMessageElement.style.display = "none";
    errorMessageElement.style.display = "none";
}

// Función para ocultar el spinner de carga
function hideLoadingSpinner() {
    loadingSpinner.style.display = "none";
}

// Función para mostrar el formulario de búsqueda de ciudad
function showCityInput() {
    cityInputContainer.style.display = "flex";
    weatherCard.style.display = "none";
    welcomeMessageElement.style.display = "none";
    errorMessageElement.style.display = "none";
}

// Función para mostrar la tarjeta del clima
function showWeatherCard() {
    weatherCard.style.display = "flex";
    cityInputContainer.style.display = "none";
    welcomeMessageElement.style.display = "none";
    errorMessageElement.style.display = "none";
}

// Función para mostrar un mensaje de error
function showErrorMessage(message) {
    errorMessageElement.textContent = message;
    errorMessageElement.style.display = "block";
    hideLoadingSpinner();
    weatherCard.style.display = "none";
    cityInputContainer.style.display = "none";
    welcomeMessageElement.style.display = "none";
}

// Función para obtener el clima por coordenadas
function fetchWeatherByCoords(lat, lon) {
    showLoadingSpinner();
    const url = `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Ciudad no encontrada o error en la API.");
            }
            return response.json();
        })
        .then(data => {
            updateWeatherUI(data);
            hideLoadingSpinner();
            showWeatherCard();
        })
        .catch(error => {
            showErrorMessage(error.message);
        });
}

// Función para obtener el clima por nombre de ciudad
function fetchWeatherByCity(city) {
    showLoadingSpinner();
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Ciudad no encontrada.");
            }
            return response.json();
        })
        .then(data => {
            updateWeatherUI(data);
            hideLoadingSpinner();
            showWeatherCard();
        })
        .catch(error => {
            showErrorMessage(error.message);
            showCityInput();
        });
}

// Función para actualizar la interfaz de usuario con los datos del clima
function updateWeatherUI(data) {
    const { name, main, weather, wind } = data;
    const weatherMain = weather[0].main.toLowerCase();

    cityNameElement.textContent = name;
    weatherDescriptionElement.textContent = weather[0].description;
    temperatureElement.textContent = `${Math.round(main.temp)}°C`;
    feelsLikeElement.textContent = `${Math.round(main.feels_like)}°C`;
    humidityElement.textContent = `${main.humidity}%`;
    windSpeedElement.textContent = `${Math.round(wind.speed)} km/h`;

    updateBackgroundAndIcon(weatherMain);
}

// Función para actualizar el fondo e icono del clima
function updateBackgroundAndIcon(weather) {
    body.className = ''; // Limpia las clases anteriores
    weatherIconElement.className = 'weather-icon'; // Limpia las clases anteriores

    if (weather.includes('clear') || weather.includes('sun')) {
        body.classList.add('sunny');
        weatherIconElement.classList.add('fas', 'fa-sun');
    } else if (weather.includes('clouds')) {
        body.classList.add('cloudy');
        weatherIconElement.classList.add('fas', 'fa-cloud');
    } else if (weather.includes('rain') || weather.includes('drizzle')) {
        body.classList.add('rainy');
        weatherIconElement.classList.add('fas', 'fa-cloud-showers-heavy');
    } else if (weather.includes('snow')) {
        body.classList.add('snowy');
        weatherIconElement.classList.add('fas', 'fa-snowflake');
    } else if (weather.includes('thunderstorm')) {
        body.classList.add('rainy');
        weatherIconElement.classList.add('fas', 'fa-bolt');
    } else {
        // Por defecto, usa nublado
        body.classList.add('cloudy');
        weatherIconElement.classList.add('fas', 'fa-cloud');
    }
}

// Función para obtener la ubicación del usuario
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                fetchWeatherByCoords(lat, lon);
            },
            (error) => {
                console.error("Error de geolocalización:", error);
                showCityInput();
                hideLoadingSpinner();
            }
        );
    } else {
        showCityInput();
        hideLoadingSpinner();
    }
}

// Event Listeners
searchButton.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
    } else {
        showErrorMessage("Por favor, ingresa un nombre de ciudad.");
    }
});

// Inicia la aplicación al cargar la página
window.onload = getLocation;
