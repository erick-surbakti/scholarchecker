import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function BrowsePage({ onBack, onCheckEligibility }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    country: '',
    degree: '',
    funding: '',
    field: ''
  });
  const [selectedScholarship, setSelectedScholarship] = useState(null);

  // Mock scholarship data
  const allScholarships = [
    {
      id: '1',
      title: 'Global Excellence Scholarship',
      provider: 'World University Fund',
      amount: '$50,000',
      country: 'USA',
      degree: 'bachelor',
      field: 'Engineering',
      deadline: '2024-06-30',
      description: 'For outstanding students pursuing engineering degrees',
      requirements: ['GPA: 3.5+', 'IELTS: 6.5+', 'Essay required'],
      image: '🎓'
    },
    {
      id: '2',
      title: 'European Masters Grant',
      provider: 'EU Education',
      amount: '€30,000',
      country: 'Germany',
      degree: 'master',
      field: 'Business',
      deadline: '2024-07-15',
      description: 'Master\'s scholarship for business and management studies',
      requirements: ['Bachelor\'s degree', 'IELTS: 7.0+', 'Work experience'],
      image: '🏛️'
    },
    {
      id: '3',
      title: 'African Future Leaders',
      provider: 'Global Aid Fund',
      amount: '$25,000',
      country: 'South Africa',
      degree: 'bachelor',
      field: 'Medicine',
      deadline: '2024-08-01',
      description: 'Support for African students in medical fields',
      requirements: ['GPA: 3.8+', 'Leadership experience', 'Essay'],
      image: '🌍'
    },
    {
      id: '4',
      title: 'Asian Tech Pioneers',
      provider: 'Tech Foundation',
      amount: '₹20 Lakhs',
      country: 'India',
      degree: 'master',
      field: 'Engineering',
      deadline: '2024-06-15',
      description: 'For tech innovators and computer science students',
      requirements: ['GPA: 3.6+', 'Portfolio required', 'Interview'],
      image: '💻'
    },
    {
      id: '5',
      title: 'Commonwealth Scholars',
      provider: 'Commonwealth Foundation',
      amount: '£25,000',
      country: 'UK',
      degree: 'master',
      field: 'Law',
      deadline: '2024-09-01',
      description: 'Masters scholarships for law students from Commonwealth nations',
      requirements: ['GPA: 3.7+', 'IELTS: 7.5+', 'Personal statement'],
      image: '⚖️'
    },
    {
      id: '6',
      title: 'STEM Excellence Award',
      provider: 'Science & Tech Council',
      amount: '$40,000',
      country: 'Canada',
      degree: 'bachelor',
      field: 'Engineering',
      deadline: '2024-07-30',
      description: 'Supporting the next generation of scientists and engineers',
      requirements: ['GPA: 3.5+', 'Math/Science focus', 'Community service'],
      image: '🔬'
    }
  ];

  const filteredScholarships = allScholarships.filter(scholarship => {
    const matchesSearch = scholarship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scholarship.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scholarship.field.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCountry = !filters.country || scholarship.country === filters.country;
    const matchesDegree = !filters.degree || scholarship.degree === filters.degree;
    const matchesField = !filters.field || scholarship.field === filters.field;

    return matchesSearch && matchesCountry && matchesDegree && matchesField;
  });

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <span className="text-2xl">←</span>
              <span className="font-semibold">Back</span>
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-blue-600 rounded-lg"></div>
              <span className="text-2xl font-bold text-gray-900">ScholarHub</span>
            </motion.div>
            <div className="w-24" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Scholarships</h1>
          <p className="text-gray-600">Found {filteredScholarships.length} scholarships matching your criteria</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
              <h2 className="font-bold text-gray-900 mb-4">Filters</h2>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Search</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Scholarship name..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Country</label>
                  <select
                    value={filters.country}
                    onChange={(e) => handleFilterChange('country', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All Countries</option>
                    <option value="USA">USA</option>
                    <option value="Germany">Germany</option>
                    <option value="South Africa">South Africa</option>
                    <option value="India">India</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>

                {/* Degree */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Degree Level</label>
                  <select
                    value={filters.degree}
                    onChange={(e) => handleFilterChange('degree', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All Levels</option>
                    <option value="bachelor">Bachelor's</option>
                    <option value="master">Master's</option>
                    <option value="phd">PhD</option>
                  </select>
                </div>

                {/* Field */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Field of Study</label>
                  <select
                    value={filters.field}
                    onChange={(e) => handleFilterChange('field', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All Fields</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Business">Business</option>
                    <option value="Medicine">Medicine</option>
                    <option value="Law">Law</option>
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSearchQuery('');
                    setFilters({ country: '', degree: '', funding: '', field: '' });
                  }}
                  className="w-full py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors"
                >
                  Clear Filters
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Scholarships List */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="space-y-4">
              <AnimatePresence>
                {filteredScholarships.length > 0 ? (
                  filteredScholarships.map((scholarship, i) => (
                    <motion.div
                      key={scholarship.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedScholarship(scholarship)}
                      className="bg-white border border-gray-200 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all"
                    >
                      <div className="flex gap-6">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex-shrink-0"></div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{scholarship.title}</h3>
                          <p className="text-sm text-gray-600 mb-4">{scholarship.provider}</p>
                          <div className="flex flex-wrap gap-4 mb-4">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-blue-600">{scholarship.amount}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-900">{scholarship.country}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-900">{scholarship.field}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-red-600 font-medium">Deadline: {scholarship.deadline}</span>
                            </div>
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onCheckEligibility();
                          }}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors self-center whitespace-nowrap"
                        >
                          Check Match
                        </motion.button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <p className="text-2xl text-gray-500 mb-2">No scholarships found</p>
                    <p className="text-gray-400">Try adjusting your filters</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scholarship Detail Modal */}
      <AnimatePresence>
        {selectedScholarship && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedScholarship(null)}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-96 overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg mb-4"></div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedScholarship.title}</h2>
                    <p className="text-lg text-gray-600">{selectedScholarship.provider}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setSelectedScholarship(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </motion.button>
                </div>

                <p className="text-gray-700 mb-6">{selectedScholarship.description}</p>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Key Details</h3>
                    <ul className="space-y-2 text-sm">
                      <li><span className="font-medium">Funding:</span> {selectedScholarship.amount}</li>
                      <li><span className="font-medium">Country:</span> {selectedScholarship.country}</li>
                      <li><span className="font-medium">Degree:</span> {selectedScholarship.degree}</li>
                      <li><span className="font-medium">Field:</span> {selectedScholarship.field}</li>
                      <li><span className="font-medium">Deadline:</span> {selectedScholarship.deadline}</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-3">Requirements</h3>
                    <ul className="space-y-2 text-sm">
                      {selectedScholarship.requirements.map((req, i) => (
                        <li key={i}>✓ {req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedScholarship(null);
                    onCheckEligibility();
                  }}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-colors"
                >
                  Check My Eligibility
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default BrowsePage;