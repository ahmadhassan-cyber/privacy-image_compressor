import React from 'react';

const UploadBox = ({ onFileSelect }) => {
  return (
    <div className="upload-box">
      <h3>Upload Image</h3>
      <input type="file" accept="image/*" onChange={onFileSelect} />
    </div>
  );
};

export default UploadBox;
