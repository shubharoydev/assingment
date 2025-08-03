import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../axiosInstance';

function AdminDashboard() {
  const [applicants, setApplicants] = useState([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await api.get('/api/applicants');
        setApplicants(response.data.applicants);
        setCount(response.data.count);
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to fetch applicants');
        if (error.response?.status === 401 || error.response?.status === 403) {
          navigate('/login');
        }
      }
    };
    fetchApplicants();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await api.post('/api/logout');
      navigate('/login');
    } catch (error) {
      setError('Failed to log out');
    }
  };

  const handleSort = (field) => {
    const isAsc = sortField === field && sortOrder === 'asc';
    const newOrder = isAsc ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(newOrder);

    const sortedApplicants = [...applicants].sort((a, b) => {
      const valueA = a[field]?.toLowerCase() || '';
      const valueB = b[field]?.toLowerCase() || '';
      if (valueA < valueB) return newOrder === 'asc' ? -1 : 1;
      if (valueA > valueB) return newOrder === 'asc' ? 1 : -1;
      return 0;
    });
    setApplicants(sortedApplicants);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
            <button
              onClick={handleLogout}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Logout
            </button>
          </div>
          {error && (
            <p className="mb-6 text-center text-red-600 bg-red-50 p-3 rounded-lg">{error}</p>
          )}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Applicant Details</h2>
              <p className="text-gray-600">Total Applicants: {count}</p>
            </div>
            {applicants.length === 0 ? (
              <p className="text-gray-600 text-center">No applicants found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-indigo-100">
                      <th
                        className="border border-gray-300 p-3 text-left text-gray-700 font-medium cursor-pointer"
                        onClick={() => handleSort('name')}
                      >
                        Name {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th className="border border-gray-300 p-3 text-left text-gray-700 font-medium">
                        Email
                      </th>
                      <th className="border border-gray-300 p-3 text-left text-gray-700 font-medium">
                        Phone
                      </th>
                      <th
                        className="border border-gray-300 p-3 text-left text-gray-700 font-medium cursor-pointer"
                        onClick={() => handleSort('role')}
                      >
                        Role {sortField === 'role' && (sortOrder === 'asc' ? '↑' : '↓')}
                      </th>
                      <th className="border border-gray-300 p-3 text-left text-gray-700 font-medium">
                        Resume
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {applicants.map((applicant) => (
                      <tr key={applicant._id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="p-3">{applicant.name}</td>
                        <td className="p-3">{applicant.email}</td>
                        <td className="p-3">{applicant.phone}</td>
                        <td className="p-3">{applicant.role}</td>
                        <td className="p-3">
                          <a
                            href={applicant.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                          >
                            View Resume
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;