async function getWeather(){

  const city = document.getElementById("cityInput").value;

  const apiKey = "1956b49267d193a7648fa9cc6a1095aa";

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try{

    const response = await fetch(url);

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("weatherCard").style.display = "block";

    document.getElementById("cityName").innerText =
      data.name;

    document.getElementById("temperature").innerText =
      `Temperature: ${data.main.temp} °C`;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    document.getElementById("windSpeed").innerText =
      `Wind Speed: ${data.wind.speed} m/s`;

    document.getElementById("weatherCondition").innerText =
      `Condition: ${data.weather[0].main}`;

  }

  catch(error){

    alert(error.message);

  }

}