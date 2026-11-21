import { useState } from "react";
import LocationModal from "../components/LocationModal";


const Home = () => {
    const [click,setClick] = useState(false)
    console.log(click);
    return (
        <div >
           <div className="text-center">
             <h1 className="text-6xl text-blue-300 font-extrabold">SkyCast <span className="text-blue-400">Weather</span></h1>
            <p className="text-md text-gray-400 py-4">Check your weather cast today in SkyCast</p>
           </div>
            <div className="flex justify-center">
                <button type="button" onClick={()=>setClick(true)} className="text-lg font-medium hover:scale-105 transition-all delay-500 bg-blue-500 text-white px-5 py-1 rounded-4xl">Check Weather</button>
            </div>
            {
                click && <LocationModal onClose={()=>setClick(false)} />
            }
        </div>
    );
};

export default Home;