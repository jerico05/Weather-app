import { useState } from "react"
import "../App.css"

export default function weatherForm({onChangeCity}) {

    const [city, setCity]= useState("");

    function handleChange(e){
        const value = e.target.value
        if(value !== ""){
            setCity(value)
        }
    }

    function handleSubmit(e){
        e.preventDefault()
        onChangeCity(city)
    }
    return(
        <>
        <form onSubmit={handleSubmit} >
            <input type="text" onChange={handleChange} />
            <button onClick={handleSubmit} type="submit">Rechercher</button>
        </form>
        </>
    )
}