
const searchBoxForCity=document.querySelector(".search input")
const searchButton=document.querySelector(".search button")
const weatherIcon=document.querySelector(".weather-icon")
const apiKey = "10c0db0391abcfce05aa91b341f86c43";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
    const data = await response.json();

    console.log(data);

    document.querySelector(".tem").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";

    if (data.weather[0].main=="Clouds"){
        weatherIcon.src="weather-icon/clouds.png";
    } else if(data.weather[0].main=="Clear"){
        weatherIcon.src="weather-icon/clear.png"
    }  else if(data.weather[0].main=="Rain"){
        weatherIcon.src="weather-icon/rain.png"
    }  else if(data.weather[0].main=="Drizzle"){
        weatherIcon.src="weather-icon/drizzle.png"
    }  else if(data.weather[0].main=="Mist"){
        weatherIcon.src="weather-icon/mist.png"
    } 
}


searchButton.addEventListener("click",()=>{
    checkWeather(searchBoxForCity.value)
})



