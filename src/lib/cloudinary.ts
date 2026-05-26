// Cloudinary configuration utility
// You will need to add these environment variables to your .env.local file

export const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '',
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY || '',
  apiSecret: import.meta.env.VITE_CLOUDINARY_API_SECRET || '',
};

// Simple helper to generate Cloudinary URLs
export function getCloudinaryUrl(publicId: string, options: string = 'f_auto,q_auto') {
  if (!cloudinaryConfig.cloudName) return '';
  return `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/image/upload/${options}/${publicId}`;
}

// Simple helper for video URLs
export function getCloudinaryVideoUrl(publicId: string, options: string = 'f_auto,q_auto') {
  if (!cloudinaryConfig.cloudName) return '';
  return `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/video/upload/${options}/${publicId}`;
}
