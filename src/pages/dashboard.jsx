import { Navigate, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import styles from "../styles/Dashboard.module.css";

const tabs = [
  { to: "console", label: "Konsola" },
  { to: "resources", label: "Monitor zasobów" },
  { to: "files", label: "Menedżer plików" },
];

export default function Panel() {
  const { user } = useAuth();

  if (!user) return <Navigate to="/signin" replace />;

  return (

    <div className={styles.main}>
      <nav className={styles.left} aria-label="Panel użytkownika">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              isActive ? `${styles.button} ${styles.active}` : styles.button
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
      <section className={styles.right}>
        <Outlet />
      </section>
    </div>
  );
}