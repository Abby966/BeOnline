import type { Metadata } from "next";
import styles from "./not-found-page.module.css";

// The site has no 404 page of its own: unknown URLs get this one, as on the published site.
export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Page Not Found</h1>
        <div className={styles.description}>The page you are looking for does not exist or may have been moved.</div>
        <a href="/" role="button" className={styles.back}>
          Back to Home
        </a>
      </main>
    </div>
  );
}
