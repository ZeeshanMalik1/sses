import React, { useState, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { useAuth } from '../contexts/UserAuthContext';
import '../styles/Events.css';

const Events = () => {
  const { user } = useAuth();
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/events');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      setError('Failed to load events. Please try again later.');
      console.error('Error fetching events:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteEvent = async (eventId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/events/${eventId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // This is important for cookies/session
      });

      if (!response.ok) {
        throw new Error('Failed to delete event');
      }

      // Remove the event from the local state
      setEvents(events.filter(event => event._id !== eventId));
    } catch (error) {
      setError('Failed to delete event. Please try again later.');
      console.error('Error deleting event:', error);
    }
  };

  const today = new Date();

  const upcomingEvents = events.filter(
    (event) => new Date(event.date) >= today
  );
  const pastEvents = events.filter(
    (event) => new Date(event.date) < today
  );

  const filterEvents = (eventList) =>
    eventList.filter((event) =>
      [event.title, event.location, event.description].some((field) =>
        field.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

  return (
    <main className="events-page page-container">
      <section className="event-section">
        <h2 className="section-title">Our Events</h2>
          <p className='eventSlogan'>Where moments are made</p>
        {/* 🔍 Search Section */}
        <div className="event-search-container">
          <button
            className="search-icon-btn"
            onClick={() => setSearchVisible((prev) => !prev)}
          >
            <FaSearch />
          </button>

          <div
            className={`search-bar-wrapper ${
              searchVisible ? 'visible' : ''
            }`}
          >
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus={searchVisible}
            />
          </div>
        </div>

        {/* 🟢 Upcoming Events */}
        <div className="event-group">
          <h3 className="group-title">Upcoming Events</h3>
          <div className="event-grid">
            {filterEvents(upcomingEvents).length > 0 ? (
              filterEvents(upcomingEvents).map((event) => (
                <div key={event._id} className="event-card">
                  <div className="event-img">
                    <img src={event.image} alt={event.title} />
                  </div>
                  <div className="event-content">
                    <h3>{event.title}</h3>
                    <p className="event-date">{new Date(event.date).toLocaleDateString()}</p>
                    <p className="event-location">{event.location}</p>
                    <p className="event-description">{event.description}</p>
                    <div className="event-actions">
                      <button className="read-more">Read More</button>
                      {user?.isAdmin && (
                        <button 
                          className="delete-event" 
                          onClick={() => deleteEvent(event._id)}
                        >
                          Delete Event
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">No upcoming events found.</p>
            )}
          </div>
        </div>

        {/* 🔵 Past Events */}
        <div className="event-group">
          <h3 className="group-title">Past Events</h3>
          <div className="event-grid">
            {filterEvents(pastEvents).length > 0 ? (
              filterEvents(pastEvents).map((event) => (
                <div key={event._id} className="event-card">
                  <div className="event-img">
                    <img src={event.image} alt={event.title} />
                  </div>
                  <div className="event-content">
                    <h3>{event.title}</h3>
                    <p className="event-date">{new Date(event.date).toLocaleDateString()}</p>
                    <p className="event-location">{event.location}</p>
                    <p className="event-description">{event.description}</p>
                    <div className="event-actions">
                      <button className="read-more">Read More</button>
                      {user?.isAdmin && (
                        <button 
                          className="delete-event" 
                          onClick={() => deleteEvent(event._id)}
                        >
                          Delete Event
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">No past events found.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Events;
