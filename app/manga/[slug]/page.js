"use client";

import { useEffect, useState } from 'react';
import { notFound } from "next/navigation";
import ImageModal from './ImageModal';
import styles from './mangaDetail.module.css';

export default function MangaDetail({ params }) {

  const { slug } = params;
  const [manga, setManga] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chapterImages, setChapterImages] = useState([]);
  
  useEffect(() => {

    const fetchManga = async () => {
      
      try {
        
        const response = await fetch(`/api/manga/${slug}`);
        if (!response.ok) {
          throw new Error("Failed to fetch manga data");
        }

        const data = await response.json();
        setManga(data);
        setChapters(data.chapters);

      } catch(error) {
          console.error("Error fetching manga data:", error);
          notFound();
      
      }

    };

    fetchManga();

  }, [slug]);

  const handleChapterClick = async (chapterId) => {

    try {

      const response = await fetch(`/api/manga/${slug}/chapter/${chapterId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch chapter images");
      }

      const data = await response.json();
      setChapterImages(data.images);
      setIsModalOpen(true);

    } catch(error) {
      console.error("Error fetching chapter images:", error);

    }

  };

  const closeModal = () => {
    setIsModalOpen(false);
    setChapterImages([]);

  };

  if (!manga) {
    return <p>Loading...</p>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{manga.title}</h1>
      <p className={styles.description}>{manga.description}</p>
      <h2 className={styles.chapterTitle}>Chapters</h2>
      {
      
      manga.chapters.length > 0 ? 
        
        (<ul className={styles.chapterList}>
          {chapters.map((chapter) => (
              <li key={chapter.id}>
                <button className={styles.readButton} onClick={() => handleChapterClick(chapter.id)}>
                  Chapter {chapter.attributes.chapter}: {chapter.attributes.title || "No Title"}
                </button>
              </li>
            )
          )}          
        </ul>) : (<p> No chapters available.</p>)
        
      }

      {isModalOpen && (
        <ImageModal images={chapterImages} onClose={closeModal} />
      )}

    </div>
  );
}
