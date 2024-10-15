import { useEffect, useState } from "react";
import styles from "./topmanga.module.css";
import Link from "next/link";

export default function TopManga() {
  const [mangaList, setMangaList] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchMangaData = async () => {
      try {
        const response = await fetch("/api/manga?top=true");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();

        const limitedMangaList = data.map((manga) => {
          let description = manga.description;
          const sentences = description.split(".");
          if (sentences.length > 2) {
            description = sentences.slice(0, 2).join(".") + ".";
          }
          return { ...manga, description };
        });

        setMangaList(limitedMangaList.slice(0, 4));
      } catch (error) {
        console.error("Error fetching manga data:", error);
      }
    };

    fetchMangaData();
  }, []);

  const handleThumbnailClick = (clickedIndex) => {
    setIndex(clickedIndex % 4);
  };

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % 4);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + 4) % 4);
  };

  const truncateTitle = (title) => {
    if (title.length > 20) {
      return title.substring(0, 20) + "...";
    }
    return title;
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainImage}>
        <div className={styles.overlay}></div>
        {mangaList.length > 0 && (
          <div
            className={styles.item}
            style={{
              backgroundImage: `url("${mangaList[index].image}")`,
            }}>
            <div className={styles.content}>
              <div className={styles.name}>
                {truncateTitle(mangaList[index]?.title)}
              </div>
              <div className={styles.des}>
                {mangaList[index]?.description || "No description available"}
              </div>
              <Link
                href={`/manga/${mangaList[index].slug}`}
                className={styles.button}>
                Baca sekarang
              </Link>
            </div>
          </div>
        )}
      </div>
      <div className={styles.thumbnailContainer}>
        <h1>TOP Manga</h1>
        {mangaList.map((manga, i) =>
          i !== index ? (
            <div
              key={manga.slug}
              className={styles.thumbnail}
              onClick={() => handleThumbnailClick(i)}>
              <div
                className={styles.item}
                style={{
                  backgroundImage: `url("${manga.image}")`,
                }}></div>
            </div>
          ) : null
        )}
      </div>

      <div className={styles.buttons}>
        <button className={styles.prev} onClick={handlePrev}>
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className={styles.next} onClick={handleNext}>
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}
