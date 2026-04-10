import React, { useState } from 'react';
import LocalUserList from './LocalUserList';
import UserList from './UserList';
import FakePostList from './FakePostList';

const Dashboard = () => {
  const [activeComponent, setActiveComponent] = useState('home');

  const renderComponent = () => {
    switch (activeComponent) {
      case 'local-users':
        return <LocalUserList />;
      case 'api-users':
        return <UserList />;
      case 'fake-posts':
        return <FakePostList />;
      case 'home':
      default:
        return <HomePage setActiveComponent={setActiveComponent} />;
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-logo">React API Integration</h1>
          <ul className="nav-menu">
            <li className="nav-item">
              <button
                className={`nav-link ${activeComponent === 'home' ? 'active' : ''}`}
                onClick={() => setActiveComponent('home')}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeComponent === 'local-users' ? 'active' : ''}`}
                onClick={() => setActiveComponent('local-users')}
              >
                Local Users
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeComponent === 'api-users' ? 'active' : ''}`}
                onClick={() => setActiveComponent('api-users')}
              >
                Users API
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link ${activeComponent === 'fake-posts' ? 'active' : ''}`}
                onClick={() => setActiveComponent('fake-posts')}
              >
                Fake API Posts
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        {renderComponent()}
      </main>

      <footer className="footer">
        <p>&copy; 2026 React API Integration - FSAD Skill 11</p>
      </footer>
    </div>
  );
};

const HomePage = ({ setActiveComponent }) => {
  return (
    <div className="component-container home-page">
      <h1>Welcome to React API Integration</h1>
      <p className="welcome-text">
        This application demonstrates how to fetch and display data from different sources using React.
      </p>

      <div className="features-grid">
        <div className="feature-card">
          <h3>📁 Local JSON</h3>
          <p>
            Fetch user data from a local JSON file stored in the public folder using the Fetch API.
          </p>
          <button
            className="card-button"
            onClick={() => setActiveComponent('local-users')}
          >
            View Local Users
          </button>
        </div>

        <div className="feature-card">
          <h3>🌐 Public API</h3>
          <p>
            Retrieve user information from JSONPlaceholder, a free fake online REST API.
          </p>
          <button
            className="card-button"
            onClick={() => setActiveComponent('api-users')}
          >
            View API Users
          </button>
        </div>

        <div className="feature-card">
          <h3>🎨 Fake Store API</h3>
          <p>
            Fetch posts from DummyJSON API using Axios with filtering and refresh capabilities.
          </p>
          <button
            className="card-button"
            onClick={() => setActiveComponent('fake-posts')}
          >
            View Posts
          </button>
        </div>
      </div>

      <section className="info-section">
        <h2>Key Concepts Used</h2>
        <ul className="concepts-list">
          <li><strong>useState Hook:</strong> Manage component state for data, loading, and errors</li>
          <li><strong>useEffect Hook:</strong> Fetch data when component mounts</li>
          <li><strong>Fetch API:</strong> Load data from local JSON and public APIs</li>
          <li><strong>Axios:</strong> Alternative HTTP client for API requests</li>
          <li><strong>Error Handling:</strong> Graceful error messages and loading states</li>
          <li><strong>Filtering:</strong> Dynamic filtering of fetched data</li>
        </ul>
      </section>
    </div>
  );
};

export default Dashboard;
