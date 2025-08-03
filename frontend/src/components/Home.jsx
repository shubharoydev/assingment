import { Link } from 'react-router-dom';
import { motion } from 'framer-motion'; // For animations

function Home() {
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
      >
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 tracking-tight">
            <span className="block">Empowering Education at</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Basti Ki Pathshala
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 sm:text-xl md:mt-6">
            Transform lives through education. Join our mission as an intern or volunteer to shape the future.
          </p>
          <div className="mt-8 max-w-md mx-auto sm:flex sm:justify-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Apply Now
            </Link>
            <Link
              to="/login"
              className="mt-4 sm:mt-0 inline-flex items-center justify-center px-6 py-3 rounded-lg text-lg font-semibold text-indigo-600 bg-white border border-indigo-200 hover:bg-indigo-50 transition-all duration-300 shadow-sm"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeIn}
            viewport={{ once: true }}
          >
            <h2 className="text-base font-semibold text-indigo-600 tracking-wide uppercase">Our Impact</h2>
            <p className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
              Join Our Mission
            </p>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
              Be part of a community dedicated to educational empowerment and social change.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-12">
            {/* Internship Card */}
            <motion.div 
              className="relative p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-indigo-600 text-white mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Internship Program</h3>
              <p className="mt-3 text-base text-gray-600">
                Gain hands-on experience in education and community development while making a tangible impact.
              </p>
              <Link to="/apply" className="mt-4 inline-block text-indigo-600 font-medium hover:text-indigo-800">
                Apply now <span aria-hidden="true">→</span>
              </Link>
            </motion.div>

            {/* Volunteer Card */}
            <motion.div 
              className="relative p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-indigo-600 text-white mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Volunteer</h3>
              <p className="mt-3 text-base text-gray-600">
                Contribute your time and skills to empower communities through education, no matter how much time you can give.
              </p>
              <Link to="/apply" className="mt-4 inline-block text-indigo-600 font-medium hover:text-indigo-800">
                Join us <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            whileInView="visible"
            variants={fadeIn}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What Our Volunteers Say</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              Hear from those who’ve made a difference with us.
            </p>
          </motion.div>
          <motion.div 
            className="mt-10 max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm"
            initial="hidden"
            whileInView="visible"
            variants={fadeIn}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-600 italic">
              "Volunteering with Basti Ki Pathshala was a life-changing experience. I grew as a person while helping kids unlock their potential."
            </p>
            <p className="mt-4 text-base font-semibold text-gray-900">— Priya Sharma, Volunteer</p>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600">
        <motion.div 
          className="max-w-7xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Make a Difference?
          </h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join our community and help shape a brighter future today.
          </p>
          <Link
            to="/apply"
            className="mt-8 inline-flex items-center justify-center px-6 py-3 rounded-lg text-lg font-semibold text-indigo-600 bg-white hover:bg-indigo-50 transition-all duration-300 shadow-lg"
          >
            Apply Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;