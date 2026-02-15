import { useState, useEffect } from 'react';
import './AdminDashboard.css';

const AdminDashboard = ({ token }) => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [contents, setContents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    else fetchContents();
  }, [activeTab]);

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchContents = async () => {
    try {
      const res = await fetch(`${API_URL}/contents`);
      const data = await res.json();
      setContents(data);
    } catch (error) {
      console.error('Error fetching contents:', error);
    }
  };

  const handleDelete = async (id, type) => {
    if (!confirm('Are you sure?')) return;
    
    try {
      await fetch(`${API_URL}/${type}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      type === 'users' ? fetchUsers() : fetchContents();
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = activeTab === 'users' ? 'users' : 'contents';
    const method = editingItem ? 'PUT' : 'POST';
    const url = editingItem ? `${API_URL}/${endpoint}/${editingItem.id}` : `${API_URL}/${endpoint}`;

    try {
      await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      setShowForm(false);
      setEditingItem(null);
      setFormData({});
      activeTab === 'users' ? fetchUsers() : fetchContents();
    } catch (error) {
      console.error('Error saving:', error);
    }
  };

  const openForm = (item = null) => {
    setEditingItem(item);
    setFormData(item || {});
    setShowForm(true);
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <div className="tabs">
          <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>Users</button>
          <button className={activeTab === 'contents' ? 'active' : ''} onClick={() => setActiveTab('contents')}>Contents</button>
        </div>
      </div>

      <button className="add-btn" onClick={() => openForm()}>+ Add New</button>

      {activeTab === 'users' ? (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`status-badge role-${user.role.toLowerCase()}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <button onClick={() => openForm(user)}>Edit</button>
                  <button onClick={() => handleDelete(user.id, 'users')}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contents.map(content => (
              <tr key={content.id}>
                <td>{content.id}</td>
                <td>{content.title}</td>
                <td>{content.author}</td>
                <td>
                  <span className={`status-badge status-${content.status.toLowerCase()}`}>
                    {content.status}
                  </span>
                </td>
                <td>{new Date(content.created_at).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => openForm(content)}>Edit</button>
                  <button onClick={() => handleDelete(content.id, 'contents')}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showForm && (
        <div className="modal">
          <form className="admin-form" onSubmit={handleSubmit}>
            <h2>{editingItem ? 'Edit' : 'Add'} {activeTab === 'users' ? 'User' : 'Content'}</h2>
            
            {activeTab === 'users' ? (
              <>
                <input
                  type="text"
                  placeholder="Username"
                  value={formData.username || ''}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
                {!editingItem && (
                  <input
                    type="password"
                    placeholder="Password"
                    value={formData.password || ''}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    required
                  />
                )}
                <select
                  value={formData.role || 'user'}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Title"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
                <textarea
                  placeholder="Content"
                  value={formData.content || ''}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  required
                />
                <select
                  value={formData.status || 'draft'}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </>
            )}
            
            <div className="form-actions">
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
