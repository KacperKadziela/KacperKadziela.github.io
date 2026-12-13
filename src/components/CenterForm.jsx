import styles from "../styles/AuthForm.module.css";

export default function CenterForm({ title, children ,handleSubmit}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.box}>
        <h1 className={styles.title}>{title}</h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          {children}
        </form>
      </div>
    </div>
  );
}

