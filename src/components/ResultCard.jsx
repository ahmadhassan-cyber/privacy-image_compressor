import React from 'react';

const ResultCard = ({ filename, size, downloadUrl }) => {
  return (
    <div className="result-card">
      <h4>{filename}</h4>
      <p>Size: {size}</p>
      {downloadUrl && <a href={downloadUrl} download>Download</a>}
    </div>
  );
};

export default ResultCard;
