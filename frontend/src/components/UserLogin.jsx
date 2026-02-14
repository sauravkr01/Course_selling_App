import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function UserLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Please fill all fields');
      return;
    }
    try {
      await axios.get(`${API_URL}/users/purchasedCourses`, {
        headers: { username, password }
      });
      login('user', username, password);
      navigate('/user/courses');
    } catch (err) {
      setError(err.response?.status === 403 ? 'Invalid credentials' : 'Login failed');
    }
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h2 className="text-2xl font-bold mb-6">User Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col items-center">
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-400 px-4 py-2 mb-4 rounded w-72"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-400 px-4 py-2 mb-4 rounded w-72"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Don&apos;t have an account? <Link to="/user/signup" className="text-blue-600 hover:underline">Sign up</Link>
      </p>
    </div>
  );
}

export default UserLogin;
