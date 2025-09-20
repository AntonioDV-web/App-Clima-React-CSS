import { useState } from "react";

export const useWeather = () => {
    const urlBase = 'https://api.openweathermap.org/data/2.5/weather';
    const API_KEY = '200989a835dde8c49672de3b8ac834be';
    const kelvinDif = 273.15; 

    const [dataClima, setDataClima] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false); 

    const fetchClima = async (ciudad) => {
        setLoading(true);
        setError(null);
        setDataClima(null);

        try {
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}&lang=es`);

            if (!response.ok) {
                throw new Error("No se encontró la ciudad, verifica que esté bien escrita.");
            }

            const data = await response.json();
            setDataClima(data);
        } catch (error) {
            console.error(error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return {
        dataClima,
        error,
        loading,
        fetchClima,
        kelvinDif,
    };
};