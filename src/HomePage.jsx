import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchScholarshipsFromGroq } from './services/groqService';

function HomePage({ onBrowse, onCheck }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadScholarships = async () => {
      setLoading(true);
      const data = await fetchScholarshipsFromGroq();
      setScholarships(data.slice(0, 4));
      setLoading(false);
    };
    loadScholarships();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLoading(true);
      const data = await fetchScholarshipsFromGroq(searchQuery);
      setScholarships(data);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg"></div>
              <span className="text-2xl font-bold text-gray-900">ScholarHub</span>
            </div>
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBrowse}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Browse Scholarships
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onCheck}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Check Eligibility
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Find Your Perfect Scholarship
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Discover opportunities worldwide to fund your education. Simple, fast, and free.
            </p>
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-4">
              <input
                type="text"
                placeholder="Search scholarships, countries, or fields..."
                className="flex-1 px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-shadow shadow-lg"
              >
                Search
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Featured Scholarships */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Scholarships</h2>
          <p className="text-gray-600">Popular opportunities available now</p>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-100 rounded-xl h-80 animate-pulse"></div>
            ))}
          </div>
        ) : scholarships.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scholarships.map((scholarship, i) => (
              <motion.div
                key={scholarship.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                onClick={onBrowse}
              >
                <div className="bg-gradient-to-r from-blue-50 to-gray-50 h-20 border-b border-gray-200"></div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-sm">{scholarship.title}</h3>
                  <p className="text-xs text-gray-600 mb-4">{scholarship.provider}</p>
                  <div className="space-y-2 mb-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Funding</span>
                      <span className="font-bold text-blue-600">{scholarship.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Country</span>
                      <span className="font-medium text-gray-900">{scholarship.country}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Field</span>
                      <span className="font-medium text-gray-900">{scholarship.field}</span>
                    </div>
                  </div>
                  <p className="text-xs text-red-600 font-medium">Deadline: {scholarship.deadline}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No scholarships found. Try adjusting your search.</p>
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">How ScholarHub Works</h2>
            <p className="text-gray-600">Simple steps to find and apply for scholarships</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '1',
                title: 'Search & Discover',
                desc: 'Browse thousands of scholarships from around the world'
              },
              {
                number: '2',
                title: 'Check Eligibility',
                desc: 'See how well you match each scholarship requirement'
              },
              {
                number: '3',
                title: 'Apply',
                desc: 'Get application details and submit your profile'
              }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { number: '50,000+', label: 'Scholarships Available' },
            { number: '180+', label: 'Countries Covered' },
            { number: '1M+', label: 'Students Helped' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
            <span className="text-xl font-bold text-white">ScholarHub</span>
          </div>
          <p className="text-sm">Helping millions of students find their path to education through scholarships.</p>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm">
            <p>© 2024 ScholarHub. Empowering education worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;