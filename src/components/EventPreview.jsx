import React, { useEffect, useState } from "react";
import "../styles/EventPreview.css";

function EventPreview() {
  // 🧠 Dummy event data (simulate database)
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Simulate fetching data from database / API
    const fetchEvents = () => {
      const dummyData = [
        {
          id: 1,
          title: "Tech Innovation Week 2025",
          date: "Nov 10, 2025",
          location: "Auditorium Hall - Main Campus",
          image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
          description:
            "A week-long event celebrating new innovations, research projects, and startup ideas by software engineering students.",
        },
        {
          id: 2,
          title: "CodeFest Hackathon",
          date: "Dec 1, 2025",
          location: "Computer Science Department Lab",
          image:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
          description:
            "A 24-hour coding competition where students build creative software solutions to real-world problems.",
        },
        {
          id: 3,
          title: "AI & Robotics Symposium",
          date: "Jan 20, 2026",
          location: "Innovation Center - Block C",
          image:
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
          description:
            "Industry experts and researchers share insights on Artificial Intelligence, Robotics, and Machine Learning trends.",
        },
      ];
      setEvents(dummyData);
    };

    fetchEvents();
  }, []);

  return (
    <section className="event-section">
      <h2 className="section-title">Upcoming Events</h2>

      <div className="event-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="event-img">
              <img src={event.image} alt={event.title} />
            </div>
            <div className="event-content">
              <h3>{event.title}</h3>
              <p className="event-date">{event.date}</p>
              <p className="event-location">{event.location}</p>
              <p className="event-description">{event.description}</p>
              <button className="read-more">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EventPreview;
