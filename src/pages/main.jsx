import Slider from "../components/Slider.jsx";
import OfferCard from "../components/OfferCard.jsx";
import { offers } from "../data/offers.js";
import styles from "../styles/mainOffer.module.css";

const slides = ["../assets/slide1.jpg", "../assets/slide2.jpg", "../assets/slide3.jpg"];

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
