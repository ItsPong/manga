// app/manga/[slug]/[chapter].js

import { useRouter } from "next/router";
import { mangaList } from "@/data/mangaData";
import styles from "./ChapterImages.module.css"; // Create CSS for styling

export default function ChapterImages() {
  const router = useRouter();
  const { slug, chapter } = router.query;

  const manga = mangaList.find((m) => m.slug === slug);
  const currentChapter = manga?.chapters.find(
    (ch) => ch.chapter === parseInt(chapter)
  );

  if (!currentChapter) return <p>Chapter not found</p>;

  return (
    <div className={styles.container}>
      <h1>
        {manga.title} - Chapter {currentChapter.chapter}
      </h1>
      {currentChapter.images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`Chapter image ${index + 1}`}
          className={styles.image}
        />
      ))}
    </div>
  );
}
