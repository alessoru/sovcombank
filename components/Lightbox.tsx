import React, { useEffect, useState } from 'react';
import { GalleryImage } from '../types';
import { XIcon } from './icons/XIcon';

interface LightboxProps {
  image: GalleryImage;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ image, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(onClose, 300); // Match duration of animation
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animationClass = isClosing ? 'opacity-0 scale-95' : 'opacity-100 scale-100';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
      onClick={handleClose}
    >
      <button
        className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50"
        onClick={handleClose}
      >
        <XIcon className="w-8 h-8" />
      </button>
      <div
        className={`relative max-w-full max-h-full transition-all duration-300 ease-in-out transform ${animationClass}`}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image
      >
        <img
          src={image.fullUrl}
          alt={image.title || "Fullscreen view"}
          className="block max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        />
        {image.title && (
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent rounded-b-lg">
              <h3 className="text-white text-lg font-semibold text-center text-shadow" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.8)'}}>
                  {image.title}
              </h3>
          </div>
        )}
      </div>
    </div>
  );
};