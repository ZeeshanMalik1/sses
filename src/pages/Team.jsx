import React from 'react';
import { team } from '../data/siteData';
import '../styles/Team.css';

const Team = () => {
  return (
    <main className="team-page page-container">
      <section className="team-section">
        <h2 className="section-title">Our Team</h2>
        <p className="teamSlogan">The people powering SESS behind the scenes.</p>
          <h2 className="section-title">Wings</h2>
        <div className="team-grid">
          {team.map(member => (
            <div className="team-card" key={member.id}>
              <div className="member-image">
                <img src={member.photo} alt={member.name} />
                <div className="member-overlay">
                  <div className="member-bio">{member.bio}</div>
                </div>
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Team;
