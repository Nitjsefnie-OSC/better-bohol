import { site } from '../site.js'
import { useApi } from '../useApi.js'

const CLOUD = <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 11.1 3.5 3.5 0 0 0 7 18z" />
const RAIN_CLOUD = <path d="M7 14h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 7.1 3.5 3.5 0 0 0 7 14z" />
const icons = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></>,
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />,
  cloud: CLOUD,
  rain: <>{RAIN_CLOUD}<path d="M8 17l-1 3M12.5 17l-1 3M17 17l-1 3" /></>,
  storm: <>{RAIN_CLOUD}<path d="M12.5 15.5l-2 3.5h3l-2 3.5" /></>,
}

// Codes are explained at https://open-meteo.com/en/docs
function describe(code, isDay) {
  const clear = isDay ? 'sun' : 'moon'
  if (code === 0) return ['Clear skies', clear]
  if (code === 1) return ['Mostly clear', clear]
  if (code === 2) return ['Partly cloudy', 'cloud']
  if (code === 3) return ['Cloudy', 'cloud']
  if (code === 45 || code === 48) return ['Foggy', 'cloud']
  if (code >= 51 && code <= 57) return ['Drizzle', 'rain']
  if (code >= 61 && code <= 67) return ['Rain', 'rain']
  if (code >= 80 && code <= 82) return ['Rain showers', 'rain']
  if (code >= 95) return ['Thunderstorm', 'storm']
  return ['', 'cloud']
}

// Shows nothing when the weather cannot be loaded.
export default function Weather() {
  const { data } = useApi('/api/weather')
  if (!data) return null
  const [label, icon] = describe(data.code, data.isDay)

  return (
    <div className="weather">
      <span className="weather-place">{site.weatherPlace}</span>
      <span className="weather-now">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">{icons[icon]}</svg>
        {data.temperature}°C {label}
      </span>
    </div>
  )
}
