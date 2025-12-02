import WeatherForecast from "./Forecast";

const ShowWeather = (props) => {
    const { data, forecast } = props;

    const today = new Date();
    const day = today.toLocaleDateString('en-US', { weekday: 'long' });
    const month = today.toLocaleDateString('en-US', { month: 'short' });
    const year = today.getFullYear();
    const formattedDate = `${day} ${month} ${year}`;

    const Celsius = (kelvin) => {
        return Math.round(kelvin - 273.15);
    };

    const pressure = (pre) => {
        const pressureHpa = pre;
        return (pressureHpa * 0.02953).toFixed(2); // Directly return the value
    };

    return (
        <>
            <div className="h-[100vh] w-[40vw] bg-gray-100">
                <div className="h-[60px] pt-[20px]">
                    <span className="w-[90%] font-bold text-3xl mt-[0px] ml-[5%]">
                        Today
                    </span>
                </div>
                <div className="w-[90%] ml-[5%] mr-[5%] shadow-xl bg-white flex items-center">
                    <div className="w-[60%] flex flex-col items-center justify-center">
                        <h3 className="text-3xl font-bold text-red-600">
                            {Celsius(data.main.temp)}&deg;C
                        </h3>
                        <div className="flex items-center justify-center">
                            <h3 className="text-2xl font-bold">
                                {data.weather[0].main}
                            </h3>
                            <img
                                className="w-[60px]"
                                src={`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                                alt={data.weather[0].description}
                            />
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm font-medium text-gray-600">
                                {data.weather[0].description}
                            </span>
                            <span className="text-lg font-medium">{formattedDate}</span>
                        </div>
                    </div>
                    <div className="pl-[25px] h-fit text-gray-600 text-base font-medium border-l-2 border-gray-400 flex flex-col justify-center">
                        <span>RealFeel: {Celsius(data.main.feels_like)}&deg;C</span>
                        <span>Humidity: {data.main.humidity}%</span>
                        <span>Pressure: {pressure(data.main.pressure)} inHg</span>
                        <span>Cloud Cover: {data.clouds.all}%</span>
                        <span>Min Temp: {Celsius(data.main.temp_min)}&deg;C</span>
                        <span>Max Temp: {Celsius(data.main.temp_max)}&deg;C</span>
                        <span>Sea Level:{pressure(data.main.sea_level)}</span>

                    </div>
                </div>
                <div className="w-[100%] mt-[3%]">
                    <h2 className="w-[90%] ml-[5%] mb-[2%] text-2xl font-bold">More Details</h2>
                    {forecast.list ? (
                        <>
                            <div className="w-[90%] ml-[5%] mb-[2%] flex items-center justify-between">
                                <WeatherForecast forecast={forecast.list[1]} number={'06:00 AM'} />
                                <WeatherForecast forecast={forecast.list[2]} number={'12:00 PM'} />
                            </div>
                            <div className="w-[90%] ml-[5%] flex items-center justify-between">
                                <WeatherForecast forecast={forecast.list[4]} number={'04:00 PM'} />
                                <WeatherForecast forecast={forecast.list[5]} number={'06:00 PM'} />
                            </div>
                        </>
                    ) : (
                        <p className="text-center text-gray-500">Loading forecast data...</p>
                    )}
                </div>
            </div>
        </>
    );
};

export default ShowWeather;






