import styles from "../styles/ArticleSection.module.css";

export default function ArticleSection({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.header}>{title}</h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}