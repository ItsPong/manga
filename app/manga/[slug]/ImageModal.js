"use client"; // This component should also be a Client Component

import React from 'react';
import styles from './ImageModal.module.css'; // Ensure you have your CSS styles for the modal

const ImageModal = ({ images, onClose }) => {
  // Check if images is defined and is an array
  if (!images || !Array.isArray(images)) {
    return null; // Don't render anything if images are not available
  }

  return (
    <div className={styles.modal}>
      <button onClick={onClose} className={styles.closeButton}>Close</button>
      <div className={styles.imageContainer}>
        {images.map((src, index) => (
          <img key={index} src={src} alt={`Chapter Image ${index + 1}`} className={styles.image} />
        ))}
      </div>
    </div>
  );
};

export default ImageModal;
