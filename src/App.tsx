import { useEffect, useState } from 'react'
import { APIkey } from './config.js'
import { CardinalSubset,cardinalFromDegree} from 'cardinal-direction'

function App() {
  interface Location {
    lat: number,
    lon: number,
  }
  interface WeatherDataType {
    main: {
      temp: number,
      feels_like: number,
    },
    weather: Array<{
      description: string
    }>,
    wind: {
      speed: number,
      deg: number,
      gust: number,

    } 
  }
  const [weatherData, setweatherData] = useState<WeatherDataType>()

  const getWeatherData = (loc: Location) => {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&appid=${APIkey}&units=metric`)
      .then(res => res.json())
      .then(data => {
        setweatherData(data)
      })
  }

  useEffect(() => {
    getWeatherData({ lat: 13, lon: -59 });
  }, [])

  return (
    <>
      {weatherData ?
        <div className="flex flex-col items-center text-3xl">
          <p>Welcome to BIM Weather App</p>
          <p> Current Temperature: {weatherData.main.temp} &deg;C</p>
          <p className="text-lg">Current Condition: {weatherData.weather[0].description}</p>
          <p className="text-lg"> Feels Like: {weatherData.main.feels_like} &deg;C</p>
          <p className="text-lg"> Wind Speed: {weatherData.wind.speed} &deg;C m/s with gust up to {weatherData.wind.gust} &deg;C  moving{cardinalFromDegree(weatherData.wind.deg,CardinalSubset.Intercardinal)} direction </p>
          

        </div>
        :
        <div className="flex items-center justify-center h-screen w-screen">
          <p className="text-6xl">Loading...</p>
        </div>
      }
    </>
  )
}
export default App
