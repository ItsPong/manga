"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Header from "./element/header/page";
import Welcome from "./element/welcome/page";
import TopManga from "./element/topmanga/page";
import Footer from "./element/footer/page";

export default function Home() {
  const [mangaList, setMangaList] = useState([]);

  useEffect(() => {
    const fetchMangaData = async () => {
      try {
        const response = await fetch("/api/manga");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setMangaList(data);
      } catch (error) {
        console.error("Error fetching manga data:", error);
      }
    };

    fetchMangaData();
  }, []);

  const truncateTitle = (title, maxLength) => {
    if (title.length > maxLength) {
      return title.substring(0, maxLength - 3) + "...";
    }
    return title;
  };

  return (
    <div>
      <Header />
      <Welcome />
      <div className="block"></div>
      <section id="top-manga">
        <div className="manga-content">
          <TopManga />
        </div>
      </section>
      <div className="manga-content2">
        <section id="daftar-manga">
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
                      backgroundImage: `url("${manga.image}")`,
                    }}></div>
                  <div className={styles.card}>
                    <h4 className={styles.title}>{manga.title}</h4>
                    <Link href={`/manga/${manga.slug}`} className={styles.link}>
                      Baca sekarang
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className="footerbg">
        <Footer />
      </div>
    </div>
  );
}
