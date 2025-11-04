import React, { useState } from 'react';
import './ImageUpload.css';

const ImageUpload = ({ onImageSelect, previewUrl, label = "Upload Image" }) => {
  const [preview, setPreview] = useState(previewUrl);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setIsLoading(true);
      
      // Create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);

      // Create FormData for upload
      const formData = new FormData();
      formData.append('image', file);

      // Upload image to server
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const data = await response.json();
      onImageSelect(data.imageUrl); // Pass the uploaded image URL to parent
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="image-upload-container">
      <label className="image-upload-label">
        {label}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="image-upload-input"
        />
      </label>
      
      {isLoading && <div className="upload-loading">Uploading...</div>}
      
      {preview && (
        <div className="image-preview">
          <img src={preview} alt="Preview" />
        </div>
      )}
    </div>
  );
};

export default ImageUpload;