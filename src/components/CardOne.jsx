import { MapPin } from "lucide-react";
import StatCard from "./StatCard";


const CardOne = ({place,weather}) => {
    const stat = [
        {icon : "" , label : "Feels Like" , value : `${weather?.feelslike}`},
        {icon : "" , label : "Humidity" , value : `${weather?.humidity}`},
        {icon : "" , label : "Wind Speed" , value : `${weather?.windSpeed}`}

    ]
    return (
        <div className="space-y-3">
                        <h1 className="text-2xl text-blue-400 font-semibold">Today's Weather Details</h1>
                        <div className="flex items-center gap-3">
                            <MapPin size={30}/>
                            <h2 className="text-4xl font-semibold">{place.name}</h2>
                        </div>
                        <div className="flex items-center gap-16">
                            <h3 className="text-6xl font-extrabold">{weather?.temperature} C</h3>
                            <p className="text-4xl font-semibold">{weather?.description}</p>
                        </div>
                        <div className="flex items-center justify-between gap-2 ">
                            
                            {
                                stat.map((s)=>(<StatCard key={s.label} s={s}/>))
                            }
                        </div>
                    </div>
    );
};

export default CardOne;