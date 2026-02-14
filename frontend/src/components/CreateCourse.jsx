import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function CreateCourse() {
  const [course, setCourse] = useState({
    title: '',
    description: '',
    imageLink: '',
    price: ''
  });
  const [error, setError] = useState('');
  const { getAuthHeaders, auth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (auth === null) return;
    if (!auth || auth.userType !== 'admin') {
      navigate('/admin/login');
    }
  }, [auth, navigate]);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const create = async (e) => {
    e.preventDefault();
    setError('');
    if (!auth || auth.userType !== 'admin') {
      navigate('/admin/login');
      return;
    }
    const payload = { ...course, price: Number(course.price) || 0 };
    try {
      const res = await axios.post(`${API_URL}/admin/courses`, payload, {
        headers: getAuthHeaders()
      });
      alert(res.data.message);
      setCourse({ title: '', description: '', imageLink: '', price: '' });
    } catch (err) {
      const msg = err.response?.data?.msg || err.message || 'Course creation failed';
      setError(msg);
      alert(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Course</h2>
      <input name="title" type="text" placeholder="Title"
        className="border px-4 py-2 w-full mb-3 rounded"
        onChange={handleChange} />
      <input name="description" type="text" placeholder="Description"
        className="border px-4 py-2 w-full mb-3 rounded"
        onChange={handleChange} />
      <input name="imageLink" type="text" placeholder="Image Link"
        className="border px-4 py-2 w-full mb-3 rounded"
        onChange={handleChange} />
      <input name="price" type="number" placeholder="Price"
        className="border px-4 py-2 w-full mb-3 rounded"
        onChange={handleChange} />
      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
      <button
        className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        onClick={create}>
        Create Course
      </button>
    </div>
  );
}

export default CreateCourse;
