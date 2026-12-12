import { Outlet } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import styles from "../styles/AppLayout.module.css";

export default function AppLayout() {
  return (
    <>
      <Topbar />
      <main className={styles.main}>
        <div className={styles.panel}>
          <Outlet />
        </div>
      </main>
    </>
  );
}
