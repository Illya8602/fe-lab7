import React, { useState } from "react";

const DEFAULT_WIDTH = 600;
const STEP = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 1000;

function Image() {
  const [isVisible, setIsVisible] = useState(true);
  const [width, setWidth] = useState(DEFAULT_WIDTH);

  const handleAdd = () => {
    if (!isVisible) {
      setIsVisible(true);
      setWidth(DEFAULT_WIDTH);
    }
  };

  const handleZoomIn = () => {
    if (isVisible && width + STEP <= MAX_WIDTH) {
      setWidth((prev) => prev + STEP);
    }
  };

  const handleZoomOut = () => {
    if (isVisible && width - STEP >= MIN_WIDTH) {
      setWidth((prev) => prev - STEP);
    }
  };

  const handleRemove = () => {
    if (isVisible) {
      setIsVisible(false);
    }
  };

  return (
    <div className="image-section">
      {isVisible && (
        <div className="image-wrapper">
          <a
            href="https://www.04563.com.ua/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={`${process.env.PUBLIC_URL}/images/city.jpg`}
              alt="Місто Біла Церква"
              width={width}
              className="city-image"
            />
          </a>
        </div>
      )}

      <div className="controls">
        <button type="button" onClick={handleAdd}>
          Додати
        </button>
        <button type="button" onClick={handleZoomIn}>
          Збільшити
        </button>
        <button type="button" onClick={handleZoomOut}>
          Зменшити
        </button>
        <button type="button" onClick={handleRemove}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;
