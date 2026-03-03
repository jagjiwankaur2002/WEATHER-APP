//event listner to get thelocation which is entered by person
document.addEventListener("DOMContentLoaded", () => {
document.getElementById("location-input").addEventListener('change', async () => {

    //GET THE USER ENTERED LOCATION
    const location = document.getElementById("location-input").value;

    // FETCH THE DATA 
    const weatherData = await getweatherData(location);

    //DISPPLAY THE WEATHER DATA ON PAGE 

    displayWeatherData(weatherData);
});
});

const getweatherData = async (location) => {
    if(!location) {
        return {};
    }

    const apikey = '6cc54aa27b6d848c98d6e37c4f75a557';
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apikey}`);
    const data = await response.json();
    return data;
}

function getbackgroundColor(temperature) {
    if(temperature < 0) {
        return 'lightblue';
    } else if(temperature < 10) {
  return 'lightgreen';
}

else if(temperature < 20) {
  return 'yellow';
}
else if(temperature < 30) {
  return 'lightsalmon';
} 
else {
  return 'lightcoral';
}


}

const displayWeatherData = (data) => {
    const weatherDataElement = document.getElementById("weather-data");

    if (Object.keys(data).length === 0) {
        weatherDataElement.innerHTML = "Please enter a location to see the weather";
    } else {
        const backgroundColor = getbackgroundColor(Math.floor(data.main.temp -273.15));
        weatherDataElement.style.backgroundColor = backgroundColor;

        weatherDataElement.innerHTML = `
        <h3>${data.name}</h3>
      <p>Temperature:${Math.floor(data.main.temp - 273.15)}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
}
}

window.onload = async () => {
    const weatherData = await getweatherData();
    displayWeatherData(weatherData);
}