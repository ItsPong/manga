import Link from "next/link";
import styles from "./page.module.css";
import { mangaList } from "@/data/mangaData";
import Header from "./element/header/page";
import Welcome from "./element/welcome/page";
import TopManga from "./element/topmanga/page";
import Footer from "./element/footer/page";

export default function Home() {
  return (
    <div>
      <Header />
      <Welcome />
      <div className="manga-content">
        <TopManga />
      </div>
      <div className="manga-content2">
        <div className={styles.container}>
          <div className={styles.secdivider}>
            <div className={styles.divider}></div>
            <h1 className={styles.title}>Daftar Manga</h1>
            <div className={styles.divider}></div>
          </div>
          <div className={styles.grid}>
            {mangaList.map((manga) => (
              <div key={manga.slug} className={styles.gridcard}>
                <i class="fa-solid fa-book-open"></i>
                <div
                  className={styles.cover}
                  style={{
                    backgroundImage: `url("${manga.url}")`,
                  }}></div>
                <div className={styles.card}>
                  <h2>{manga.title}</h2>
                  <Link href={`/manga/${manga.slug}`} className={styles.link}>
                    Baca sekarang
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="footerbg">
        <Footer />
      </div>
    </div>
  );
}
