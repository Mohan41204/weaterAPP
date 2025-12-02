import React, { useState } from "react";

const WeatherForecast = (props) => {
    const {forecast , number} = props;

    const timestamp = forecast.dt;
const date = new Date(timestamp * 1000); 

const day = date.toLocaleDateString("en-US", { weekday: "long" });


    const Celsius = (kelvin) => {
        return Math.round(kelvin - 273.15);
    };

    return (
            <div className="w-[49%] pt-[10px] pb-[10px] shadow-lg bg-gray-300 flex flex-col justify-center items-center rounded-lg">
                <div>
                    <h2 className="text-xl font-bold">{Celsius(forecast.main.temp)}&deg;C</h2>
                </div>
                <div className="mt-[10px] flex items-center justify-center">
                    <h2 className="text-xl mr-[5px]">{forecast.weather[0].main}</h2>
                    <img className="w-[40px]" src={`http://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`}></img>
                </div>
                <div className="mt-[10px] flex flex-col justify-center items-center">
                    <h4 className="text-xs ">{forecast.weather[0].description}</h4>
                    <h4 className="font-medium">{day} {number}</h4>
                </div>
            </div>
    );

};


export default WeatherForecast;

