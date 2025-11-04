import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import ImageUpload from '../../components/admin/ImageUpload';
import './ManageCarousel.css';

const ManageCarousel = () => {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    try {
      const data = await api.getCarouselImages();
      setImages(data);
    } catch (error) {
      console.error('Error loading carousel images:', error);
      alert('Failed to load carousel images');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (imageUrl) => {
    try {
      const formData = new FormData();
      formData.append('image', imageUrl);
      await api.uploadCarouselImage(formData);
      loadImages(); // Refresh the images list
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }
  };

  const handleDelete = async (imageId) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;
    
    try {
      await api.deleteCarouselImage(imageId);
      setImages(images.filter(img => img.id !== imageId));
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Failed to delete image');
    }
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="manage-carousel">
      <div className="carousel-header">
        <h1>Manage Carousel Images</h1>
        <p>Upload, arrange, and delete images for the homepage carousel</p>
      </div>

      <div className="upload-section">
        <ImageUpload
          onImageSelect={handleImageUpload}
          label="Upload New Carousel Image"
          helperText="Recommended size: 1920x1080px"
        />
      </div>

      <div className="images-grid">
        {images.map((image, index) => (
          <div key={image.id} className="image-card">
            <img src={image.url} alt={`Carousel ${index + 1}`} />
            <div className="image-actions">
              <button
                onClick={() => handleDelete(image.id)}
                className="delete-button"
              >
                Delete Image
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCarousel;