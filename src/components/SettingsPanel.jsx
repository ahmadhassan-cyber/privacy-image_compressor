import React from 'react';

const SettingsPanel = ({ quality, onQualityChange }) => {
  return (
    <div className="settings-panel">
      <label htmlFor="quality">Compression Quality: {quality}%</label>
      <input
        id="quality"
        type="range"
        min="10"
        max="100"
        step="10"
        value={quality}
        onChange={(e) => onQualityChange(Number(e.target.value))}
      />
    </div>
  );
};

export default SettingsPanel;
