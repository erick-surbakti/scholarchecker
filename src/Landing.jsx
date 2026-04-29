import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Lock, BarChart, Globe, ArrowRight, Target } from 'lucide-react';

function Landing({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 border-b border-white/10 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <span className="text-2xl font-bold text-white">ScholarMatch</span>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              Check Now
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
            Find Your Perfect
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Scholarship Match
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Upload your credentials and discover scholarships that match your profile. Get instant eligibility checks with detailed breakdowns.
          </p>

          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
          >
            <span>Start Checking</span>
            <ArrowRight size={20} className="text-white" />
          </motion.button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Lock,
              title: 'Secure',
              desc: 'Your data is encrypted and protected'
            },
            {
              icon: BarChart,
              title: 'Detailed Analysis',
              desc: 'Get comprehensive eligibility breakdown'
            },
            {
              icon: Zap,
              title: 'Instant Results',
              desc: 'Check eligibility in seconds'
            },
            {
              icon: Globe,
              title: 'Global Coverage',
              desc: 'Scholarships from around the world'
            }
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20 hover:border-purple-500/50 transition-all"
            >
              <div className="mb-4 text-purple-400"><Icon size={36} /></div>
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-gray-300">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Enter Your Details', desc: 'Provide your academic info and preferences' },
            { step: '02', title: 'Select Scholarship', desc: 'Paste the scholarship UUID you want to check' },
            { step: '03', title: 'Get Results', desc: 'See instant eligibility with detailed breakdown' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="relative"
            >
              <div className="text-6xl font-bold text-purple-600/30 mb-4">{item.step}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.desc}</p>
              {i < 2 && (
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="hidden md:block absolute -right-8 top-8 text-purple-400"
                >
                  <ArrowRight size={32} />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* UUID Info */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-8 rounded-2xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur border border-blue-500/30"
        >
          <h3 className="text-2xl font-bold text-white mb-4">What's a UUID?</h3>
          <p className="text-gray-200 mb-4">
            A UUID (Universally Unique Identifier) is a 36-character code that uniquely identifies each scholarship in our system. It looks something like: <code className="bg-black/40 px-3 py-1 rounded text-blue-300">550e8400-e29b-41d4-a716-446655440000</code>
          </p>
          <p className="text-gray-300 flex items-center">
            When you find a scholarship you want to check, just copy its UUID and paste it into our eligibility checker. We'll instantly analyze if you qualify! <Target size={20} className="inline ml-2 text-purple-400" />
          </p>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Find Your Scholarship?</h2>
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-600/50 transition-all"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}

export default Landing;