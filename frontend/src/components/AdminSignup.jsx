import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config';

function AdminSignup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Please fill all fields');
      return;
    }
    try {
      const res = await axios.post(`${API_URL}/admin/signup`, { username, password });
      alert(res.data.message);
      setUsername('');
      setPassword('');
    } catch (err) {
      const msg = err.response?.data?.msg || err.message || 'Signup failed';
      setError(msg);
      alert(msg);
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h2 className="text-2xl font-bold mb-6">Admin Signup</h2>
      <input type="text" placeholder="Username"
        className="border border-gray-400 px-4 py-2 mb-4 rounded w-72"
        onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password"
        className="border border-gray-400 px-4 py-2 mb-4 rounded w-72"
        onChange={e => setPassword(e.target.value)} />
      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
      <button
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default AdminSignup;
