import Link from "next/link";
import styles from "./page.module.css";
import { mangaList } from "@/data/mangaData";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Daftar Manga</h1>
      <div className={styles.grid}>
        {mangaList.map((manga) => (
          <div key={manga.slug} className={styles.card}>
            <h2>{manga.title}</h2>
            <p>{manga.description}</p>
            <Link href={`/manga/${manga.slug}`} className={styles.link}>
              Baca sekarang
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
