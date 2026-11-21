import { useLocation } from "react-router";
import { getWeather } from "../services/get-weather";
import { useEffect, useState } from "react";
import CardOne from "../components/CardOne";
import RecoCard from "../components/RecoCard";
import WeatherType from "../components/WeatherType";
import { getRecommandation } from "../utils/getReco";


const Weather = () => {
    const value = useLocation()
    const place = value.state.location
    //console.log(place);
    const [weather,setWeather] = useState(null)
    //console.log("we", weather);
    
   useEffect(()=>{
    if (!place) {
        return
    }
     const fetchWeather = async()=>{
        try {
            const result = await getWeather(place)
            //console.log(result);
            setWeather(result)
        } catch (error) {
            console.log(error);
        }
    }
    fetchWeather()
   },[place])
    
   
    return (
        <div>
            <div className="grid md:grid-cols-2 gap-5">
               <div className="space-y-3">
                 <div className="shadow-2xl rounded-2xl p-5">
                    {/* Weather Card */}
                    <CardOne place={place} weather={weather}/>
                </div>
                {/* Recommandation Card */}
                <RecoCard reco={getRecommandation(weather)}/>
               </div>
               {/* Weather Type */}
                <WeatherType place={place} weather={weather}/>
            </div>
        </div>
    );
};

export default Weather;