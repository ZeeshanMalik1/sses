import React, { useState } from 'react';
import { gallery, videos } from '../data/siteData';
import '../styles/Gallery.css';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('photos'); // photos or videos
  const currentData = activeTab === 'photos' ? gallery : videos;

  return (
    <main className="gallery-page page-container">
      <h2 className="section-title">Our Gallery</h2>
          <p className='gallerySlogan'>A look back at our events and moments.</p>
      {/* Toggle Buttons */}
      <div className="gallery-toggle-buttons">
        <button
          className={`toggle-btn ${activeTab === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveTab('photos')}
        >
          Photos
        </button>
        <button
          className={`toggle-btn ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          Videos
        </button>
      </div>

      {/* Masonry Grid */}
      <div className="masonry-grid">
        {currentData.map((item) => (
          <div className="masonry-item" key={item.id}>
            <div className="image-container">
              {activeTab === 'photos' ? (
                <img src={item.image} alt={item.caption} />
              ) : (
                <video controls>
                  <source src={item.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
              <div className="overlay">
                <p className="caption">{item.caption}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Gallery;
