const apiKey = "e94565737e3ac6f9ad6473024d6cf232";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }

    const data = await response.json();

    document.querySelector(".temp").innerText = `${data.main.temp}°C`;
    document.querySelector(".description").innerText = data.weather[0].description;
    document.querySelector(".city").innerText = `${data.name}, ${data.sys.country}`;
    document.querySelector(".humidity").innerText = `${data.main.humidity}%`;
    document.querySelector(".wind-speed").innerText = `${data.wind.speed} km/h`;
    document.querySelector(".rain-chance").innerText = "N/A"; // Not in API

    // Weather Icons
    const weatherType = data.weather[0].main;

    if (weatherType === "Clouds") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4834/4834559.png";
    } 
    else if (weatherType === "Clear") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3222/3222800.png";
    } 
    else if (weatherType === "Rain") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
    } 
    else if (weatherType === "Snow") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/642/642102.png";
    } 
    else if (weatherType === "Mist") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
    } 
    else if (weatherType === "Wind") {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/5532/5532989.png";
    }
    else {
        weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/3222/3222800.png"; // default
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

// Click Search
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Press Enter to Search
searchBox.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
