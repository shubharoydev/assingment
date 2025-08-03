import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../axiosInstance';

function Navbar() {
  const navigate = useNavigate();
  // Placeholder for authentication state (replace with actual auth logic)
  const isLoggedIn = false; // Example: Replace with auth context or token check

  const handleLogout = async () => {
    try {
      await api.post('/admin/logout');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Animation variants
  const navItemVariants = {
    hover: { scale: 1.05, color: '#c7d2fe', transition: { duration: 0.3 } },
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-xl font-bold tracking-tight">
          Basti Ki Pathshala
        </Link>
        <div className="flex items-center space-x-6">
          <motion.div variants={navItemVariants} whileHover="hover">
            <Link to="/apply" className="text-white text-lg font-medium">
              Apply
            </Link>
          </motion.div>
          <motion.div variants={navItemVariants} whileHover="hover">
            <Link to="/login" className="text-white text-lg font-medium">
              Admin
            </Link>
          </motion.div>
          {isLoggedIn && (
            <>
              <motion.div variants={navItemVariants} whileHover="hover">
                <Link to="/dashboard" className="text-white text-lg font-medium">
                  Dashboard
                </Link>
              </motion.div>
              <motion.button
                variants={navItemVariants}
                whileHover="hover"
                onClick={handleLogout}
                className="text-white text-lg font-medium"
              >
                Logout
              </motion.button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;