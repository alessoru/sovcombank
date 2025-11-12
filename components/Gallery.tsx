
import React from 'react';
import { GalleryImage } from '../types';

interface GalleryProps {
  images: GalleryImage[];
  onImageClick: (image: GalleryImage) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onImageClick }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-10 gap-4">
      {images.map((image) => (
        <div
          key={image.id}
          className="aspect-square relative cursor-pointer group transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-sky-200/50 hover:z-10 rounded-lg"
          onClick={() => onImageClick(image)}
          aria-label={`View image ${image.id}`}
        >
          <div className="absolute inset-0 rounded-lg overflow-hidden">
            <img
              src={image.previewUrl}
              alt={`Gallery image ${image.id}`}
              className={`w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110 ${
                image.isDarkened ? 'grayscale' : ''
              }`}
            />
            {image.isDarkened ? (
              <div className="absolute inset-0 bg-black bg-opacity-95"></div>
            ) : (
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300"></div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};