import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const localDay = new Date().toLocaleDateString()
  const localTime = new Date().toLocaleTimeString()
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY

  const fetchWeatherData = async (city) => {
    try {
      const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&lang=pt`)
      const data = await response.json()
      setWeatherData(data)
    } catch (error) {
      console.error('Erro ao buscar dados do clima:', error)
    }
  }

  useEffect(() => {
    fetchWeatherData('São Paulo')
  }, [])

  return (
    <>
      <div className='header-container'>
        <div className='header-content'>
          <div>
            <h1>Temperatura</h1>
          </div>
          <div>
            <nav className='header-menu'>
              <a href='#'>Início</a>
              <a href='#'>Calendário</a>
            </nav>
          </div>
          <div>
            <button className='header-button'>Locais</button>
          </div>
        </div>
      </div>

      <section className='actual-temperature'>
        <div className='actual-temperature-content'>
          <div>
            <h2 className='city-name'>{weatherData ? `${weatherData.location.name}, ${weatherData.location.region}, ${weatherData.location.country}` : 'Carregando...'}</h2>
            <p className='current-day'>{localDay} - {localTime}</p>
          </div>

          <div style={{ display: 'flex' }}>

            <h1 className='city-temperature'>
              {weatherData ? `${weatherData.current.temp_c}ºC` : 'Carregando...'}

              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center' }}>
                <p className='condition-text' style={{ fontSize: '18px' }}>{weatherData ? weatherData.current.condition.text : ''}</p>
                <img src={weatherData ? weatherData.current.condition.icon : ''} alt={weatherData ? weatherData.current.condition.text : ''} />
              </div>
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', color: '#FFF', fontWeight: '500' }}>
            <div>
              <p className='city-temperature-max'>
                {weatherData ? `${weatherData.forecast.forecastday[0].day.maxtemp_c}ºC` : ''}
              </p>
            </div>
            <p className='city-temperature-min'>
              {weatherData ? `${weatherData.forecast.forecastday[0].day.mintemp_c}ºC` : ''}
            </p>

          </div>

        </div>
      </section>

      <section className='forecast-calendar'>

        <div>
          <h1 className='forecast-calendar-title'>Calendário da Semana</h1>
        </div>
        <div className='forecast-calendar-content'>
          <div className='forecast-day-card'>
            <p>Seg</p>

            <div className='forecast-day-details'>
              <p>Min 18ºC</p>
              <p>Max 25ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Ter</p>
            <div className='forecast-day-details'>
              <p>Min 21ºC</p>
              <p>Max 27ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Qua</p>
            <div className='forecast-day-details'>
              <p>Min 19ºC</p>
              <p>Max 26ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Qui</p>
            <div className='forecast-day-details'>
              <p>Min 15ºC</p>
              <p>Max 24ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Sex</p>
            <div className='forecast-day-details'>
              <p>Min 18ºC</p>
              <p>Max 29ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Sáb</p>
            <div className='forecast-day-details'>
              <p>Min 20ºC</p>
              <p>Max 31ºC</p>
            </div>
          </div>
          <div className='forecast-day-card'>
            <p>Dom</p>
            <div className='forecast-day-details'>
              <p>Min 17ºC</p>
              <p>Max 28ºC</p>
            </div>
          </div>

        </div>

        <div>
          <button className='see-more-button'>Ver mais</button>
        </div>
      </section>

      <section>
        <footer className='footer'>
          <p>Desenvolvido por Kleyton Holanda &copy; 2024</p>
        </footer>
      </section>
    </>
  )
}

export default App
