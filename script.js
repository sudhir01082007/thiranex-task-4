// OpenWeatherMap API Key
const apiKey = "fbad20fcd6949bb7fd228478f763b733";

// Get HTML Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const weatherCondition = document.getElementById("weatherCondition");
const country = document.getElementById("country");
const weatherIcon = document.getElementById("weatherIcon");

console.log("JavaScript Loaded Successfully");

// Hide weather card when page loads
weatherCard.style.display = "none";

// Search button
searchBtn.addEventListener("click", function () {

    console.log("Search Button Clicked");

    getWeather();

});

// Enter key support
cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        console.log("Enter Key Pressed");

        getWeather();

    }

});

// Fetch Weather
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {

        errorMessage.textContent = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;

    }

    errorMessage.textContent = "";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    console.log(url);

    try {

        const response = await fetch(url);

        console.log("Status :", response.status);

        const data = await response.json();

        console.log(data);

        if (!response.ok) {

            throw new Error(data.message);

        }

        cityName.textContent = data.name;
        country.textContent = data.sys.country;
        temperature.textContent = data.main.temp + " °C";
        feelsLike.textContent = data.main.feels_like + " °C";
        humidity.textContent = data.main.humidity + " %";
        windSpeed.textContent = data.wind.speed + " m/s";
        pressure.textContent = data.main.pressure + " hPa";
        weatherCondition.textContent = data.weather[0].description;

        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherIcon.alt = data.weather[0].description;

        weatherCard.style.display = "block";

    }

    catch (error) {

        console.log("Error :", error);

        weatherCard.style.display = "none";

        if (error.message === "city not found") {

            errorMessage.textContent = "City not found.";

        } else if (error.message.includes("Invalid API key")) {

            errorMessage.textContent = "Invalid API Key.";

        } else {

            errorMessage.textContent = error.message;

        }

    }

}