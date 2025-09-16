import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ padding: 16, background: '#111827', color: 'white' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 18 }}>User Management</h1>
        <nav>
          <Link to="/" style={{ color: 'white', marginRight: 12 }}>Users</Link>
          <Link to="/add-user" style={{ color: 'white' }}>Add User</Link>
        </nav>
      </div>
    </header>
  );
}
