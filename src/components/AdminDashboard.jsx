import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/UserAuthContext';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [carouselImages, setCarouselImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('events');
  const [selectedImage, setSelectedImage] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    image: null,
    type: 'upcoming' // or 'past'
  });

  // Fetch events
  useEffect(() => {
    fetchEvents();
    fetchCarouselImages();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/events');
      if (!response.ok) throw new Error('Failed to fetch events');
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const fetchCarouselImages = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/carousel');
      if (!response.ok) throw new Error('Failed to fetch carousel images');
      const data = await response.json();
      setCarouselImages(data);
    } catch (error) {
      console.error('Error fetching carousel images:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(newEvent).forEach(key => {
      formData.append(key, newEvent[key]);
    });

    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!response.ok) throw new Error('Failed to create event');
      
      fetchEvents(); // Refresh events list
      setNewEvent({ // Reset form
        title: '',
        date: '',
        location: '',
        description: '',
        image: null,
        type: 'upcoming'
      });
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const handleCarouselImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:5000/api/carousel', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!response.ok) throw new Error('Failed to upload image');
      
      fetchCarouselImages(); // Refresh carousel images
    } catch (error) {
      console.error('Error uploading carousel image:', error);
    }
  };

  const handleEventDelete = async (eventId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) throw new Error('Failed to delete event');
      
      fetchEvents(); // Refresh events list
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  const handleCarouselImageDelete = async (imageId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/carousel/${imageId}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) throw new Error('Failed to delete image');
      
      fetchCarouselImages(); // Refresh carousel images
    } catch (error) {
      console.error('Error deleting carousel image:', error);
    }
  };

  if (!user?.isAdmin) {
    return <div className="admin-error">Access denied. Admin privileges required.</div>;
  }

  if (loading) {
    return <div className="admin-loading">Loading...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-tabs">
        <button 
          className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events Management
        </button>
        <button 
          className={`tab-button ${activeTab === 'carousel' ? 'active' : ''}`}
          onClick={() => setActiveTab('carousel')}
        >
          Carousel Management
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'events' ? (
          <div className="events-management">
            <h2>Add New Event</h2>
            <form onSubmit={handleEventSubmit} className="event-form">
              <input
                type="text"
                placeholder="Event Title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                required
              />
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                required
              />
              <textarea
                placeholder="Description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                required
              />
              <select
                value={newEvent.type}
                onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                required
              >
                <option value="upcoming">Upcoming Event</option>
                <option value="past">Past Event</option>
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setNewEvent({...newEvent, image: e.target.files[0]})}
                required
              />
              <button type="submit" className="submit-btn">Add Event</button>
            </form>

            <div className="events-list">
              <h3>Current Events</h3>
              <div className="events-grid">
                {events.map(event => (
                  <div key={event._id} className="event-card admin">
                    <img src={event.image} alt={event.title} />
                    <div className="event-details">
                      <h4>{event.title}</h4>
                      <p>{new Date(event.date).toLocaleDateString()}</p>
                      <p>{event.location}</p>
                      <p>Type: {event.type}</p>
                      <button 
                        onClick={() => handleEventDelete(event._id)}
                        className="delete-btn"
                      >
                        Delete Event
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="carousel-management">
            <h2>Carousel Images</h2>
            <div className="upload-section">
              <input
                type="file"
                accept="image/*"
                onChange={handleCarouselImageUpload}
                className="file-input"
              />
              <p className="help-text">Upload new carousel image (Recommended size: 1920x1080px)</p>
            </div>

            <div className="carousel-images-grid">
              {carouselImages.map((image, index) => (
                <div key={image._id} className="carousel-image-card">
                  <img src={image.url} alt={`Carousel ${index + 1}`} />
                  <div className="image-actions">
                    <button 
                      onClick={() => handleCarouselImageDelete(image._id)}
                      className="delete-btn"
                    >
                      Delete Image
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;