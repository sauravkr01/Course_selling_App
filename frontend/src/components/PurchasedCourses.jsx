import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function PurchasedCourses() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState('');
  const { getAuthHeaders, auth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth || auth.userType !== 'user') {
      navigate('/user/login');
      return;
    }
    axios.get(`${API_URL}/users/purchasedCourses`, { headers: getAuthHeaders() })
      .then((res) => setCourses(res.data.courses || []))
      .catch((err) => {
        if (err.response?.status === 403) navigate('/user/login');
        else setError('Failed to load purchased courses');
      });
  }, [auth?.userType]);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Purchased Courses</h2>
      {error && <p className="text-red-600 text-center mb-4">{error}</p>}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {courses.map((course) => (
          <div key={course._id} className="border p-4 rounded shadow hover:shadow-lg">
            {course.imageLink && (
              <img src={course.imageLink} alt={course.title} className="w-full h-40 object-cover mb-2" />
            )}
            <h3 className="font-bold text-lg">{course.title}</h3>
            <p className="text-sm mb-2">{course.description}</p>
            <p className="font-semibold">₹ {course.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PurchasedCourses;
