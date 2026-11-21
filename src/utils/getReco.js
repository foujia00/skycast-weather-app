const Rain =["drizzle","freezing_drizzle","rain","freezing_rain"]
  export const getRecommandation =(weather)=>{
    if (!weather) {
        return
    }
    if (weather.condition === "snow") {
        return{type : "snow", label : "Snow", text : "It's snowing outside, drive safely."}
    }
    if (Rain.includes(weather.condition)) {
         return{type : "rain", label : "Rain", text : "It's raining outside, take umbrella."}
    }
     if (weather.condition === "thunderstorm") {
        return {type: "thunderstorm", label: "Thunderstorm", text: "Thunderstorms are expected. Stay indoors and stay safe."
        };
    }
    if (weather.condition === "fog") {
        return { type: "fog",  label: "Fog", text: "It's foggy outside, be careful while travelling."
        };
    }
if (weather.condition === "cloudy") {
        return { type: "cloudy",  label: "Cloudy",  text: "It's cloudy outside. Keep umbrella with you."
        };
    }
    if (weather.condition === "clear") {
        return {  type: "clear",  label: "Clear Sky",  text: "It's a beautiful clear day. Enjoy the sunshine!"
        };
    }
   }