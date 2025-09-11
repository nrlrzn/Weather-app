import styles from '../styles/components/WeatherComponent.module.css';

function LoadingComponent() {
  return (
    <div className={styles.loadingComponent}>
      <img src="/1200x1200.gif" alt="Loading..." />
    </div>
  );
}

export default LoadingComponent;
