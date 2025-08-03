import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ApplicantForm from './components/ApplicationForm';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import AdminSignup from './components/AdminSignup';
import Navbar from './components/Navbrar';
import Home from './components/Home';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<ApplicantForm />} />
          <Route path="/signup" element={<AdminSignup />} />
          <Route path="/login" element={<AdminLogin />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;