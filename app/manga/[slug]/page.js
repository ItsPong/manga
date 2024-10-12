"use client"; // This component should be a Client Component

import { useState } from 'react';
import { mangaList } from "@/data/mangaData";
import { notFound } from "next/navigation";
import ImageModal from './ImageModal'; // Adjust the import path if necessary
import styles from './mangaDetail.module.css'; // Your existing CSS styles

export default function MangaDetail({ params }) {
  const { slug } = params;
  const manga = mangaList.find((m) => m.slug === slug);

  if (!manga) {
    notFound();
  }

  const [selectedChapter, setSelectedChapter] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleImageClick = (chapter) => {
    setSelectedChapter(chapter);
    setModalOpen(true);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{manga.title}</h1>
      <p className={styles.description}>{manga.description}</p>
      <h2 className={styles.chapterTitle}>Chapters</h2>
      <ul className={styles.chapterList}>
        {manga.chapters.map((chapter) => (
          <li key={chapter.chapter}>
            <button 
              className={styles.readButton} 
              onClick={() => handleImageClick(chapter)} // Pass the entire chapter object
            >
              Chapter {chapter.chapter}: {chapter.title}
            </button>
          </li>
        ))}
      </ul>
      {isModalOpen && (
        <ImageModal 
          images={selectedChapter?.images} // Ensure this is passed correctly
          onClose={() => setModalOpen(false)} 
        />
      )}
    </div>
  );
}
