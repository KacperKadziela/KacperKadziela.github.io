import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PASSWORD_HINT, PASSWORD_PATTERN, USERNAME_HINT, USERNAME_PATTERN,} from "../auth.jsx";
import { resetPassword } from "../lib/users.js";
import CenterForm from "../components/CenterForm.jsx";
import { FormField, FormFooter } from "../components/InputFields.jsx";
import styles from "../styles/AuthForm.module.css";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const { login: name, pass, pass2 } = Object.fromEntries(
      new FormData(e.currentTarget),
    );

    if (pass !== pass2) {
      setError("Hasła nie są jednakowe");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const result = await resetPassword(name, pass);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      navigate("/signin");
    } catch (err) {
      console.error(err);
      setError("Nie udało się zmienić hasła. Spróbuj ponownie.");
    } finally {
      setSubmitting(false);
    }
  }
  return(
    <CenterForm title="Resetuj hasło" handleSubmit={handleSubmit}>
      <div className={styles.redirect}>
        Nie posiadasz konta? <Link to="/signup">Zarejestruj się</Link>
      </div>
      <FormField labelText="Nazwa użytkownika" type="text" name="login" autoComplete="username" required pattern={USERNAME_PATTERN} title={USERNAME_HINT}/>
      <FormField labelText="Hasło" type="password" name="pass" autoComplete="current-password" required />
      <FormField labelText="Powtórz hasło" type="password" name="pass2" autoComplete="new-password" minLength={10} maxLength={32} required pattern={PASSWORD_PATTERN} title={PASSWORD_HINT}/>
      <FormFooter text="Resetuj" error={error} status={submitting}/>
    </CenterForm>
  )
}