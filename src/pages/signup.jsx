import { useState} from "react";
import { Link, Navigate } from "react-router-dom";
import { isAdult, registerUser } from "../lib/users.js";
import { useAuth } from "../auth.jsx";
import {
  CheckboxField,
  FormField,
  FormFooter,
} from "../components/InputFields.jsx";
import {
  PASSWORD_HINT,
  PASSWORD_PATTERN,
  USERNAME_HINT,
  USERNAME_PATTERN,
} from "../auth.jsx";
import styles from "../styles/AuthForm.module.css";
import CenterForm from "../components/CenterForm.jsx";


export default function Register() {
  const { user, login: signIn } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/panel" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));

    if (f.pass !== f.pass2) {
      setError("Hasła nie są jednakowe");
      return;
    }
    if (!isAdult(f.birthdate)) {
      setError("Musisz być pełnoletni/a aby zarejestrować się na tej stronie");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const result = await registerUser({
        email: f.email,
        username: f.login,
        password: f.pass,
        dateOfBirth: f.birthdate,
        tos: true,
        privacyPolicy: true,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      signIn(f.login); // then <Navigate> sends them to /panel
    } finally {
      setSubmitting(false);
    }
}

  const today = new Date().toISOString().slice(0, 10);

  return (
    <CenterForm title="Zarejestruj się" handleSubmit={handleSubmit}>
      <div className={styles.redirect}>
        Masz już konto? <Link to="/signin">Zaloguj się</Link>
      </div>
        <FormField labelText="Adres e-mail" type="email" name="email" autoComplete="email" placeholder="example@email.com" required/>
        <FormField labelText="Nazwa użytkownika" type="text" name="login" autoComplete="username" required pattern={USERNAME_PATTERN} title={USERNAME_HINT}/>
        <FormField labelText="Data urodzenia" type="date" name="birthdate" max={today} required/>
        <FormField labelText="Hasło" type="password" name="pass" autoComplete="new-password" minLength={10} maxLength={32} required pattern={PASSWORD_PATTERN} title={PASSWORD_HINT}/>
        <FormField labelText="Powtórz hasło" type="password" name="pass2" autoComplete="new-password" minLength={10} maxLength={32} required pattern={PASSWORD_PATTERN} title={PASSWORD_HINT}/>
        <CheckboxField name="TOS" to="/tos" labelText="Zasady użytkowania" />
        <CheckboxField name="PrivacyPolicy" to="/privacypolicy" labelText="Polityka prywatności"/>
        <FormFooter text="Zarejestruj" error={error} status={submitting}/>
    </CenterForm>
  );
}