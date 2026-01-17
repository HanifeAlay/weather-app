import React from 'react'
import { useSelector } from 'react-redux'
import '../style/TodayCard.css'

function TodayCard() {
  // REduxtan veri al 
  const { selectedCity, current, daily, loading, error } = useSelector((state) => state.weather);

  // Yükleniyorsa
  if (error) {
    return <div className='today-card today-card---loading'>Yükleniyor...</div>
  }

  // hata varsa

  if (error) {
    return (
      <div className='today-card today-card--error'>
        <strong>Hata:</strong>
        {error}
      </div>
    );
  }

  // Bugün max/min sıcaklık indexi
  const maxTemp = daily?.temperature_2m_max?.[0];
  const minTemp = daily?.temperature_2m_min?.[0];

  // Şuaki sıcaklık
  const nowTemp = current.temperature;

  // Rüzgar
  const wind = current.windspeed;

  // hava kodu emoji ikon
  const code = current.weathercode;

  // hava kodunu emojiye çevir
  const getWeatherEmoji = (weatherCode) => {
    if (weatherCode === 0) return "☀️";
    if ([1, 2].includes(weatherCode)) return "🌤️";
    if (weatherCode === 3) return "☁️";
    if ([45, 48].includes(weatherCode)) return "🌫️";
    if ([51, 53, 55].includes(weatherCode)) return "🌦️";
    if ([61, 63, 65].includes(weatherCode)) return "🌧️";
    if ([71, 73, 75].includes(weatherCode)) return "❄️";
    if ([95, 96, 99].includes(weatherCode)) return "⛈️";
    return "🌡️";
  };

  const weatherEmoji = getWeatherEmoji(code);

  return (
    <div className='today-card'>
      <div className='today-card__header'>
        <div>
          <h2 className='today-card__title'>{selectedCity}</h2>
          <p className='today-card__subtitle'>Bugünün Hava Durumu</p>
        </div>

        <div className='today-card__icon'>{weatherEmoji}</div>
      </div>

      <div className='today-card__content'>
        <div className='today-card__big'>
          <span className="today-card__now">{Math.round(nowTemp)}°</span>
          <span className="today-card__range">
            {minTemp !== undefined && maxTemp !== undefined
              ? `${Math.round(minTemp)}° / ${Math.round(maxTemp)}°`
              : ""}
          </span>
        </div>

        <div className='today-card__stars'>
          <div className='today-card__stat'>
            <span className='label'>Rüzgar</span>
            <span className='value'>{wind} km/s</span>
          </div>


          <div className='today-card__stat'>
            <span className='label'>Kod</span>
            <span className='value'>{code}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodayCard
