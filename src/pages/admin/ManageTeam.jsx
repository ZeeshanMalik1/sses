import React, { useState } from 'react';
import './ManageTeam.css';

const ManageTeam = () => {
  const [team, setTeam] = useState([]);
  const [newMember, setNewMember] = useState({
    name: '',
    position: '',
    bio: '',
    image: '',
    socialLinks: {
      linkedin: '',
      twitter: '',
      github: ''
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement API call to save team member
    setTeam([...team, { ...newMember, id: Date.now() }]);
    setNewMember({
      name: '',
      position: '',
      bio: '',
      image: '',
      socialLinks: {
        linkedin: '',
        twitter: '',
        github: ''
      }
    });
  };

  const handleDelete = (id) => {
    // TODO: Implement API call to delete team member
    setTeam(team.filter(member => member.id !== id));
  };

  return (
    <div className="manage-team">
      <h1>Manage Team</h1>
      
      <div className="team-container">
        <div className="add-member-form">
          <h2>Add Team Member</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">Position</label>
              <input
                type="text"
                id="position"
                value={newMember.position}
                onChange={(e) => setNewMember({ ...newMember, position: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                value={newMember.bio}
                onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="image">Profile Image URL</label>
              <input
                type="url"
                id="image"
                value={newMember.image}
                onChange={(e) => setNewMember({ ...newMember, image: e.target.value })}
                required
              />
            </div>

            <div className="social-links">
              <h3>Social Links</h3>
              <div className="form-group">
                <label htmlFor="linkedin">LinkedIn</label>
                <input
                  type="url"
                  id="linkedin"
                  value={newMember.socialLinks.linkedin}
                  onChange={(e) => setNewMember({
                    ...newMember,
                    socialLinks: { ...newMember.socialLinks, linkedin: e.target.value }
                  })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="twitter">Twitter</label>
                <input
                  type="url"
                  id="twitter"
                  value={newMember.socialLinks.twitter}
                  onChange={(e) => setNewMember({
                    ...newMember,
                    socialLinks: { ...newMember.socialLinks, twitter: e.target.value }
                  })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="github">GitHub</label>
                <input
                  type="url"
                  id="github"
                  value={newMember.socialLinks.github}
                  onChange={(e) => setNewMember({
                    ...newMember,
                    socialLinks: { ...newMember.socialLinks, github: e.target.value }
                  })}
                />
              </div>
            </div>

            <button type="submit" className="submit-button">Add Team Member</button>
          </form>
        </div>

        <div className="team-list">
          <h2>Current Team Members</h2>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.id} className="member-card">
                <img src={member.image} alt={member.name} />
                <div className="member-details">
                  <h3>{member.name}</h3>
                  <p className="position">{member.position}</p>
                  <p className="bio">{member.bio}</p>
                  <div className="social-links">
                    {member.socialLinks.linkedin && (
                      <a href={member.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    )}
                    {member.socialLinks.twitter && (
                      <a href={member.socialLinks.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
                    )}
                    {member.socialLinks.github && (
                      <a href={member.socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="delete-button"
                  >
                    Remove Member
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

export default ManageTeam;