import Slider from "../components/Slider.jsx";
import OfferCard from "../components/OfferCard.jsx";
import { offers } from "../data/offers.js";
import styles from "../styles/mainOffer.module.css";

const slides = [1, 2, 3].map(
  (n) => `${import.meta.env.BASE_URL}res/slide${n}.jpg`,
);

export function Home() {
  return (
    <>
      <Slider images={slides} />
      <section className={styles.offers}>
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </section>
    </>
  );
}
