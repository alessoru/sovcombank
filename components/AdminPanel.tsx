import React, { useState } from 'react';
import { GalleryImage } from '../types';
import { ArrowUpIcon } from './icons/ArrowUpIcon';
import { ArrowDownIcon } from './icons/ArrowDownIcon';
import { TrashIcon } from './icons/TrashIcon';

interface AdminPanelProps {
  images: GalleryImage[];
  onUpdateImages: (images: GalleryImage[]) => void;
  headerTitle: string;
  headerImageUrl: string;
  onUpdateHeader: (title: string, imageUrl: string) => void;
}

const AdminListItem: React.FC<{
  image: GalleryImage,
  onUpdate: (image: GalleryImage) => void,
  onDelete: (id: number) => void,
  onMoveUp: (id: number) => void,
  onMoveDown: (id: number) => void,
  isFirst: boolean,
  isLast: boolean
}> = ({ image, onUpdate, onDelete, onMoveUp, onMoveDown, isFirst, isLast }) => {
  const [localImage, setLocalImage] = useState(image);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLocalImage(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = () => {
    onUpdate(localImage);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row items-start md:items-center gap-4">
      <img src={localImage.previewUrl} alt={`Preview ${localImage.id}`} className="w-24 h-24 object-cover rounded-md flex-shrink-0" />
      <div className="flex-grow w-full space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Image Title (City)</label>
          <input type="text" name="title" value={localImage.title} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Preview URL</label>
            <input type="text" name="previewUrl" value={localImage.previewUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Full URL</label>
            <input type="text" name="fullUrl" value={localImage.fullUrl} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
          </div>
        </div>
        <div className="flex items-center">
          <input type="checkbox" name="isDarkened" id={`darken-${localImage.id}`} checked={localImage.isDarkened} onChange={handleChange} className="h-4 w-4 text-sky-600 border-gray-300 rounded focus:ring-sky-500" />
          <label htmlFor={`darken-${localImage.id}`} className="ml-2 block text-sm text-gray-900">Apply 95% darken & B/W effect</label>
        </div>
      </div>
      <div className="flex flex-row md:flex-col gap-2 flex-shrink-0 self-end md:self-center">
        <button onClick={handleSave} className="px-4 py-2 text-sm font-medium text-white bg-sky-500 rounded-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">Save</button>
      </div>
      <div className="flex flex-row md:flex-col gap-2 flex-shrink-0 self-end md:self-center">
        <button onClick={() => onMoveUp(image.id)} disabled={isFirst} className="p-2 text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"><ArrowUpIcon /></button>
        <button onClick={() => onMoveDown(image.id)} disabled={isLast} className="p-2 text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"><ArrowDownIcon /></button>
        <button onClick={() => onDelete(image.id)} className="p-2 text-red-500 hover:text-red-700"><TrashIcon /></button>
      </div>
    </div>
  );
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ images, onUpdateImages, headerTitle, headerImageUrl, onUpdateHeader }) => {
  const [localHeaderTitle, setLocalHeaderTitle] = useState(headerTitle);
  const [localHeaderImageUrl, setLocalHeaderImageUrl] = useState(headerImageUrl);

  const handleUpdate = (updatedImage: GalleryImage) => {
    const newImages = images.map(img => img.id === updatedImage.id ? updatedImage : img);
    onUpdateImages(newImages);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
        const newImages = images.filter(img => img.id !== id);
        onUpdateImages(newImages);
    }
  };
  
  const handleMove = (id: number, direction: 'up' | 'down') => {
    const currentIndex = images.findIndex(img => img.id === id);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= images.length) return;

    const newImages = [...images];
    const currentImage = newImages[currentIndex];
    const swapImage = newImages[newIndex];

    // Swap order property
    [currentImage.order, swapImage.order] = [swapImage.order, currentImage.order];
    
    onUpdateImages(newImages);
  };
  
  const handleAddImage = () => {
      const newId = images.length > 0 ? Math.max(...images.map(i => i.id)) + 1 : 1;
      const newOrder = images.length > 0 ? Math.max(...images.map(i => i.order)) + 1 : 0;
      const newImage: GalleryImage = {
        id: newId,
        order: newOrder,
        previewUrl: 'https://picsum.photos/400/400',
        fullUrl: 'https://picsum.photos/1200/800',
        isDarkened: false,
        title: 'New City Name'
      };
      onUpdateImages([...images, newImage]);
  }

  const handleHeaderSave = () => {
    onUpdateHeader(localHeaderTitle, localHeaderImageUrl);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <h2 className="text-2xl font-bold border-b pb-2">Header Settings</h2>
        <div>
          <label htmlFor="headerTitle" className="block text-sm font-medium text-gray-700">Header Title</label>
          <input
            type="text"
            id="headerTitle"
            value={localHeaderTitle}
            onChange={(e) => setLocalHeaderTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
          />
        </div>
        <div>
          <label htmlFor="headerImageUrl" className="block text-sm font-medium text-gray-700">Header Image URL</label>
          <input
            type="text"
            id="headerImageUrl"
            value={localHeaderImageUrl}
            onChange={(e) => setLocalHeaderImageUrl(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
          />
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleHeaderSave}
            className="px-4 py-2 text-sm font-medium text-white bg-sky-500 rounded-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
          >
            Save Header
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">Manage Gallery Images</h2>
          <button onClick={handleAddImage} className="px-4 py-2 text-sm font-medium text-white bg-sky-500 rounded-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
              Add New Image
          </button>
        </div>
        <div className="space-y-4">
          {images.map((image, index) => (
            <AdminListItem
              key={image.id}
              image={image}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onMoveUp={() => handleMove(image.id, 'up')}
              onMoveDown={() => handleMove(image.id, 'down')}
              isFirst={index === 0}
              isLast={index === images.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};