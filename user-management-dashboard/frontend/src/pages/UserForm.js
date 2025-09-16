import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function UserForm() {
  const [user, setUser] = useState({ name: '', email: '', phone: '', role: 'user' });
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setLoading(true);
      api.get(`/users/${id}`).then(res => {
        setUser(res.data.data || {});
      }).catch(err => {
        console.error(err);
        alert('Failed to load user');
      }).finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => setUser(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user.name || !user.email) return alert('Name and email required');
    try {
      if (id) {
        await api.put(`/users/${id}`, user);
        alert('User updated');
      } else {
        await api.post('/users', user);
        alert('User created');
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to save user');
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '20px auto' }}>
      <h2>{id ? 'Edit User' : 'Add User'}</h2>
      {loading ? <p>Loading...</p> : null}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Name</label><br />
          <input name="name" value={user.name} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label><br />
          <input name="email" value={user.email} onChange={handleChange} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Phone</label><br />
          <input name="phone" value={user.phone} onChange={handleChange} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Role</label><br />
          <select name="role" value={user.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <div>
          <button type="submit">{id ? 'Update' : 'Create'}</button>
          <button type="button" onClick={() => navigate('/')} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
