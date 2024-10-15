
// Harus Dibenerin Lagi @Ilaa

import { mangaList } from "@/data/mangaData";
import styles from "./topmanga.module.css";
import Link from "next/link";

export default function TopManga() {
  return (
    <div className={styles.container}>
      <div className={styles.mainImage}>
        <div className={styles.overlay}></div>
        {mangaList.length > 0 && (
          <div
            className={styles.item}
            style={{
              backgroundImage: `url("${mangaList[0].url}")`,
            }}>
            {" "}
            <div className={styles.content}>
              <div className={styles.name}>{mangaList[0]?.title}</div>
              <div className={styles.des}>
                {mangaList[0]?.description ||
                  "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!"}
              </div>
              <Link
                href={`/manga/${mangaList[0]?.title}`}
                className={styles.link}>
                <button className={styles.button}>Baca sekarang</button>
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className={styles.thumbnailContainer}>
        <h1>TOP Manga</h1>
        {mangaList.slice(1).map((manga) => (
          <div key={manga.slug} className={styles.thumbnail}>
            <div
              className={styles.item}
              style={{
                backgroundImage: `url("${manga.url}")`,
              }}></div>
          </div>
        ))}
      </div>{" "}
      <div className={styles.buttons}>
        <button className={styles.prev}>
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className={styles.next}>
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}
