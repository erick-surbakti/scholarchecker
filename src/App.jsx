import { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import HomePage from './HomePage';
import BrowsePage from './BrowsePage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({
    scholarship_id: '',
    gpa: '',
    ielts_score: '',
    major: '',
    country: '',
    degree_level: '',
    age: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [step, setStep] = useState(1);

  if (currentPage === 'home') {
    return <HomePage onBrowse={() => setCurrentPage('browse')} onCheck={() => setCurrentPage('checker')} />;
  }

  if (currentPage === 'browse') {
    return <BrowsePage onBack={() => setCurrentPage('home')} onCheckEligibility={() => setCurrentPage('checker')} />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post('http://localhost:8080/api/v1/eligibility/check', {
        ...formData,
        gpa: parseFloat(formData.gpa),
        ielts_score: parseFloat(formData.ielts_score),
        age: parseInt(formData.age)
      });
      setResult(response.data.data);
      if (response.data.data.is_eligible) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min="15"
                  max="100"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="e.g., 22"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="e.g., India"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Major/Field of Study</label>
              <input
                type="text"
                name="major"
                value={formData.major}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="e.g., Computer Science"
              />
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">GPA (0-4.0)</label>
                <input
                  type="number"
                  name="gpa"
                  value={formData.gpa}
                  onChange={handleChange}
                  required
                  min="0"
                  max="4"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="3.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">IELTS Score (0-9) - Optional</label>
                <input
                  type="number"
                  name="ielts_score"
                  value={formData.ielts_score}
                  onChange={handleChange}
                  min="0"
                  max="9"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="7.0"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Degree Level</label>
              <select
                name="degree_level"
                value={formData.degree_level}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="">Select degree level</option>
                <option value="bachelor">Bachelor's</option>
                <option value="master">Master's</option>
                <option value="phd">PhD</option>
              </select>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Scholarship UUID</label>
              <input
                type="text"
                name="scholarship_id"
                value={formData.scholarship_id}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="550e8400-e29b-41d4-a716-446655440000"
              />
              <p className="text-xs text-gray-500 mt-2">Paste the scholarship UUID to check your eligibility</p>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {showConfetti && <Confetti />}
      
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => {
                setCurrentPage('home');
                setStep(1);
                setResult(null);
                setError('');
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <span className="text-2xl">←</span>
              <span className="font-semibold">Back</span>
            </motion.button>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-xl"></span>
              </div>
              <span className="text-2xl font-bold text-gray-900">ScholarHub</span>
            </motion.div>
            <div className="w-24" />
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">Check Your Eligibility</h1>
          <p className="text-gray-600">Fill in your information to see how well you match with scholarships</p>
        </motion.div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center flex-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    i <= step 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {i}
                  </div>
                  {i < 3 && (
                    <div className={`flex-1 h-1 mx-2 transition-all ${
                      i < step ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-gray-600">
              {step === 1 && 'Step 1: Personal Information'}
              {step === 2 && 'Step 2: Academic Details'}
              {step === 3 && 'Step 3: Select Scholarship'}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>
          </form>

          <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
            {step > 1 && (
              <motion.button
                type="button"
                onClick={prevStep}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
              >
                Previous
              </motion.button>
            )}
            {step < 3 && (
              <motion.button
                type="button"
                onClick={nextStep}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors ml-auto"
              >
                Next
              </motion.button>
            )}
            {step === 3 && (
              <motion.button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Checking...
                  </>
                ) : (
                  <>Check Eligibility</>
                )}
              </motion.button>
            )}
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg"
            >
              <p className="font-semibold">Error</p>
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`mt-8 rounded-2xl p-8 text-white ${
                result.is_eligible
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600'
                  : 'bg-gradient-to-r from-red-600 to-pink-600'
              }`}
            >
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">{result.is_eligible ? '🎉' : '❌'}</div>
                <h2 className="text-3xl font-bold mb-2">
                  {result.is_eligible ? 'Eligible!' : 'Not Eligible'}
                </h2>
                <p className="text-lg opacity-90">Score: {result.score}/100 ({result.label})</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-lg">Eligibility Breakdown:</h3>
                {result.breakdown.map((factor, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white bg-opacity-20 rounded-lg p-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{factor.factor}</p>
                        <p className="text-sm opacity-90">{factor.message}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{factor.points}/{factor.max_points}</p>
                        <p className="text-xs opacity-75">{factor.passed ? '✓ Pass' : '✗ Fail'}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setCurrentPage('browse');
                  setStep(1);
                  setResult(null);
                  setError('');
                }}
                className="w-full mt-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-gray-100 transition-colors"
              >
                Find More Scholarships
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;