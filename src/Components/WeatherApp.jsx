import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const WeatherApp = () => {

    let [cityName , setCityName] = useState("")

    let apiKey = import.meta.env.VITE_API_KEY

    let [fetchData , setFetchData] = useState(null)

    let [loading , setLoading] = useState(false)

    let [error , setError] = useState("")

    let handleSearch = () =>{
        
        setLoading(true)

        fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`)
        .then((response)=>{
            if(response.ok){
                return response.json()
            }
            else{
                throw new Error("Faild to fetch ")
            }
        })
        .then((data)=>{
            setFetchData(data)
            setError("")
            setCityName("")
        })
        .catch((error)=>{
            setError(error.message)
            setFetchData(null)
        })
        .finally(()=>{
            setLoading(false)
        })
    }

    let bgColor = fetchData ? fetchData.current.temp_c > 30 ? "orange" : fetchData.current.temp_c < 20 ? "green" : "blue" : "white"


  return (
    <div className='mainDiv'>
        <div>
            <h3>Weather App 🌦️</h3>
            <TextField id="outlined-basic" label="Enter City Name" variant="outlined" value={cityName} onChange={(e)=>setCityName(e.target.value)}/><br /><br />
            <Button variant="contained" onClick={handleSearch} >Search</Button>
        </div>
        {loading && <h3>⏳ Loading....</h3>}
        {error && <h3 style={{color:"red"}}>{error}</h3>}
        <div>
            {fetchData && (
                <>
                <h3>{`Location Name : ${fetchData.location.name}`}</h3>
                <h6>{`Region : ${fetchData.location.region} - Country : ${fetchData.location.country}`}</h6>
                <img src={fetchData.current.condition.icon} alt="weather" />
                <h3>{`Condition : ${fetchData.current.condition.text}`}</h3>
                <h3 style={{color : bgColor}}>{`Tempture : ${fetchData.current.temp_c}°C`}</h3>
                <h4>{`Humidity : ${fetchData.current.humidity}`}</h4>
                <p>{`Wind Speed : ${fetchData.current.wind_kph}`}</p>  
                </>
            )}
        </div>
    </div>
  )
}

export default WeatherApp

