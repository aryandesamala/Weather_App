const apiKey = '6ca6dfbd605b178bd59c921e4fc88abf';

const citySearchInput = document.getElementById('citySearch');
const searchButton = document.getElementById('searchButton');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const weatherContent = document.getElementById('weather-content');

const weatherIconMap = {
    '01d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="orange" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    '01n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    '02d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    '02n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    '03d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M2 12h1.26a8 8 0 0 1 15.48 3.46"></path></svg>`,
    '03n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M2 12h1.26a8 8 0 0 1 15.48 3.46"></path></svg>`,
    '04d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M2 12h1.26a8 8 0 0 1 15.48 3.46"></path></svg>`,
    '04n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M2 12h1.26a8 8 0 0 1 15.48 3.46"></path></svg>`,
    '09d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15c0-4.4-3.6-8-8-8s-8 3.6-8 8"></path><path d="M16 14l-4 4-4-4"></path></svg>`,
    '09n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15c0-4.4-3.6-8-8-8s-8 3.6-8 8"></path><path d="M16 14l-4 4-4-4"></path></svg>`,
    '10d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M16 14l-4 4-4-4"></path></svg>`,
    '10n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M16 14l-4 4-4-4"></path></svg>`,
    '11d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.92V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.08A10 10 0 0 1 12 3a10 10 0 0 1 9 13.92z"></path><polyline points="12 12 12 22"></polyline><polyline points="16 12 12 16 8 12"></polyline></svg>`,
    '11n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.92V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.08A10 10 0 0 1 12 3a10 10 0 0 1 9 13.92z"></path><polyline points="12 12 12 22"></polyline><polyline points="16 12 12 16 8 12"></polyline></svg>`,
    '13d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 17.58A5 5 0 0 0 15 8h-1.26A8 8 0 1 0 4 16.25"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="12" y1="18" x2="12" y2="18"></line><line x1="16" y1="16" x2="16" y2="16"></line><line x1="8" y1="20" x2="8" y2="20"></line><line x1="12" y1="22" x2="12" y2="22"></line><line x1="16" y1="20" x2="16" y2="20"></line></svg>`,
    '13n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 17.58A5 5 0 0 0 15 8h-1.26A8 8 0 1 0 4 16.25"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="12" y1="18" x2="12" y2="18"></line><line x1="16" y1="16" x2="16" y2="16"></line><line x1="8" y1="20" x2="8" y2="20"></line><line x1="12" y1="22" x2="12" y2="22"></line><line x1="16" y1="20" x2="16" y2="20"></line></svg>`,
    '50d': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
    '50n': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
};

const showLoading = () => {
    weatherContent.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loader.classList.remove('hidden');
};

const hideLoading = () => {
    loader.classList.add('hidden');
};

const showError = (message) => {
    hideLoading();
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
};

const showWeather = () => {
    errorMessage.classList.add('hidden');
    weatherContent.classList.remove('hidden');
    hideLoading();
};

const fetchWeather = async (city) => {
    if (apiKey === 'YOUR_API_KEY') {
        showError('Please add your OpenWeatherMap API key in the script.');
        return;
    }
    showLoading();

    try {
        const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
        if (!weatherResponse.ok) {
            throw new Error(`City not found. Please check the spelling.`);
        }
        const weatherData = await weatherResponse.json();

        const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`);
        if (!forecastResponse.ok) {
            throw new Error('Could not fetch forecast data.');
        }
        const forecastData = await forecastResponse.json();
        
        updateUI(weatherData, forecastData);
        showWeather();

    } catch (error) {
        showError(error.message);
    }
};

const updateUI = (weather, forecast) => {
    document.getElementById('city-name').textContent = `${weather.name}, ${weather.sys.country}`;
    document.getElementById('current-time').textContent = new Date().toLocaleString('en-US', { weekday: 'long', hour: 'numeric', minute: 'numeric', hour12: true });
    document.getElementById('current-temp').textContent = `${Math.round(weather.main.temp)}°C`;
    document.getElementById('weather-description').textContent = weather.weather[0].description;
    document.getElementById('weather-icon-main').innerHTML = weatherIconMap[weather.weather[0].icon] || weatherIconMap['01d'];
    
    document.getElementById('feels-like').textContent = `${Math.round(weather.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${weather.main.humidity}%`;
    document.getElementById('wind-speed').textContent = `${(weather.wind.speed * 3.6).toFixed(1)} km/h`;
    document.getElementById('pressure').textContent = `${weather.main.pressure} hPa`;
    
    const forecastContainer = document.getElementById('forecast-container');
    forecastContainer.innerHTML = '';

    const dailyForecasts = {};
    forecast.list.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!dailyForecasts[date]) {
            dailyForecasts[date] = { temps: [], icon: item.weather[0].icon };
        }
        dailyForecasts[date].temps.push(item.main.temp);
    });

    Object.entries(dailyForecasts).slice(0, 5).forEach(([dateStr, data]) => {
        const day = new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });
        const minTemp = Math.round(Math.min(...data.temps));
        const maxTemp = Math.round(Math.max(...data.temps));

        const forecastCard = `
            <div class="bg-slate-800/50 p-4 rounded-lg flex flex-col items-center justify-center text-center">
                <p class="font-medium text-white">${day}</p>
                <div class="w-12 h-12 my-2 text-slate-300">${weatherIconMap[data.icon] || weatherIconMap['01d']}</div>
                <p class="text-sm text-slate-400">
                    <span class="font-semibold text-white">${maxTemp}°</span> / ${minTemp}°
                </p>
            </div>
        `;
        forecastContainer.innerHTML += forecastCard;
    });
};

searchButton.addEventListener('click', () => {
    const city = citySearchInput.value.trim();
    if (city) {
        fetchWeather(city);
        citySearchInput.value = '';
    }
});

citySearchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        searchButton.click();
    }
});

window.addEventListener('load', () => {
    fetchWeather('Guntur');
});
