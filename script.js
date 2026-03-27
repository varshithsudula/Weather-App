const apiKey = "eb2d3d82f7dac2210edf84f137f9bc2a";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    city = city.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`
    );

    document.querySelector(".weather").style.display = "none";
    document.querySelector(".error").style.display = "none";

    if (!response.ok) {
        document.querySelector(".error").style.display = "block";
        return;
    }

    const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";

    const iconMap = {
        Clouds:  "images/clouds.png",
        Clear:   "images/clear.png",
        Rain:    "images/rain.png",
        Drizzle: "images/drizzle.png",
        Mist:    "images/mist.png",
        Snow:    "images/snow.png"
    };
    weatherIcon.src = iconMap[data.weather[0].main] || "images/rain.png";

    document.querySelector(".weather").style.display = "block";
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(searchBox.value);
});


