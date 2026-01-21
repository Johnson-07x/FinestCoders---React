// src/pages/HomePage.js
import React from 'react';
import { useAuth } from '../context/Authcontext';
import { ROLES } from '../constants/roles';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <h1>Welcome to the Home Page</h1>

      {/* Content for Everyone */}
      <section>
        <h3>General Content</h3>
        <p>This is visible to all logged-in users.</p>
      </section>

      {/* Admin-Only Access */}
      {user.role === ROLES.ADMIN && (
        <section className="admin-panel">
          <h3>Admin Dashboard</h3>
          <p>Admin content here...</p>
        </section>
      )}

      {/* Normal User Access */}
      {user.role === ROLES.USER && (
        <section className="user-panel">
          <h3>User Features</h3>
          <p>User content here...</p>
        </section>
      )}
    </div>
  );
};

export default HomePage;
