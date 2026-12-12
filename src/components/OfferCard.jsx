import { Link } from "react-router-dom";
import styles from "../styles/OfferCard.module.css";

export default function OfferCard({ offer, to = "/oferta" }) {
  return (
    <Link to={to} className={styles.card}>
      <h2 className={styles.header}>{offer.title}</h2>
      <ul className={styles.list}>
        {offer.features.map(([label, value]) => (
          <li key={label}>
            <b>{label}</b>: {value}
          </li>
        ))}
      </ul>
    </Link>
  );
}
