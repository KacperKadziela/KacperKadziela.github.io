import { Outlet } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import styles from "../styles/AppLayout.module.css";

export default function AppLayout({ bare = false }) {
  return (
    <>
      <Topbar />
      <main className={styles.main}>
        <div className={bare ? styles.bare : styles.panel}>
          <Outlet />
        </div>
      </main>
    </>
  );
}