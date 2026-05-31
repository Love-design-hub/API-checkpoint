import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data);
      })
      .catch(error => {
        console.error("Error fetching data: ", error);
      });
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Maison Clients</h1>
        <p>Premium User Directory Management</p>
        <div className="header-line"></div>
      </header>

      <div className="user-grid">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <div className="card-accent"></div>
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
            <h3 className="user-name">{user.name}</h3>
            <p className="user-username">@{user.username}</p>
            
            <div className="user-details">
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <span className="detail-value">{user.email.toLowerCase()}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Company</span>
                <span className="detail-value">{user.company.name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Website</span>
                <span className="detail-value" style={{ color: '#3b82f6' }}>{user.website}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;