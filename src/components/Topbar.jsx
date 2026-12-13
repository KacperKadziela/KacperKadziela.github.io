import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import styles from "../styles/Topbar.module.css";

const base = import.meta.env.BASE_URL;

const menuLinks = [
  { to: "/", label: "Strona główna" },
  { to: "/about", label: "O nas" },
  { to: "/offer", label: "Oferta" },
  { to: "/privacypolicy", label: "Polityka prywatności" },
  { to: "/tos", label: "Zasady użytkowania" },
];

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const rootRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onPointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setMenuOpen(false);
        setAccountOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header ref={rootRef} className={styles.header}>
      <div className={styles.bar}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((v) => !v);
            setAccountOpen(false);
          }}
        >
          <img src={`${base}/res/menu.png`} alt="" />
        </button>

        <Link to="/" className={styles.title}>
          Online Hosting
        </Link>

        { <div className={styles.accountWrap}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Konto"
            aria-expanded={accountOpen}
            onClick={() => {
              setAccountOpen((v) => !v);
              setMenuOpen(false);
            }}
          >
            <img src={`${base}/res/account.png`} alt="" />
          </button>

          {accountOpen && (
            <div className={styles.account}>
              <img className={styles.profile} src="/res/account.png" alt="" />
              {user && <div className={styles.nameplate}>Witaj {user}</div>}
              {user ? (
                <>
                  <Link to="/dashboard" className={styles.accountButton}>
                    Moje konto
                  </Link>
                  <button
                    type="button"
                    className={styles.accountButton}
                    onClick={handleLogout}
                  >
                    Wyloguj się
                  </button>
                </>
              ) : (
                <>
                  <Link to="/signup" className={styles.accountButton}>
                    Zarejestruj się
                  </Link>
                  <Link to="/signin" className={styles.accountButton}>
                    Zaloguj się
                  </Link>
                </>
              )}
            </div>
          )}
        </div>}
      </div>

      {menuOpen && (
        <nav className={styles.menu} aria-label="Menu główne">
          <div>
            {menuLinks.map((link) => (
              <Link key={link.to} to={link.to} className={styles.menuLink}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className={styles.info}>
            <div className={styles.infoHeader}>Informacje kontaktowe</div>
            <div className={styles.infoContent}>
              <strong>Adres e-mail:</strong>
              <br />
              s103406@pollub.edu.pl
              <br />
              <br />
              <strong>Telefon kontaktowy:</strong>
              <br />
              420 672 137
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
