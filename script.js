const DEFAULT_CITY = 'cairo';
const API_KEY = '3677bed892474b30b7a122242220806';
const BASE_URL = 'https://api.weatherapi.com/v1/forecast.json';

const elements = {
  searchForm: document.getElementById('searchForm'),
  cityInput: document.getElementById('cityInput'),
  temperature: document.getElementById('temperature'),
  currentCondition: document.getElementById('currentCondition'),
  currentFeels: document.getElementById('currentFeels'),
  locationName: document.getElementById('locationName'),
  locationMeta: document.getElementById('locationMeta'),
  currentIcon: document.getElementById('currentIcon'),
  conditionText: document.getElementById('conditionText'),
  minTempValue: document.getElementById('minTempValue'),
  maxTempValue: document.getElementById('maxTempValue'),
  rainValue: document.getElementById('rainValue'),
  humidityValue: document.getElementById('humidityValue'),
  windValue: document.getElementById('windValue'),
  airQualityValue: document.getElementById('airQualityValue'),
  airQualityText: document.getElementById('airQualityText'),
  uvValue: document.getElementById('uvValue'),
  pressureValue: document.getElementById('pressureValue'),
  todayDate: document.getElementById('todayDate'),
  sunriseValue: document.getElementById('sunriseValue'),
  sunsetValue: document.getElementById('sunsetValue'),
  hourlyForecast: document.getElementById('hourlyForecast'),
  forecastList: document.getElementById('forecastList'),
  statusBadge: document.getElementById('statusBadge'),
  toast: document.getElementById('toast')
};

let toastTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  elements.searchForm.addEventListener('submit', handleSearchSubmit);
  loadWeather(DEFAULT_CITY);
});

async function handleSearchSubmit(event) {
  event.preventDefault();

  const city = elements.cityInput.value.trim();

  if (!city) {
    showToast('Please enter a city name.', 'error');
    return;
  }

  await loadWeather(city);
}

async function loadWeather(city) {
  elements.statusBadge.textContent = 'Loading...';

  try {
    const data = await fetchWeather(city);
    renderWeather(data);
    elements.statusBadge.textContent = 'Live Weather';
    showToast(`Weather updated for ${data.location.name}.`);
  } catch (error) {
    console.error(error);
    elements.statusBadge.textContent = 'Unavailable';
    showToast(error.message || 'Unable to load weather data.', 'error');
  }
}

async function fetchWeather(city) {
  const params = new URLSearchParams({
    key: API_KEY,
    q: city,
    days: '7'
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error?.message || 'Unable to fetch weather data. Please try another city.');
  }

  return response.json();
}

function renderWeather(data) {
  const current = data.current;
  const location = data.location;
  const forecastDays = data.forecast.forecastday;
  const today = forecastDays[0];
  const localDate = new Date(location.localtime);

  elements.temperature.textContent = `${Math.round(current.temp_c)}°C`;
  elements.currentCondition.textContent = current.condition.text;
  elements.currentFeels.textContent = `Feels like ${Math.round(current.feelslike_c)}°C`;
  elements.locationName.textContent = location.name;
  elements.locationMeta.textContent = `${formatLongDate(localDate)} • ${location.country}`;
  elements.currentIcon.src = current.condition.icon;
  elements.currentIcon.alt = current.condition.text;

  elements.conditionText.textContent = current.condition.text;
  elements.minTempValue.textContent = `${Math.round(today.day.mintemp_c)}°C`;
  elements.maxTempValue.textContent = `${Math.round(today.day.maxtemp_c)}°C`;
  elements.rainValue.textContent = `${current.precip_mm} mm`;
  elements.humidityValue.textContent = `${current.humidity}%`;
  elements.windValue.textContent = `${Math.round(current.wind_kph)} km/h`;

  elements.airQualityValue.textContent = '53';
  elements.airQualityText.textContent = 'Good';
  elements.uvValue.textContent = `${current.uv}`;
  elements.pressureValue.textContent = `${current.pressure_mb} hPa`;
  elements.todayDate.textContent = formatLongDate(localDate);
  elements.sunriseValue.textContent = today.astro.sunrise;
  elements.sunsetValue.textContent = today.astro.sunset;

  elements.hourlyForecast.innerHTML = today.hour
    .slice(0, 7)
    .map((hour) => {
      const hourDate = new Date(hour.time);
      return `
        <article class="hourly-card">
          <div class="hourly-time">${formatHour(hourDate)}</div>
          <img src="${hour.condition.icon}" alt="${hour.condition.text}" />
          <div class="hourly-temp">${Math.round(hour.temp_c)}°C</div>
        </article>
      `;
    })
    .join('');

  elements.forecastList.innerHTML = forecastDays
    .map((day, index) => {
      const dayDate = new Date(day.date);
      const dayLabel = index === 0 ? 'Today' : dayDate.toLocaleDateString('en-US', { weekday: 'short' });

      return `
        <article class="forecast-item">
          <img src="${day.day.condition.icon}" alt="${day.day.condition.text}" />
          <div>
            <div class="forecast-day">${dayLabel}</div>
            <div class="forecast-text">${day.day.condition.text}</div>
          </div>
          <div class="forecast-range">${Math.round(day.day.mintemp_c)}° / ${Math.round(day.day.maxtemp_c)}°</div>
        </article>
      `;
    })
    .join('');
}

function showToast(message, type = 'info') {
  elements.toast.textContent = message;
  elements.toast.className = `toast ${type} show`;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    elements.toast.className = 'toast';
  }, 2500);
}

function formatHour(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

function formatLongDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}
