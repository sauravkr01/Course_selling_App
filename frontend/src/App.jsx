import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminSignup from './components/AdminSignup.jsx';
import AdminLogin from './components/AdminLogin.jsx';
import CreateCourse from './components/CreateCourse.jsx';
import AdminCourses from './components/AdminCourses.jsx';
import UserSignup from './components/UserSignup.jsx';
import UserLogin from './components/UserLogin.jsx';
import BrowseCourses from './components/BrowseCourses.jsx';
import PurchasedCourses from './components/PurchasedCourses.jsx';

function Navbar() {
  return (
    <nav className="bg-slate-800 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">Course App</Link>
      <div className="flex gap-4">
        <Link to="/admin/login" className="hover:underline">Admin</Link>
        <Link to="/user/login" className="hover:underline">User</Link>
        <Link to="/user/courses" className="hover:underline">Browse</Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={
            <div className="p-8 text-center">
              <h1 className="text-3xl font-bold mb-4">Welcome to Course Selling App</h1>
              <p className="text-gray-600 mb-6">Sign up or log in as Admin or User to get started.</p>
              <div className="flex gap-4 justify-center">
                <Link to="/admin/login" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Admin Login</Link>
                <Link to="/user/login" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">User Login</Link>
                <Link to="/user/courses" className="bg-slate-600 text-white px-6 py-2 rounded hover:bg-slate-700">Browse Courses</Link>
              </div>
            </div>
          } />
          <Route path="/admin/signup" element={<AdminSignup />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/courses/create" element={<CreateCourse />} />
          <Route path="/admin/courses" element={<AdminCourses />} />
          <Route path="/user/signup" element={<UserSignup />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/courses" element={<BrowseCourses />} />
          <Route path="/user/purchased" element={<PurchasedCourses />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
