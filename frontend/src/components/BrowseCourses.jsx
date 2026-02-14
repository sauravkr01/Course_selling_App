import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function BrowseCourses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const { getAuthHeaders, auth } = useAuth();

  useEffect(() => {
    axios.get(`${API_URL}/users/courses`)
      .then((res) => setCourses(res.data.courses || []))
      .catch(() => setError('Failed to load courses'));
  }, []);

  const purchase = async (courseId) => {
    if (!auth || auth.userType !== 'user') {
      alert('Please log in as a user to purchase courses');
      return;
    }
    try {
      const res = await axios.post(
        `${API_URL}/users/courses/${courseId}`,
        {},
        { headers: getAuthHeaders() }
      );
      alert(res.data.message);
    } catch (err) {
      const msg = err.response?.data?.msg || err.message || 'Purchase failed';
      alert(msg);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Available Courses</h2>
      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {courses.map((course) => (
          <div key={course._id} className="border p-4 rounded shadow hover:shadow-lg">
            {course.imageLink && (
              <img src={course.imageLink} alt={course.title} className="w-full h-40 object-cover mb-2" />
            )}
            <h3 className="font-bold text-lg">{course.title}</h3>
            <p className="text-sm mb-2">{course.description}</p>
            <p className="font-semibold mb-2">₹ {course.price}</p>
            <button
              className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
              onClick={() => purchase(course._id)}>Purchase</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseCourses;
