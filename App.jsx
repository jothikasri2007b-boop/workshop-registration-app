import React, { useState } from 'react';
import './App.css';

function App() {
  // States to handle form data, participants list, and alert messages
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    workshop: 'Web Development'
  });
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Form Submission Logic
  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Basic validation
    if (!formData.fullName.trim() || !formData.email.trim()) {
      setMessage({ text: 'Please fill in all fields.', type: 'error' });
      return;
    }

    // 2. Prevent Duplicate Entries (Checking if email already exists)
    const isDuplicate = participants.some(
      (p) => p.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (isDuplicate) {
      setMessage({ text: 'This email is already registered for a workshop!', type: 'error' });
      return;
    }

    // 3. Add to Participant List & Show Confirmation Message
    const newParticipant = {
      id: Date.now(),
      ...formData
    };

    setParticipants([...participants, newParticipant]);
    setMessage({ text: `Successfully registered for ${formData.workshop}!`, type: 'success' });

    // Reset Form fields
    setFormData({ fullName: '', email: '', workshop: 'Web Development' });
  };

  return (
    <div className="container">
      <h1>Workshop Registration & Confirmation</h1>

      {/* Confirmation Alerts */}
      {message.text && (
        <div className={`alert ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Registration Form */}
      <div className="card">
        <h2>Register Here</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name:</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email Address:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Select Workshop:</label>
            <select name="workshop" value={formData.workshop} onChange={handleInputChange}>
              <option value="Web Development">Web Development</option>
              <option value="Data Science & AI">Data Science & AI</option>
              <option value="Cyber Security">Cyber Security</option>
            </select>
          </div>

          <button type="submit" className="btn-submit">Register Now</button>
        </form>
      </div>

      {/* Participant List Table */}
      <div className="card list-section">
        <h2>Registered Participants ({participants.length})</h2>
        {participants.length === 0 ? (
          <p className="no-data">No registrations yet. Be the first!</p>
        ) : (
          <table className="participant-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Workshop</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((person) => (
                <tr key={person.id}>
                  <td>{person.fullName}</td>
                  <td>{person.email}</td>
                  <td><span className="badge">{person.workshop}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;