import { GalleryImage } from '../types';

// The previous image source (Unsplash) was unreliable for direct linking.
// We are switching to picsum.photos for stability. This means we can no
// longer fetch images based on city names, but we can still generate a
// consistent set of 70 unique images.

const TOTAL_IMAGES = 70;

export const initialImages: GalleryImage[] = Array.from({ length: TOTAL_IMAGES }, (_, i) => {
  // Generate a unique seed for each image to ensure consistency
  // between the preview and full-size versions from picsum.photos.
  const uniqueSeed = i + 1;

  return {
    id: i + 1,
    // Preview URL: A square, cropped version of the image.
    previewUrl: `https://picsum.photos/seed/${uniqueSeed}/400/400`,
    // Full URL: A wider, higher-resolution version of the same image.
    fullUrl: `https://picsum.photos/seed/${uniqueSeed}/1200/800`,
    isDarkened: Math.random() < 0.2, // Randomly darken about 20% of images
    order: i, // Maintain a consistent initial order.
    title: `City #${i + 1}`,
  };
});