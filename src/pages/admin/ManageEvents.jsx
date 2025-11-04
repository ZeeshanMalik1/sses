import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import ImageUpload from '../../components/admin/ImageUpload';
import './ManageEvents.css';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    image: '',
    type: 'upcoming' // Added event type
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await api.getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error loading events:', error);
      alert('Failed to load events');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const savedEvent = await api.createEvent(newEvent);
      setEvents([...events, savedEvent]);
      setNewEvent({
        title: '',
        date: '',
        time: '',
        location: '',
        description: '',
        image: ''
      });
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    
    try {
      await api.deleteEvent(id);
      setEvents(events.filter(event => event.id !== id));
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Failed to delete event');
    }
  };

  return (
    <div className="manage-events">
      <h1>Manage Events</h1>
      
      <div className="events-container">
        <div className="add-event-form">
          <h2>Add New Event</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="title">Event Title</label>
              <input
                type="text"
                id="title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="time">Time</label>
                <input
                  type="time"
                  id="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">Event Type</label>
              <select
                id="type"
                value={newEvent.type}
                onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                required
              >
                <option value="upcoming">Upcoming Event</option>
                <option value="past">Past Event</option>
              </select>
            </div>

            <div className="form-group">
              <label>Event Image</label>
              <ImageUpload
                onImageSelect={(imageUrl) => setNewEvent({ ...newEvent, image: imageUrl })}
                previewUrl={newEvent.image}
                label="Upload Event Image"
              />
            </div>

            <button type="submit" className="submit-button">Add Event</button>
          </form>
        </div>

        <div className="events-list">
          <div className="events-filter">
            <h2>Upcoming Events</h2>
            <div className="events-grid">
              {events
                .filter(event => event.type === 'upcoming')
                .map((event) => (
                  <div key={event.id} className="event-card">
                    <img src={event.image} alt={event.title} />
                    <div className="event-details">
                      <h3>{event.title}</h3>
                      <p><strong>Date:</strong> {event.date}</p>
                      <p><strong>Time:</strong> {event.time}</p>
                      <p><strong>Location:</strong> {event.location}</p>
                      <p>{event.description}</p>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="delete-button"
                      >
                        Delete Event
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            <h2 className="mt-4">Past Events</h2>
            <div className="events-grid">
              {events
                .filter(event => event.type === 'past')
                .map((event) => (
                  <div key={event.id} className="event-card">
                    <img src={event.image} alt={event.title} />
                    <div className="event-details">
                      <h3>{event.title}</h3>
                      <p><strong>Date:</strong> {event.date}</p>
                      <p><strong>Time:</strong> {event.time}</p>
                      <p><strong>Location:</strong> {event.location}</p>
                      <p>{event.description}</p>
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="delete-button"
                      >
                        Delete Event
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;