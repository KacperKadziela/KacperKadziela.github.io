import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import { verifyLogin } from "../lib/users.js";
import CenterForm from "../components/CenterForm.jsx";
import { FormField, FormFooter } from "../components/InputFields.jsx";
import { USERNAME_HINT, USERNAME_PATTERN } from "../auth.jsx";
import styles from "../styles/AuthForm.module.css";

export default function SignInPage() {
    const { user, login } = useAuth();
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    const { login: name, pass } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    setError("");
    setSubmitting(true);
    try {
      const ok = await verifyLogin(name, pass);
      if (!ok) {
        setError(
        "Nazwa użytkownika lub hasło jest nieprawidłowe. Popraw dane i spróbuj ponownie.",
        );
      return;
      }
      login(name);
    } finally {
      setSubmitting(false);
    }
  }

    return (
    <CenterForm title="Zaloguj się" handleSubmit={handleSubmit}>
      <div className={styles.redirect}>
        Nie posiadasz konta? <Link to="/signup">Zarejestruj się</Link>
      </div>
      <FormField labelText="Nazwa użytkownika" type="text" name="login" autoComplete="username" required pattern={USERNAME_PATTERN} title={USERNAME_HINT}/>
      <FormField labelText="Hasło" type="password" name="pass" autoComplete="current-password" required />
      <FormFooter text="Zaloguj" error={error} status={submitting}/>
      <div className={styles.redirect}>
      <Link to="/resetpassword">Nie pamiętasz hasła?</Link>
        </div>
    </CenterForm>
  );
}