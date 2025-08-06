import React, { useEffect, useState } from "react";
import {
  FaSun,
  FaCloudSun,
  FaCloudRain,
  FaCloud,
  FaCloudShowersHeavy,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import api from "../utils/api";
import dayjs from "dayjs";

interface ForecastData {
  dt: number;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
  dt_txt: string;
}

const Weather: React.FC = () => {
  const [forecastData, setForecastData] = useState<ForecastData[]>([]);
  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>({});

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      getWeatherForecast(latitude, longitude);
    });
  }, []);

  const getWeatherForecast = async (lat: number, lon: number) => {
    try {
      const response = await api.get(`/utils/weather?lat=${lat}&lon=${lon}`);
      setForecastData(response.data.list);
    } catch (error) {
      console.error("Error fetching forecast data", error);
    }
  };

  const getWeatherIcon = (iconCode: string) => {
    const iconClasses = "w-8 h-8 md:w-10 md:h-10 mx-auto mb-1";
    switch (iconCode) {
      case "01d":
      case "01n":
        return <FaSun className={`text-yellow-400 ${iconClasses}`} />;
      case "02d":
      case "02n":
        return <FaCloudSun className={`text-yellow-300 ${iconClasses}`} />;
      case "03d":
      case "03n":
      case "04d":
      case "04n":
        return <FaCloud className={`text-gray-400 ${iconClasses}`} />;
      case "09d":
      case "09n":
        return <FaCloudShowersHeavy className={`text-blue-500 ${iconClasses}`} />;
      case "10d":
      case "10n":
        return <FaCloudRain className={`text-blue-400 ${iconClasses}`} />;
      default:
        return <FaCloud className={`text-gray-300 ${iconClasses}`} />;
    }
  };

  const groupForecastByDay = () => {
    const groupedData: { [key: string]: ForecastData[] } = {};
    forecastData.forEach((forecast) => {
      const date = new Date(forecast.dt * 1000);
      const day = date.toLocaleString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      if (!groupedData[day]) groupedData[day] = [];
      groupedData[day].push(forecast);
    });

    Object.keys(groupedData).forEach((day) => {
      groupedData[day].sort((a, b) => a.dt - b.dt);
    });

    return groupedData;
  };

  const toggleDay = (day: string) => {
    setExpandedDays((prev) => ({
      ...prev,
      [day]: !prev[day],
    }));
  };

  if (forecastData.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-500 animate-pulse text-base">
        Loading your forecast...
      </div>
    );
  }

  const groupedData = groupForecastByDay();

  return (
    <section id="weather" className="py-8 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <motion.h3
          className="text-center text-2xl font-bold text-gray-800 dark:text-white mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Weather Forecast
        </motion.h3>

        <div className="flex flex-wrap justify-center gap-4">
          {Object.keys(groupedData).map((day, index) => {
            const isExpanded = expandedDays[day];
            const forecasts = groupedData[day];
            const primary = forecasts[0];
            const others = forecasts.slice(1);

            return (
              <motion.div
                key={index}
                className="w-full sm:w-48 bg-white dark:bg-gray-800 border border-blue-100 dark:border-gray-600 p-3 rounded-xl shadow hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <h4 className="text-sm font-semibold text-center text-blue-700 dark:text-white mb-2">{day}</h4>
                
                {/* Primary card */}
                <div className="p-2 bg-white/90 dark:bg-gray-700 border-l-2 border-blue-200 dark:border-gray-600 rounded text-center text-xs">
                  {getWeatherIcon(primary.weather[0].icon)}
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{Math.round(primary.main.temp - 273.15)}°C</p>
                  <p className="text-gray-500 dark:text-gray-300">{dayjs(primary.dt_txt).format("h:mm A")}</p>
                  <p className="text-gray-600 dark:text-gray-400 capitalize">{primary.weather[0].description}</p>
                </div>

                {/* Show More section */}
                <AnimatePresence>
                  {isExpanded &&
                    others.map((forecast, i) => (
                      <motion.div
                        key={i}
                        className="mt-2 p-2 bg-gray-100 dark:bg-gray-700 rounded text-center text-xs"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {getWeatherIcon(forecast.weather[0].icon)}
                        <p className="text-gray-800 dark:text-white font-semibold">
                          {Math.round(forecast.main.temp - 273.15)}°C
                        </p>
                        <p className="text-gray-500 dark:text-gray-300">{dayjs(forecast.dt_txt).format("h:mm A")}</p>
                        <p className="text-gray-600 dark:text-gray-400 capitalize">{forecast.weather[0].description}</p>
                      </motion.div>
                    ))}
                </AnimatePresence>

                {others.length > 0 && (
                  <button
                    onClick={() => toggleDay(day)}
                    className="mt-3 w-full text-xs font-medium text-blue-600 dark:text-blue-300 hover:underline focus:outline-none"
                  >
                    {isExpanded ? "Show Less" : `Show More (${others.length})`}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Weather;