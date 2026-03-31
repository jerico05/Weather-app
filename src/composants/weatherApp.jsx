import { useState, useEffect } from "react"
import WeatherForm from './weatherForm'
import WeatherInfos from './weatherInfos'
import Loader from "./loader"
import "../App.css"

const WEATHERAPI_KEY = "078f019f09be4ac191d110242262103"
const WEATHERAPI_URL = "http://api.weatherapi.com/v1/current.json?aqui?=no"


export default function weatherApp() {

    const [weather, setWeather] = useState(null);

    useEffect(()=>{
        document.title =`Météo | ${weather?.location.name ?? ''}`
    }, [weather])

    useEffect(()=>{
        loadInfo();
    }, [])

    async function loadInfo(city='london'){
        try {
            const request = await fetch(`${WEATHERAPI_URL}&key=${WEATHERAPI_KEY}&q=${city}`)
            const json = await request.json()

            setTimeout(()=>{
                setWeather(json)
            },2000)
            console.log(json)
            
        } catch (error) {
            console.error("Erreur de chargement", error)
        }
    }

    function handleChange(city){
        setWeather(null);
        loadInfo(city);
    }
    return(
        <>
          <div className="container">
            <h1>METEO</h1>
            <WeatherForm onChangeCity={handleChange}/>
            {weather ? <WeatherInfos weather={weather}/> : <Loader/>}
          </div>
        </>
    )
}