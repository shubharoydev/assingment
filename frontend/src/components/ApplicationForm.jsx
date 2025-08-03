import { useState } from 'react';
import api from '../axiosInstance';

function ApplicantForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    experience: '',
    coverLetter: '',
    resume: '',
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const roles = ['Intern', 'Volunteer', 'Teacher', 'Coordinator'];
  const experienceLevels = ['Beginner', 'Intermediate', 'Advanced'];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)) newErrors.email = 'Valid email is required';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Valid 10-digit phone number is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (!formData.experience) newErrors.experience = 'Experience level is required';
    if (!formData.resume.match(/^https?:\/\/[^\s$.?#].[^\s]*$/)) newErrors.resume = 'Valid URL is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      const response = await api.post('/api/applicants', formData);
      setMessage(response.data.message);
      setFormData({ name: '', email: '', phone: '', role: '', experience: '', coverLetter: '', resume: '' });
      setErrors({});
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to submit application');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Join Our Mission</h1>
          {message && <p className="mb-6 text-center text-green-600">{message}</p>}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-md">
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.role ? 'border-red-500' : 'border-gray-300'}`}
                required
              >
                <option value="">Select a role</option>
                {roles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              {errors.role && <p className="mt-1 text-sm text-red-500">{errors.role}</p>}
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Experience Level</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.experience ? 'border-red-500' : 'border-gray-300'}`}
                required
              >
                <option value="">Select experience level</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              {errors.experience && <p className="mt-1 text-sm text-red-500">{errors.experience}</p>}
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Cover Letter</label>
              <textarea
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 border-gray-300"
                rows="4"
              />
            </div>
            <div className="mb-5">
              <label className="block text-gray-700 font-medium mb-1">Resume URL</label>
              <input
                type="url"
                name="resume"
                value={formData.resume}
                onChange={handleChange}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${errors.resume ? 'border-red-500' : 'border-gray-300'}`}
                required
              />
              {errors.resume && <p className="mt-1 text-sm text-red-500">{errors.resume}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplicantForm;