import {useId} from "react"
import { Link } from "react-router-dom";
import styles from "../styles/AuthForm.module.css";

export function FormField({ labelText, ...inputProps }) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {labelText}
      </label>
      <input id={id} className={styles.input} {...inputProps} />
    </div>
  );
}
export function CheckboxField({ labelText,link,name}) {
    const id= useId();
    return (
        <div className={styles.checkRow}>
            <input id={id} type="checkbox" name={name} required />
            <label className={styles.label}>
            <Link to={link} target="_blank">
            {labelText}
            </Link>
            </label>
        </div>
  );
}

export function FormFooter({ text, error, status}) {
  return (
    <>
      <div className={styles.error} role="alert">
        {error}
      </div>
      <input type="submit" value={text} className={styles.submit} disabled={status}/>
    </>
  );
}