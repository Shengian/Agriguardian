import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      title: 'Live Surveillance',
      description: 'Monitor your crops in real-time using ESP32-CAM technology',
      icon: '📹',
      link: '/live-stream',
      gradient: 'from-gold-500 to-gold-300',
    },
    {
      title: 'Weather Dashboard',
      description: 'Get accurate weather forecasts and conditions for your farm',
      icon: '🌤️',
      link: '/weather',
      gradient: 'from-gold-500 to-gold-300',
    },
    {
      title: 'AI Disease Detection',
      description: 'Automated plant disease detection with eco-friendly solutions',
      icon: '🔬',
      link: '/detection',
      gradient: 'from-gold-500 to-gold-300',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gold-50 via-white to-beige-50 py-20 md:py-32">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-gold-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-beige-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-serif font-bold mb-6 gold-gradient bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0%', '100%', '0%'],
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              AgriGuardian
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-4xl mx-auto"
            >
              <p className="text-xl md:text-2xl text-gray-700 mb-6 font-serif leading-relaxed">
                AgriGuardian is an <span className="font-bold text-gold-700">autonomous hybrid robot</span> that protects crops by combining{' '}
                <span className="font-semibold text-gold-600">drone-based air surveillance</span> and{' '}
                <span className="font-semibold text-gold-600">rover-based ground monitoring</span>.
              </p>
              <p className="text-lg md:text-xl text-gray-600 mb-4 leading-relaxed">
                It provides farmers with <span className="text-gold-700 font-semibold">real-time insights</span>, detects crop diseases, monitors field conditions, and ensures{' '}
                <span className="text-gold-700 font-semibold">360° farm protection</span>.
              </p>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                By integrating <span className="text-gold-700 font-semibold">AI, sensors, and live imaging</span>, AgriGuardian helps farmers take early action, reduce losses, and maintain healthier crops.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/detection"
                  className="inline-block px-8 py-4 gold-gradient text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  Get Started
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/live-stream"
                  className="inline-block px-8 py-4 bg-white gold-border text-gold-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  View Live Feed
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-50/30 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to protect and monitor your crops
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <Link to={feature.link}>
                  <div className="bg-white gold-border rounded-xl p-8 h-full hover:shadow-2xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-50/0 to-gold-100/0 group-hover:from-gold-50/50 group-hover:to-gold-100/30 transition-all duration-300"></div>
                    <div className="relative z-10">
                      <motion.div 
                        className="text-5xl mb-4"
                        whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        {feature.icon}
                      </motion.div>
                      <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Highlights */}
      <section className="py-20 bg-gradient-to-br from-white via-gold-50 to-beige-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Advanced Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cutting-edge solutions for modern agriculture
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🚁', title: 'Drone Surveillance', desc: 'Aerial monitoring' },
              { icon: '🤖', title: 'Rover Monitoring', desc: 'Ground-level inspection' },
              { icon: '🧠', title: 'AI Detection', desc: 'Smart disease recognition' },
              { icon: '📊', title: 'Real-time Data', desc: 'Live insights & analytics' },
            ].map((tech, index) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white gold-border rounded-xl p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-sm text-gray-600">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gold-100 via-gold-50 to-beige-100 relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.4, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Protect Your Crops Today
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Join thousands of farmers using AI technology to safeguard their harvests
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/live-stream"
                  className="inline-block px-8 py-4 bg-white gold-border text-gold-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  Start Monitoring
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/detection"
                  className="inline-block px-8 py-4 gold-gradient text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                >
                  View Detection
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;




