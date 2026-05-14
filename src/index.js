import "./style.css";

const button = document.querySelector("button");
const content = document.querySelector(".content");
const condition = content.querySelector(".condition");
const feelsLikeTemp = content.querySelector(".feelsLikeTemp");
const actualTemp = content.querySelector(".actualTemp");

async function checkWeatherAtTheLocation(location) {
  let response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&key=9BHLJ4NN7EGXSULKJM3HX9LNH&contentType=json`,
  );
  let weather = await response.json();
  let weatherCurrCond = weather.currentConditions;
  console.log(weather);
  return {
    condition: weatherCurrCond["icon"],
    actualTemp: weatherCurrCond["temp"],
    feelLikeTemp: weatherCurrCond["feelslike"],
  };
}

async function checkWeather() {
  let location = document.querySelector("input").value;

  condition.style = "display:block";
  feelsLikeTemp.style = "display:block";
  actualTemp.style = "display:block";

  checkWeatherAtTheLocation(location).then((result) => {
    getImage(result.condition).then((img) => {
      condition.querySelector(".text").textContent =
        `Current Condition at ${location}`;
      condition.querySelector("img").src = img;
      condition.querySelector("img").style.display = "block";
      condition.querySelector(".loader").style.display = "none";

      condition.querySelector(".temp").style.display = "block";
      condition.querySelector(".temp").textContent =
        "Sky Condition: " + result.condition;
    });
    getImage(tempEvaluator(result.feelLikeTemp)).then((img) => {
      feelsLikeTemp.querySelector(".text").textContent =
        `What Temperature feels like at ${location}`;
      feelsLikeTemp.querySelector("img").src = img;
      feelsLikeTemp.querySelector("img").style.display = "flex";
      feelsLikeTemp.querySelector(".loader").style.display = "none";
      feelsLikeTemp.querySelector(".temp").style.display = "block";
      feelsLikeTemp.querySelector(".temp").textContent =
        "Feels like Temperature: " + result.feelLikeTemp + "℃";
    });
    getImage(tempEvaluator(result.actualTemp)).then((img) => {
      actualTemp.querySelector(".text").textContent =
        `What Actual Temperature at ${location}`;
      actualTemp.querySelector("img").src = img;
      actualTemp.querySelector("img").style.display = "block";
      actualTemp.querySelector(".loader").style.display = "none";
      actualTemp.querySelector(".temp").style.display = "block";
      actualTemp.querySelector(".temp").textContent =
        "Actual Temperature:" + result.actualTemp + "℃";
    });
  });
}

async function getImage(text) {
  let giphyImage = await fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=p6jGQxJ1bJQ27V19hP2yHVcu5uAqgjn0&s=${text}`,
  );
  let parseImage = await giphyImage.json();
  return parseImage.data.images.original.url;
}

function tempEvaluator(temperature) {
  if (temperature < -10) {
    return "Very Cold";
  } else if (temperature >= -10 && temperature < 0) {
    return "Cold";
  } else if (temperature >= 0 && temperature < 10) {
    return "Chilly";
  } else if (temperature >= 10 && temperature < 18) {
    return "Perfect Temperature";
  } else if (temperature >= 18 && temperature < 27) {
    return "Warm";
  } else {
    return "Hot";
  }
}
button.addEventListener("click", checkWeather);
