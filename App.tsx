
import React, { useState, useEffect } from 'react';
import { GalleryImage } from './types';
import { initialImages } from './data/mockData';
import { Gallery } from './components/Gallery';
import { Lightbox } from './components/Lightbox';
import { AdminPanel } from './components/AdminPanel';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);
  const [headerTitle, setHeaderTitle] = useState('Image Gallery');
  const [headerImageUrl, setHeaderImageUrl] = useState('https://i.imgur.com/6c2z01p.jpeg');

  useEffect(() => {
    // Sort images by order initially
    const sortedImages = [...initialImages].sort((a, b) => a.order - b.order);
    setImages(sortedImages);
  }, []);
  
  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const handleCloseLightbox = () => {
    setSelectedImage(null);
  };

  const handleUpdateImages = (updatedImages: GalleryImage[]) => {
    // Re-sort images by their order property whenever they are updated
    const sortedImages = [...updatedImages].sort((a, b) => a.order - b.order);
    setImages(sortedImages);
  };

  const handleHeaderUpdate = (newTitle: string, newImageUrl: string) => {
    setHeaderTitle(newTitle);
    setHeaderImageUrl(newImageUrl);
  };

  return (
    <div className="bg-slate-100 min-h-screen text-gray-800">
      <Header 
        isAdminView={isAdminView} 
        onToggleView={setIsAdminView} 
        title={headerTitle}
        imageUrl={headerImageUrl}
      />
      <main className="container mx-auto px-4 py-12">
        {isAdminView ? (
          <AdminPanel 
            images={images} 
            onUpdateImages={handleUpdateImages}
            headerTitle={headerTitle}
            headerImageUrl={headerImageUrl}
            onUpdateHeader={handleHeaderUpdate}
          />
        ) : (
          <Gallery images={images} onImageClick={handleImageClick} />
        )}
      </main>
      {selectedImage && (
        <Lightbox image={selectedImage} onClose={handleCloseLightbox} />
      )}
    </div>
  );
};

export default App;
