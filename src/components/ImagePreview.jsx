import React from 'react';

const ImagePreview = ({ imageUrl, alt = 'Preview' }) => {
  if (!imageUrl) return null;

  return (
    <div className="image-preview">
      <img src={imageUrl} alt={alt} style={{ maxWidth: '100%', maxHeight: '300px' }} />
    </div>
  );
};

export default ImagePreview;
