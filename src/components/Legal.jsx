import styles from "../styles/LegalPage.module.css";

export default function LegalPage({ title, children }) {
  return (
    <div className={styles.wrap}>
      <article className={styles.page}>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </article>
    </div>
  );
}