import { useEffect, useState } from "react";
import styles from "./topmanga.module.css";
import Link from "next/link";

export default function TopManga() {
  const [mangaList, setMangaList] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopManga = async () => {
      try {
        const response = await fetch("/api/manga?top=true");
        if (!response.ok) {
          throw new Error("Failed to fetch top manga");
        }
        const data = await response.json();
        setMangaList(data);
        setError("");

      } catch (error) {
        console.error("Error fetching top manga:", error);
        setError("Error fetching top manga.");
      } finally {
        setLoading(false);
      }
    };

    fetchTopManga();
  }, []);

  const truncateDescription = (description) => {
      if (description.length > 100) {
        return description.substring(0, 100) + "...";
      }
      return description;
  };

  if (loading) {
      return <p>Loading top manga...</p>;
  }

  if (error) {
      return <p className={styles.error}>{error}</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.mainImage}>
        <div className={styles.overlay}></div>
        {mangaList.length > 0 && (
          <div
            className={styles.item}
            style={{
              backgroundImage: `url("${mangaList[0]?.image}")`,
            }}>
            <div className={styles.content}>
              <div className={styles.name}>{mangaList[0]?.title}</div>
              <div className={styles.des}>
                {truncateDescription(mangaList[0]?.description ||
                  "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab, eum!")}
              </div>
              <Link
                href={`/manga/${mangaList[0]?.slug}`}
                className={styles.link}>
                <button className={styles.button}>Baca sekarang</button>
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className={styles.thumbnailContainer}>
        <h1>TOP Manga</h1>
        {mangaList.slice(1, 4).map((manga) => (
          <div key={manga.slug} className={styles.thumbnail}>
            <div
              className={styles.item}
              style={{
                backgroundImage: `url("${manga.image}")`,
              }}>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.buttons}>
        <button className={styles.prev}>
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className={styles.next}>
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}
