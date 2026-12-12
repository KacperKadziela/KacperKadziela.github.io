import { useCallback, useEffect, useState } from "react";
import styles from "../styles/Slider.module.css";

export default function Slider({ images, interval = 1440 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % images.length),
    [images.length],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    if (paused || images.length < 2) return;
    const id = setTimeout(next, interval);
    return () => clearTimeout(id);
  }, [index, paused, interval, next, images.length]);

  return (
    <div
      className={styles.slider}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button
        type="button"
        className={`${styles.button} ${styles.left}`}
        onClick={prev}
        aria-label="Poprzedni slajd"
      >
        &lt;
      </button>
      <div className={styles.slide}>
        <img
          key={index}
          src={images[index]}
          alt={`Slajd ${index + 1} z ${images.length}`}
        />
      </div>
      <button
        type="button"
        className={`${styles.button} ${styles.right}`}
        onClick={next}
        aria-label="Następny slajd"
      >
        &gt;
      </button>
    </div>
  );
}
