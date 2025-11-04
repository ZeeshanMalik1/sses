import React, { useState } from 'react';
import './ManageGallery.css';

const ManageGallery = () => {
  const [gallery, setGallery] = useState([]);
  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    image: '',
    category: 'photo'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement API call to save gallery item
    setGallery([...gallery, { ...newItem, id: Date.now() }]);
    setNewItem({
      title: '',
      description: '',
      image: '',
      category: 'photo'
    });
  };

  const handleDelete = (id) => {
    // TODO: Implement API call to delete gallery item
    setGallery(gallery.filter(item => item.id !== id));
  };

  return (
    <div className="manage-gallery">
      <h1>Manage Gallery</h1>
      
      <div className="gallery-container">
        <div className="add-item-form">
          <h2>Add Gallery Item</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Title</label>
              <input
                type="text"
                id="title"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                required
              >
                <option value="photo">Photo</option>
                <option value="video">Video</option>
                <option value="artwork">Artwork</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="image">Image URL</label>
              <input
                type="url"
                id="image"
                value={newItem.image}
                onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="submit-button">Add to Gallery</button>
          </form>
        </div>

        <div className="gallery-list">
          <h2>Current Gallery Items</h2>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <div key={item.id} className="gallery-item">
                <div className="gallery-item-image">
                  <img src={item.image} alt={item.title} />
                  <div className="category-badge">{item.category}</div>
                </div>
                <div className="gallery-item-details">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="delete-button"
                  >
                    Remove Item
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageGallery;