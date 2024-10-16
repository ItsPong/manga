"use client"; // This component should also be a Client Component

import React, { useEffect, useState, useRef } from 'react';
import styles from './ImageModal.module.css'; // Ensure you have your CSS styles for the modal

const ImageModal = ({ images, onClose }) => {
  // State to track if the horizontal view is active
  const [isHorizontal, setIsHorizontal] = useState(false);
  const horizontalContainerRef = useRef(null); // Ref for the horizontal container

  // Check if images is defined and is an array
  if (!images || !Array.isArray(images)) {
    return null; // Don't render anything if images are not available
  }

  // Function to toggle horizontal view
  const toggleView = () => {
    setIsHorizontal(prev => !prev);
  };

  // Handle wheel event for horizontal scrolling
  const handleWheel = (event) => {
    if (isHorizontal && horizontalContainerRef.current) {
      event.preventDefault(); // Prevent default vertical scrolling
      const scrollSpeed = 10; // Adjust this value to change scroll speed
      horizontalContainerRef.current.scrollBy({
        left: event.deltaY * scrollSpeed, // Scroll horizontally based on the wheel's vertical movement
        behavior: 'smooth' // Smooth scrolling effect
      });
    }
  };

  // Attach wheel event listener when component mounts
  useEffect(() => {
    const container = horizontalContainerRef.current;

    if (container) {
      container.addEventListener('wheel', handleWheel);
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [isHorizontal]);

  return (
    <div className={styles.modal}>
      <button onClick={onClose} className={styles.closeButton}>Close</button>
      <button onClick={toggleView} className={styles.viewButton}>
        {isHorizontal ? 'Switch to Vertical View' : 'Switch to Horizontal View'}
      </button>
      <div 
        ref={horizontalContainerRef} 
        className={isHorizontal ? styles.horizontalContainer : styles.imageContainer}
      >
        {images.map((src, index) => (
          <img key={index} src={src} alt={`Chapter Image ${index + 1}`} className={styles.image} />
        ))}
      </div>
    </div>
  );
};

export default ImageModal;
