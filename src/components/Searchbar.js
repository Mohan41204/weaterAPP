import { useEffect, useState } from "react";
import ShowWeather from "./ShowWeater";
import image from "./image.jpeg"
const Searchbar = () => {
    let val = ''
    const [city, setCity] = useState("chennai");
    const [data, setData] = useState({
        "coord": { "lon": 80.2785, "lat": 13.0878 },
        "weather": [{ "id": 701, "main": "Mist", "description": "mist", "icon": "50n" }],
        "base": "stations",
        "main": { "temp": 297.57, "feels_like": 298.42, "temp_min": 297.04, "temp_max": 298.14, "pressure": 1013, "humidity": 90, "sea_level": 1013, "grnd_level": 1012 },
        "visibility": 4000, "wind": { "speed": 5.81, "deg": 59, "gust": 5.81 },
        "clouds": { "all": 75 }, "dt": 1737209132,
        "sys": { "type": 2, "id": 2093220, "country": "IN", "sunrise": 1737162324, "sunset": 1737203562 },
        "timezone": 19800,
        "id": 1264527,
        "name": "Chennai",
        "cod": 200
    })
    const [forecast, setForecast] = useState({ "cod": "200", "message": 0, "cnt": 40, "list": [{ "dt": 1737266400, "main": { "temp": 300.63, "feels_like": 304.49, "temp_min": 299.39, "temp_max": 300.63, "pressure": 1014, "sea_level": 1014, "grnd_level": 1013, "humidity": 84, "temp_kf": 1.24 }, "weather": [{ "id": 501, "main": "Rain", "description": "moderate rain", "icon": "10d" }], "clouds": { "all": 75 }, "wind": { "speed": 7.45, "deg": 35, "gust": 8.53 }, "visibility": 9368, "pop": 1, "rain": { "3h": 3.96 }, "sys": { "pod": "d" }, "dt_txt": "2025-01-19 06:00:00" }, { "dt": 1737277200, "main": { "temp": 300.36, "feels_like": 303.47, "temp_min": 299.81, "temp_max": 300.36, "pressure": 1013, "sea_level": 1013, "grnd_level": 1010, "humidity": 81, "temp_kf": 0.55 }, "weather": [{ "id": 500, "main": "Rain", "description": "light rain", "icon": "10d" }], "clouds": { "all": 67 }, "wind": { "speed": 8.11, "deg": 33, "gust": 8.82 }, "visibility": 10000, "pop": 1, "rain": { "3h": 1.46 }, "sys": { "pod": "d" }, "dt_txt": "2025-01-19 09:00:00" }, { "dt": 1737288000, "main": { "temp": 299.34, "feels_like": 299.34, "temp_min": 298.7, "temp_max": 299.34, "pressure": 1012, "sea_level": 1012, "grnd_level": 1010, "humidity": 78, "temp_kf": 0.64 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04d" }], "clouds": { "all": 66 }, "wind": { "speed": 7.12, "deg": 26, "gust": 8.23 }, "visibility": 10000, "pop": 0.8, "sys": { "pod": "d" }, "dt_txt": "2025-01-19 12:00:00" }, { "dt": 1737298800, "main": { "temp": 298.16, "feels_like": 298.62, "temp_min": 298.16, "temp_max": 298.16, "pressure": 1013, "sea_level": 1013, "grnd_level": 1012, "humidity": 73, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 95 }, "wind": { "speed": 5.15, "deg": 29, "gust": 7.16 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-19 15:00:00" }, { "dt": 1737309600, "main": { "temp": 297.78, "feels_like": 298.2, "temp_min": 297.78, "temp_max": 297.78, "pressure": 1013, "sea_level": 1013, "grnd_level": 1012, "humidity": 73, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 98 }, "wind": { "speed": 4.36, "deg": 41, "gust": 5.78 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-19 18:00:00" }, { "dt": 1737320400, "main": { "temp": 297.13, "feels_like": 297.57, "temp_min": 297.13, "temp_max": 297.13, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 76, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 83 }, "wind": { "speed": 3.5, "deg": 22, "gust": 4.7 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-19 21:00:00" }, { "dt": 1737331200, "main": { "temp": 296.56, "feels_like": 297.02, "temp_min": 296.56, "temp_max": 296.56, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 79, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 91 }, "wind": { "speed": 3.66, "deg": 3, "gust": 4.98 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-20 00:00:00" }, { "dt": 1737342000, "main": { "temp": 297.53, "feels_like": 298.01, "temp_min": 297.53, "temp_max": 297.53, "pressure": 1014, "sea_level": 1014, "grnd_level": 1013, "humidity": 76, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 99 }, "wind": { "speed": 4.19, "deg": 2, "gust": 5.49 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-20 03:00:00" }, { "dt": 1737352800, "main": { "temp": 299.61, "feels_like": 299.61, "temp_min": 299.61, "temp_max": 299.61, "pressure": 1013, "sea_level": 1013, "grnd_level": 1012, "humidity": 64, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 96 }, "wind": { "speed": 5.81, "deg": 26, "gust": 6.34 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-20 06:00:00" }, { "dt": 1737363600, "main": { "temp": 299.89, "feels_like": 301.04, "temp_min": 299.89, "temp_max": 299.89, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 62, "temp_kf": 0 }, "weather": [{ "id": 800, "main": "Clear", "description": "clear sky", "icon": "01d" }], "clouds": { "all": 10 }, "wind": { "speed": 5.75, "deg": 39, "gust": 6.32 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-20 09:00:00" }, { "dt": 1737374400, "main": { "temp": 298.51, "feels_like": 298.93, "temp_min": 298.51, "temp_max": 298.51, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 70, "temp_kf": 0 }, "weather": [{ "id": 800, "main": "Clear", "description": "clear sky", "icon": "01d" }], "clouds": { "all": 7 }, "wind": { "speed": 5.33, "deg": 44, "gust": 6.23 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-20 12:00:00" }, { "dt": 1737385200, "main": { "temp": 297.75, "feels_like": 298.2, "temp_min": 297.75, "temp_max": 297.75, "pressure": 1013, "sea_level": 1013, "grnd_level": 1012, "humidity": 74, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 79 }, "wind": { "speed": 4.56, "deg": 47, "gust": 5.73 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-20 15:00:00" }, { "dt": 1737396000, "main": { "temp": 297.35, "feels_like": 297.78, "temp_min": 297.35, "temp_max": 297.35, "pressure": 1012, "sea_level": 1012, "grnd_level": 1011, "humidity": 75, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 89 }, "wind": { "speed": 3.84, "deg": 41, "gust": 4.95 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-20 18:00:00" }, { "dt": 1737406800, "main": { "temp": 296.68, "feels_like": 297.1, "temp_min": 296.68, "temp_max": 296.68, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 77, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 91 }, "wind": { "speed": 3.2, "deg": 29, "gust": 4.16 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-20 21:00:00" }, { "dt": 1737417600, "main": { "temp": 296.17, "feels_like": 296.54, "temp_min": 296.17, "temp_max": 296.17, "pressure": 1010, "sea_level": 1010, "grnd_level": 1010, "humidity": 77, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 51 }, "wind": { "speed": 3.09, "deg": 18, "gust": 4.21 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-21 00:00:00" }, { "dt": 1737428400, "main": { "temp": 297.83, "feels_like": 298.18, "temp_min": 297.83, "temp_max": 297.83, "pressure": 1012, "sea_level": 1012, "grnd_level": 1012, "humidity": 70, "temp_kf": 0 }, "weather": [{ "id": 801, "main": "Clouds", "description": "few clouds", "icon": "02d" }], "clouds": { "all": 19 }, "wind": { "speed": 4.12, "deg": 18, "gust": 5.61 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-21 03:00:00" }, { "dt": 1737439200, "main": { "temp": 299.91, "feels_like": 300.87, "temp_min": 299.91, "temp_max": 299.91, "pressure": 1012, "sea_level": 1012, "grnd_level": 1011, "humidity": 59, "temp_kf": 0 }, "weather": [{ "id": 801, "main": "Clouds", "description": "few clouds", "icon": "02d" }], "clouds": { "all": 13 }, "wind": { "speed": 5.8, "deg": 41, "gust": 6.46 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-21 06:00:00" }, { "dt": 1737450000, "main": { "temp": 300.01, "feels_like": 300.86, "temp_min": 300.01, "temp_max": 300.01, "pressure": 1009, "sea_level": 1009, "grnd_level": 1008, "humidity": 57, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03d" }], "clouds": { "all": 43 }, "wind": { "speed": 5.58, "deg": 44, "gust": 6.07 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-21 09:00:00" }, { "dt": 1737460800, "main": { "temp": 298.69, "feels_like": 298.97, "temp_min": 298.69, "temp_max": 298.69, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 64, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03d" }], "clouds": { "all": 44 }, "wind": { "speed": 4.95, "deg": 42, "gust": 5.79 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-21 12:00:00" }, { "dt": 1737471600, "main": { "temp": 297.71, "feels_like": 297.97, "temp_min": 297.71, "temp_max": 297.71, "pressure": 1012, "sea_level": 1012, "grnd_level": 1011, "humidity": 67, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03n" }], "clouds": { "all": 30 }, "wind": { "speed": 4.23, "deg": 46, "gust": 5.24 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-21 15:00:00" }, { "dt": 1737482400, "main": { "temp": 297.25, "feels_like": 297.52, "temp_min": 297.25, "temp_max": 297.25, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 69, "temp_kf": 0 }, "weather": [{ "id": 801, "main": "Clouds", "description": "few clouds", "icon": "02n" }], "clouds": { "all": 16 }, "wind": { "speed": 3.74, "deg": 47, "gust": 4.78 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-21 18:00:00" }, { "dt": 1737493200, "main": { "temp": 296.7, "feels_like": 296.99, "temp_min": 296.7, "temp_max": 296.7, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 72, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 66 }, "wind": { "speed": 2.48, "deg": 38, "gust": 3.5 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-21 21:00:00" }, { "dt": 1737504000, "main": { "temp": 296.24, "feels_like": 296.56, "temp_min": 296.24, "temp_max": 296.24, "pressure": 1010, "sea_level": 1010, "grnd_level": 1010, "humidity": 75, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 84 }, "wind": { "speed": 2.5, "deg": 19, "gust": 3.68 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-22 00:00:00" }, { "dt": 1737514800, "main": { "temp": 297.91, "feels_like": 298.27, "temp_min": 297.91, "temp_max": 297.91, "pressure": 1013, "sea_level": 1013, "grnd_level": 1012, "humidity": 70, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 89 }, "wind": { "speed": 2.96, "deg": 25, "gust": 4.09 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-22 03:00:00" }, { "dt": 1737525600, "main": { "temp": 299.96, "feels_like": 301.19, "temp_min": 299.96, "temp_max": 299.96, "pressure": 1012, "sea_level": 1012, "grnd_level": 1012, "humidity": 63, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04d" }], "clouds": { "all": 82 }, "wind": { "speed": 4.28, "deg": 55, "gust": 4.3 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-22 06:00:00" }, { "dt": 1737536400, "main": { "temp": 299.64, "feels_like": 299.64, "temp_min": 299.64, "temp_max": 299.64, "pressure": 1009, "sea_level": 1009, "grnd_level": 1009, "humidity": 65, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 98 }, "wind": { "speed": 4.95, "deg": 52, "gust": 4.97 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-22 09:00:00" }, { "dt": 1737547200, "main": { "temp": 298.7, "feels_like": 299.16, "temp_min": 298.7, "temp_max": 298.7, "pressure": 1009, "sea_level": 1009, "grnd_level": 1009, "humidity": 71, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 94 }, "wind": { "speed": 4.36, "deg": 55, "gust": 4.96 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-22 12:00:00" }, { "dt": 1737558000, "main": { "temp": 297.97, "feels_like": 298.44, "temp_min": 297.97, "temp_max": 297.97, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 74, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03n" }], "clouds": { "all": 27 }, "wind": { "speed": 3.65, "deg": 57, "gust": 4.43 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-22 15:00:00" }, { "dt": 1737568800, "main": { "temp": 297.62, "feels_like": 298.08, "temp_min": 297.62, "temp_max": 297.62, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 75, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03n" }], "clouds": { "all": 36 }, "wind": { "speed": 2.98, "deg": 61, "gust": 3.65 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-22 18:00:00" }, { "dt": 1737579600, "main": { "temp": 297.11, "feels_like": 297.6, "temp_min": 297.11, "temp_max": 297.11, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 78, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 65 }, "wind": { "speed": 2.4, "deg": 64, "gust": 3.22 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-22 21:00:00" }, { "dt": 1737590400, "main": { "temp": 296.71, "feels_like": 297.18, "temp_min": 296.71, "temp_max": 296.71, "pressure": 1010, "sea_level": 1010, "grnd_level": 1009, "humidity": 79, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 52 }, "wind": { "speed": 1.62, "deg": 40, "gust": 2.63 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-23 00:00:00" }, { "dt": 1737601200, "main": { "temp": 297.84, "feels_like": 298.3, "temp_min": 297.84, "temp_max": 297.84, "pressure": 1012, "sea_level": 1012, "grnd_level": 1011, "humidity": 74, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 88 }, "wind": { "speed": 1.69, "deg": 25, "gust": 2.58 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-23 03:00:00" }, { "dt": 1737612000, "main": { "temp": 299.15, "feels_like": 299.15, "temp_min": 299.15, "temp_max": 299.15, "pressure": 1012, "sea_level": 1012, "grnd_level": 1011, "humidity": 67, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 95 }, "wind": { "speed": 3.3, "deg": 45, "gust": 3.69 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-23 06:00:00" }, { "dt": 1737622800, "main": { "temp": 300.49, "feels_like": 301.67, "temp_min": 300.49, "temp_max": 300.49, "pressure": 1009, "sea_level": 1009, "grnd_level": 1008, "humidity": 60, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 89 }, "wind": { "speed": 4.56, "deg": 63, "gust": 4.25 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-23 09:00:00" }, { "dt": 1737633600, "main": { "temp": 298.93, "feels_like": 299.34, "temp_min": 298.93, "temp_max": 298.93, "pressure": 1009, "sea_level": 1009, "grnd_level": 1008, "humidity": 68, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04d" }], "clouds": { "all": 95 }, "wind": { "speed": 4.51, "deg": 58, "gust": 5.06 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-23 12:00:00" }, { "dt": 1737644400, "main": { "temp": 298.08, "feels_like": 298.51, "temp_min": 298.08, "temp_max": 298.08, "pressure": 1011, "sea_level": 1011, "grnd_level": 1011, "humidity": 72, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 100 }, "wind": { "speed": 4.01, "deg": 65, "gust": 4.89 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-23 15:00:00" }, { "dt": 1737655200, "main": { "temp": 297.75, "feels_like": 298.17, "temp_min": 297.75, "temp_max": 297.75, "pressure": 1011, "sea_level": 1011, "grnd_level": 1010, "humidity": 73, "temp_kf": 0 }, "weather": [{ "id": 804, "main": "Clouds", "description": "overcast clouds", "icon": "04n" }], "clouds": { "all": 100 }, "wind": { "speed": 2.92, "deg": 80, "gust": 3.56 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-23 18:00:00" }, { "dt": 1737666000, "main": { "temp": 297.01, "feels_like": 297.38, "temp_min": 297.01, "temp_max": 297.01, "pressure": 1009, "sea_level": 1009, "grnd_level": 1008, "humidity": 74, "temp_kf": 0 }, "weather": [{ "id": 803, "main": "Clouds", "description": "broken clouds", "icon": "04n" }], "clouds": { "all": 69 }, "wind": { "speed": 2.28, "deg": 73, "gust": 2.93 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-23 21:00:00" }, { "dt": 1737676800, "main": { "temp": 296.55, "feels_like": 296.9, "temp_min": 296.55, "temp_max": 296.55, "pressure": 1009, "sea_level": 1009, "grnd_level": 1008, "humidity": 75, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03n" }], "clouds": { "all": 39 }, "wind": { "speed": 1.49, "deg": 69, "gust": 2.5 }, "visibility": 10000, "pop": 0, "sys": { "pod": "n" }, "dt_txt": "2025-01-24 00:00:00" }, { "dt": 1737687600, "main": { "temp": 298.15, "feels_like": 298.48, "temp_min": 298.15, "temp_max": 298.15, "pressure": 1011, "sea_level": 1011, "grnd_level": 1011, "humidity": 68, "temp_kf": 0 }, "weather": [{ "id": 802, "main": "Clouds", "description": "scattered clouds", "icon": "03d" }], "clouds": { "all": 48 }, "wind": { "speed": 2.12, "deg": 43, "gust": 2.91 }, "visibility": 10000, "pop": 0, "sys": { "pod": "d" }, "dt_txt": "2025-01-24 03:00:00" }], "city": { "id": 1264527, "name": "Chennai", "coord": { "lat": 13.0878, "lon": 80.2785 }, "country": "IN", "population": 4328063, "timezone": 19800, "sunrise": 1737248730, "sunset": 1737289994 } })
    const API_KEY = 'df549e76a6a8e34563b289dd798c8b59';
    const API_KEYS = "a236c12708e63d23fb4ded755bbfbe05";


    useEffect(() => {

        if (!city) return;

        const fetchWeatherData = async () => {
            try {
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
                );

                if (!response.ok) {
                    throw new Error(`Error: ${response.statusText}`);
                }

                const data = await response.json();
                setData(data);
                // console.log("weathe datas",data);
            } catch (error) {
                console.error("Error fetching weather data:", error);
            }
        };

        const fetchForecast = async () => {
            try {
                const response = await fetch(
                    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEYS}`
                );

                if (!response.ok) {
                    throw new Error(`Error: ${response.statusText}`);
                }

                const data = await response.json();
                setForecast(data)
                // console.log(data.list)

                // console.log(data.list[0].main.feels_like)
            } catch (err) {
                console.log(err)
            }
        };


        fetchWeatherData();
        fetchForecast();

    }, [city]);


    const getData = () => {
        const city_data = document.getElementById("inputFeeld").value
        setCity(city_data)
    }

    return (
        <>
            <div className=" bg-gray-300 flex items-center justify-center">
                <div className="h-[100vh] w-[40vw] bg-cover bg-center bg-no-repeat " style={{backgroundImage: `url(${image})`}}>
                    <div className="text-white text-xl font-bold h-[60px] flex justify-between items-center">
                        {/* <span className="ml-[30px] text-4xl bg-clip-text bg-gradient-to-r from-purlpe-400 to-pink-600 text-transparent">SkyScanner</span> */}
                        <span className="ml-[30px] text-4xl bg-clip-text bg-gradient-to-r from-purple-600 
                         via-pink-500 via-red-500 to-red-600 text-transparent">SkyScanner</span>
                        <span className="mr-[30px]">{data.name}</span>
                    </div>
                    <div className="text-lg text-white flex justify-between ">
                        <div className=" pl-[30px] pr-[20px] flex flex-col">
                            <span>Lat :{data.coord.lat}</span>
                            <span>Lon  :{data.coord.lon}</span>
                        </div>
                        <div className="flex flex-col pr-[10px] pl-[20px]">
                            <span>Sun Rise:{data.sys.sunrise}&deg;</span>
                            <span>Sun Set:{data.sys.sunset}&deg;</span>

                        </div>


                    </div>
                    <div className=" h-[89vh]  text-white flex flex-col justify-center items-center">
                        <h2 className="text-3xl font-bold mb-[25px] text-gray-300">The only weather Forcast You Need</h2>
                        {/* <h2 className="text-3xl font-bold mb-[25px] bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-green-400 to-purple-500 animate-gradient">
  The only weather Forecast You Need
</h2> */}

                        <div className="w-[60%] h-[40px] bg-white pr-[10px] pl-[10px] rounded-xl flex items-center justify-center">
                            <input type="text" placeholder="Search city..." className=" h-[100%] w-[80%] text-lg font-medium text-black outline-none" id="inputFeeld" />
                            <button className=" h-[100%] w-[20%] m-[0px] p-[0px] font-bold text-s text-gray-900" onClick={getData}>search</button>
                        </div>
                    </div>
                </div>

                <ShowWeather data={data} forecast={forecast} />


                {/* <p>{JSON.stringify(forecast, null, 2)}</p> */}

            </div>
        </>





    )
}

export default Searchbar

{/* <i className="fa-solid fa-magnifying-glass"> */ }


