import { useState } from "react";
import { useWeather } from "./useWeather";

export const WheatherApp = () => {
    const [ciudad, setCiudad] = useState('');
    const { dataClima, error, loading, fetchClima, kelvinDif } = useWeather();

    const handleCambioCiudad = (e) => {
        setCiudad(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (ciudad.length > 0) {
            fetchClima(ciudad);
        }
    };

    return (
        <div className="container">
            <h1>Aplicación del Clima</h1>
            <form onSubmit={handleSubmit}>
                <input
                    id="ciudad"
                    type="text"
                    value={ciudad}
                    onChange={handleCambioCiudad}
                />
                <button type="submit">Buscar</button>
            </form>
            {loading && <p>Cargando...</p>}
            {error && <p className="error-p">{error}</p>}
            {
                dataClima && (
                    <>
                        <h2>{dataClima.name}</h2>
                        <div className="contenedor-p">
                            <p>Temperatura: <strong>{parseInt(dataClima.main.temp - kelvinDif)}ºC</strong></p>
                            <p>Temperatura Máxima: <strong>{parseInt(dataClima.main.temp_max - kelvinDif)}ºC</strong></p>
                            <p>Temperatura Mínima: <strong>{parseInt(dataClima.main.temp_min - kelvinDif)}ºC</strong></p>
                            <p>Humedad: <strong>{dataClima.main.humidity}%</strong></p>
                            <p>Condición Meteorológica: <strong>{dataClima.weather[0].description}</strong></p>
                            <img src={`https://openweathermap.org/img/wn/${dataClima.weather[0].icon}@2x.png`} alt="Icono del clima" />
                        </div>
                    </>
                )
            }
        </div>
    );
};