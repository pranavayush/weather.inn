// Mock weather data for demonstration
export const mockWeatherData = {
  coord: { lon: 77.2167, lat: 28.6667 },
  weather: [
    {
      id: 801,
      main: 'Clouds',
      description: 'few clouds',
      icon: '02d'
    }
  ],
  base: 'stations',
  main: {
    temp: 28.5,
    feels_like: 29.2,
    temp_min: 26.8,
    temp_max: 30.1,
    pressure: 1013,
    humidity: 65
  },
  visibility: 10000,
  wind: {
    speed: 3.5,
    deg: 270
  },
  clouds: {
    all: 20
  },
  dt: 1713600000,
  sys: {
    type: 1,
    id: 9165,
    country: 'IN',
    sunrise: 1713574800,
    sunset: 1713620400
  },
  timezone: 19800,
  id: 1273294,
  name: 'Delhi',
  cod: 200
};

export const mockForecastData = {
  cod: '200',
  message: 0,
  cnt: 40,
  list: [
    {
      dt: 1713610800,
      main: { temp: 28.5, feels_like: 29.2, temp_min: 26.8, temp_max: 30.1, pressure: 1013, humidity: 65 },
      weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }],
      clouds: { all: 20 },
      wind: { speed: 3.5, deg: 270 },
      visibility: 10000,
      pop: 0.1,
      dt_txt: '2026-04-20 09:00:00'
    },
    {
      dt: 1713621600,
      main: { temp: 30.2, feels_like: 31.0, temp_min: 28.5, temp_max: 31.8, pressure: 1012, humidity: 58 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      clouds: { all: 5 },
      wind: { speed: 4.0, deg: 280 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-20 12:00:00'
    },
    {
      dt: 1713632400,
      main: { temp: 32.1, feels_like: 33.5, temp_min: 30.2, temp_max: 33.5, pressure: 1011, humidity: 52 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      clouds: { all: 0 },
      wind: { speed: 4.5, deg: 285 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-20 15:00:00'
    },
    {
      dt: 1713643200,
      main: { temp: 29.8, feels_like: 30.5, temp_min: 28.0, temp_max: 30.5, pressure: 1012, humidity: 60 },
      weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02n' }],
      clouds: { all: 15 },
      wind: { speed: 3.8, deg: 275 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-20 18:00:00'
    },
    {
      dt: 1713654000,
      main: { temp: 26.5, feels_like: 27.0, temp_min: 25.2, temp_max: 27.5, pressure: 1013, humidity: 68 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03n' }],
      clouds: { all: 35 },
      wind: { speed: 3.2, deg: 265 },
      visibility: 9000,
      pop: 0.1,
      dt_txt: '2026-04-20 21:00:00'
    },
    {
      dt: 1713664800,
      main: { temp: 24.2, feels_like: 24.8, temp_min: 23.0, temp_max: 25.0, pressure: 1014, humidity: 72 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03n' }],
      clouds: { all: 40 },
      wind: { speed: 2.8, deg: 260 },
      visibility: 8000,
      pop: 0.2,
      dt_txt: '2026-04-21 00:00:00'
    },
    {
      dt: 1713675600,
      main: { temp: 22.8, feels_like: 23.2, temp_min: 21.5, temp_max: 23.5, pressure: 1014, humidity: 75 },
      weather: [{ id: 803, main: 'Clouds', description: 'broken clouds', icon: '04n' }],
      clouds: { all: 55 },
      wind: { speed: 2.5, deg: 255 },
      visibility: 7000,
      pop: 0.3,
      dt_txt: '2026-04-21 03:00:00'
    },
    {
      dt: 1713686400,
      main: { temp: 21.5, feels_like: 22.0, temp_min: 20.2, temp_max: 22.2, pressure: 1015, humidity: 78 },
      weather: [{ id: 803, main: 'Clouds', description: 'broken clouds', icon: '04d' }],
      clouds: { all: 60 },
      wind: { speed: 2.2, deg: 250 },
      visibility: 6000,
      pop: 0.4,
      dt_txt: '2026-04-21 06:00:00'
    },
    {
      dt: 1713697200,
      main: { temp: 27.5, feels_like: 28.2, temp_min: 26.0, temp_max: 28.8, pressure: 1013, humidity: 62 },
      weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }],
      clouds: { all: 70 },
      wind: { speed: 3.5, deg: 260 },
      visibility: 8000,
      pop: 0.6,
      dt_txt: '2026-04-21 09:00:00'
    },
    {
      dt: 1713708000,
      main: { temp: 29.2, feels_like: 30.0, temp_min: 27.8, temp_max: 30.5, pressure: 1012, humidity: 58 },
      weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }],
      clouds: { all: 75 },
      wind: { speed: 4.0, deg: 265 },
      visibility: 7000,
      pop: 0.7,
      dt_txt: '2026-04-21 12:00:00'
    },
    {
      dt: 1713718800,
      main: { temp: 30.8, feels_like: 32.0, temp_min: 29.5, temp_max: 32.0, pressure: 1011, humidity: 55 },
      weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }],
      clouds: { all: 25 },
      wind: { speed: 4.2, deg: 270 },
      visibility: 9000,
      pop: 0.3,
      dt_txt: '2026-04-21 15:00:00'
    },
    {
      dt: 1713729600,
      main: { temp: 28.5, feels_like: 29.5, temp_min: 27.0, temp_max: 29.5, pressure: 1012, humidity: 60 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03n' }],
      clouds: { all: 35 },
      wind: { speed: 3.8, deg: 275 },
      visibility: 8500,
      pop: 0.2,
      dt_txt: '2026-04-21 18:00:00'
    },
    {
      dt: 1713740400,
      main: { temp: 31.2, feels_like: 32.8, temp_min: 30.0, temp_max: 32.5, pressure: 1011, humidity: 50 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      clouds: { all: 0 },
      wind: { speed: 4.5, deg: 280 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-22 09:00:00'
    },
    {
      dt: 1713751200,
      main: { temp: 33.5, feels_like: 35.2, temp_min: 32.0, temp_max: 34.8, pressure: 1010, humidity: 45 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      clouds: { all: 0 },
      wind: { speed: 5.0, deg: 285 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-22 12:00:00'
    },
    {
      dt: 1713762000,
      main: { temp: 35.2, feels_like: 37.0, temp_min: 33.8, temp_max: 36.5, pressure: 1009, humidity: 40 },
      weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
      clouds: { all: 0 },
      wind: { speed: 5.2, deg: 290 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-22 15:00:00'
    },
    {
      dt: 1713772800,
      main: { temp: 32.0, feels_like: 33.5, temp_min: 30.5, temp_max: 33.2, pressure: 1010, humidity: 48 },
      weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02n' }],
      clouds: { all: 10 },
      wind: { speed: 4.5, deg: 285 },
      visibility: 10000,
      pop: 0.0,
      dt_txt: '2026-04-22 18:00:00'
    },
    {
      dt: 1713783600,
      main: { temp: 26.8, feels_like: 28.0, temp_min: 25.5, temp_max: 28.0, pressure: 1012, humidity: 62 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }],
      clouds: { all: 30 },
      wind: { speed: 3.5, deg: 270 },
      visibility: 9000,
      pop: 0.1,
      dt_txt: '2026-04-23 09:00:00'
    },
    {
      dt: 1713794400,
      main: { temp: 29.5, feels_like: 30.8, temp_min: 28.0, temp_max: 31.0, pressure: 1011, humidity: 55 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }],
      clouds: { all: 35 },
      wind: { speed: 4.0, deg: 275 },
      visibility: 9500,
      pop: 0.1,
      dt_txt: '2026-04-23 12:00:00'
    },
    {
      dt: 1713805200,
      main: { temp: 31.8, feels_like: 33.5, temp_min: 30.2, temp_max: 33.2, pressure: 1010, humidity: 50 },
      weather: [{ id: 803, main: 'Clouds', description: 'broken clouds', icon: '04d' }],
      clouds: { all: 55 },
      wind: { speed: 4.2, deg: 280 },
      visibility: 9000,
      pop: 0.2,
      dt_txt: '2026-04-23 15:00:00'
    },
    {
      dt: 1713816000,
      main: { temp: 29.2, feels_like: 30.5, temp_min: 27.8, temp_max: 30.5, pressure: 1011, humidity: 58 },
      weather: [{ id: 803, main: 'Clouds', description: 'broken clouds', icon: '04n' }],
      clouds: { all: 60 },
      wind: { speed: 3.8, deg: 275 },
      visibility: 8500,
      pop: 0.3,
      dt_txt: '2026-04-23 18:00:00'
    },
    {
      dt: 1713826800,
      main: { temp: 25.5, feels_like: 26.5, temp_min: 24.2, temp_max: 26.8, pressure: 1013, humidity: 68 },
      weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }],
      clouds: { all: 80 },
      wind: { speed: 3.2, deg: 265 },
      visibility: 7000,
      pop: 0.6,
      dt_txt: '2026-04-24 09:00:00'
    },
    {
      dt: 1713837600,
      main: { temp: 27.8, feels_like: 29.0, temp_min: 26.5, temp_max: 29.2, pressure: 1012, humidity: 62 },
      weather: [{ id: 501, main: 'Rain', description: 'moderate rain', icon: '10d' }],
      clouds: { all: 85 },
      wind: { speed: 3.8, deg: 270 },
      visibility: 6000,
      pop: 0.8,
      dt_txt: '2026-04-24 12:00:00'
    },
    {
      dt: 1713848400,
      main: { temp: 28.5, feels_like: 29.8, temp_min: 27.2, temp_max: 30.0, pressure: 1011, humidity: 60 },
      weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }],
      clouds: { all: 75 },
      wind: { speed: 4.0, deg: 275 },
      visibility: 7000,
      pop: 0.7,
      dt_txt: '2026-04-24 15:00:00'
    },
    {
      dt: 1713859200,
      main: { temp: 26.2, feels_like: 27.2, temp_min: 25.0, temp_max: 27.5, pressure: 1012, humidity: 65 },
      weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03n' }],
      clouds: { all: 40 },
      wind: { speed: 3.5, deg: 270 },
      visibility: 8000,
      pop: 0.4,
      dt_txt: '2026-04-24 18:00:00'
    }
  ],
  city: {
    id: 1273294,
    name: 'Delhi',
    coord: { lat: 28.6667, lon: 77.2167 },
    country: 'IN',
    population: 10927986,
    timezone: 19800,
    sunrise: 1713574800,
    sunset: 1713620400
  }
};

export const mockAQIData = {
  coord: { lon: 77.2167, lat: 28.6667 },
  list: [
    {
      main: {
        aqi: 3
      },
      components: {
        co: 247.5,
        no: 0.5,
        no2: 18.2,
        o3: 68.5,
        so2: 5.8,
        pm2_5: 35.8,
        pm10: 52.3,
        nh3: 8.2
      },
      dt: 1713600000
    }
  ]
};

// Mock data for different cities
export const cityMockData: { [key: string]: any } = {
  mumbai: {
    ...mockWeatherData,
    name: 'Mumbai',
    sys: { ...mockWeatherData.sys, country: 'IN' },
    main: { ...mockWeatherData.main, temp: 32.5, humidity: 78 },
    weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }]
  },
  bangalore: {
    ...mockWeatherData,
    name: 'Bangalore',
    sys: { ...mockWeatherData.sys, country: 'IN' },
    main: { ...mockWeatherData.main, temp: 25.8, humidity: 55 },
    weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }]
  },
  london: {
    ...mockWeatherData,
    name: 'London',
    sys: { ...mockWeatherData.sys, country: 'GB' },
    main: { ...mockWeatherData.main, temp: 12.5, humidity: 72 },
    weather: [{ id: 500, main: 'Rain', description: 'light rain', icon: '10d' }]
  },
  newyork: {
    ...mockWeatherData,
    name: 'New York',
    sys: { ...mockWeatherData.sys, country: 'US' },
    main: { ...mockWeatherData.main, temp: 18.2, humidity: 60 },
    weather: [{ id: 801, main: 'Clouds', description: 'few clouds', icon: '02d' }]
  },
  tokyo: {
    ...mockWeatherData,
    name: 'Tokyo',
    sys: { ...mockWeatherData.sys, country: 'JP' },
    main: { ...mockWeatherData.main, temp: 22.0, humidity: 65 },
    weather: [{ id: 802, main: 'Clouds', description: 'scattered clouds', icon: '03d' }]
  }
};
