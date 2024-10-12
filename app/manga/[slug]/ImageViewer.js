// app/manga/[slug]/ImageViewer.js
import React from 'react';

const ImageViewer = ({ images }) => {
  return (
    <div>
      {images.map((src, index) => (
        <img key={index} src={src} alt={`Chapter image ${index + 1}`} />
      ))}
    </div>
  );
};

export default ImageViewer;
