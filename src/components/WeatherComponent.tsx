import type { WeatherResponse } from '../utils/type';
import styles from '../styles/components/WeatherComponent.module.css';

interface WeatherComponentProps {
  apiCallResponse: WeatherResponse;
}

function WeatherComponent(props: WeatherComponentProps) {
  const { apiCallResponse } = props;
  const { name, region, country } = apiCallResponse.location;
  const { temp_c, condition, wind_kph, humidity } = apiCallResponse.current;
  return (
    <div className={styles.weatherComponent}>
      <div className={styles.locationContainer}>
        <div className={styles.iconContainer}>
          <img
            className={styles.icon}
            src={condition.icon}
            alt={condition.text}
          />
          <span>{`${condition.text}`}</span>
        </div>
        <div className={styles.locationDetails}>
          <label>{name}</label>
          <label>{region}</label>
          <label>{country}</label>
        </div>
      </div>
      <div className={styles.currentWeatherContainer}>
        <div className={styles.temperatureDetails}>
          <label>{temp_c}°C</label>
        </div>
        <div className={styles.windHumidDetails}>
          <label>Wind: {wind_kph}</label>
          <label>Humidity: {humidity}</label>
        </div>
      </div>
    </div>
  );
}

export default WeatherComponent;
