

const WeatherType = ({place,weather}) => {
    return (
       <div className="shadow-2xl flex flex-col items-center justify-between rounded-2xl p-5">
                    <div>
                        <h2 className="text-blue-950 font-bold text-2xl">Live in {place.name}</h2>
                    </div>
                    <div className="flex  items-center justify-center">
                          <p className="text-4xl font-semibold">{weather?.description}</p>
                    </div>
                    <div className="flex  items-center justify-center">
                          <span className=" rounded-full border-2 border-purple-400 p-2 font-medium text-lg">Feels Like : {weather?.feelslike}</span>
                    </div>
                </div>
    );
};

export default WeatherType;