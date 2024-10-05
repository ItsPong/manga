import { mangaList } from "@/data/mangaData";
import { notFound } from "next/navigation";
import styles from "./mangaDetail.module.css";

export default function MangaDetail({ params }) {
  const { slug } = params;
  const manga = mangaList.find((m) => m.slug === slug);

  if (!manga) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{manga.title}</h1>
      <p className={styles.description}>{manga.description}</p>
      <h2 className={styles.chapterTitle}>Chapters</h2>
      <ul className={styles.chapterList}>
        {manga.chapters.map((chapter) => (
          <li key={chapter.chapter}>
            Chapter {chapter.chapter}: {chapter.title}
          </li>
        ))}
      </ul>
    </div>
  );
  
}