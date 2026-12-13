import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import { offers } from "../data/offers.js";
import styles from "../styles/Offer.module.css";

export default function Offer() {
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleBuy(offerId) {
    console.log("buy", offerId);
    navigate(user ? "/dashboard" : "/signin");
  }

  return (
    <>
      <h1 className={styles.title}>OFERTA</h1>
      <div className={styles.offers}>
        {offers.map((offer) => (
          <div key={offer.id} className={styles.wrapper}>
            <section className={styles.main}>
              <h2 className={styles.header}>{offer.title}</h2>
              <ul className={styles.content}>
                {offer.features.map(([label, value]) => (
                  <li key={label}>
                    <b>{label}</b>: {value}
                  </li>
                ))}
              </ul>
            </section>
            <button
              type="button"
              className={styles.button}
              onClick={() => handleBuy(offer.id)}
            >
              Kup
            </button>
          </div>
        ))}
      </div>
    </>
  );
}