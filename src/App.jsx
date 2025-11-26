import { useState } from "react";
import './app.css'
import axios from 'axios'
function App() {
  const [da, setData] = useState({})
  const [location, setLocation] = useState('')
  const [load, setLoad] = useState(false)

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=19b15efc74b01eb7cc0574d85791c65c&units=metric`

  const searchLocation = async (e) => {
    if (e.key === 'Enter') {
      setLoad(true)
      const res = await axios.get(url)
      console.log(res.data)
      setData(res.data)
      setLoad(false)

    }

  }

  return (
    <>
      <div className="app">
        <div className="search">
          <input
            value={location}
            onKeyDown={searchLocation}
            onChange={e => setLocation(e.target.value)}
            placeholder='Enter Location'
            type="text" />
        </div>
        {load && <p style={{ "textAlign": "center" }}>
          Loading...</p>}

        <div className="container">

          <div className="top">
            <div className="location">
              {da.name && <p>{da.name}</p>}

            </div>

            <div className="temp">
              {da.main && <h1>{da.main.temp.toFixed()}
                <small><sup>&deg;C</sup></small></h1>}

            </div>

            <div className="description">
              {da.weather && <p>{da.weather[0].description}</p>}

            </div>
          </div>
          <div className="bottom">
            <div className="feels">
              {da.main && <p>{da.main.feels_like.toFixed()}</p>}
              <p>Feels Like</p>
            </div>

            <div className="humidity">
              {da.main && <p>{da.main.humidity}</p>}
              <p>Humidity</p>
            </div>
            <div className="wind">
              {da.wind && <p className='bold'>{da.wind.speed} KPH</p>}

              <p>Wind Speed</p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default App;