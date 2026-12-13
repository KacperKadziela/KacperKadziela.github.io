import Slider from "../components/Slider.jsx";
import OfferCard from "../components/OfferCard.jsx";
import { offers } from "../data/offers.js";
import styles from "../styles/mainOffer.module.css";

const slides = ["/res/slide1.jpg", "/res/slide2.jpg", "/res/slide3.jpg"];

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
