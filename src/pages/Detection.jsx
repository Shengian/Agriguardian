import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Detection = () => {
  const [detectionData, setDetectionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:5000/latest_detection';

  const fetchDetection = async () => {
    try {
      const response = await axios.get(API_URL);
      setDetectionData(response.data);
      setError('');
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.message.includes('Network Error')) {
        setError('Unable to connect to backend. Please ensure the server is running on http://localhost:5000');
      } else {
        setError('Failed to fetch detection data. Please try again.');
      }
      setDetectionData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetection();
    // Auto-update every 3 seconds
    const interval = setInterval(fetchDetection, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (disease, confidence) => {
    const isHealthy = disease?.toLowerCase().includes('healthy') || 
                     disease?.toLowerCase().includes('no disease');
    const isUnhealthy = confidence > 0.5 && !isHealthy;

    if (isHealthy) {
      return (
        <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 font-semibold">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Healthy
        </span>
      );
    } else if (isUnhealthy) {
      return (
        <span className="inline-flex items-center px-4 py-2 rounded-full bg-red-100 text-red-800 font-semibold">
          <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
          Unhealthy
        </span>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-gold-50 via-white to-beige-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            AI Disease Detection
          </h1>
          <p className="text-xl text-gray-600">
            Real-time plant disease detection with automated monitoring
          </p>
        </motion.div>

        {loading && !detectionData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white gold-border rounded-xl p-12 shadow-lg text-center"
          >
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-gold-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading detection data...</p>
          </motion.div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border-2 border-red-300 rounded-xl p-6 shadow-lg mb-8"
          >
            <div className="flex items-center">
              <svg className="w-6 h-6 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-800 font-medium">{error}</p>
            </div>
          </motion.div>
        )}

        {detectionData && (
          <>
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white gold-border rounded-xl p-6 mb-8 shadow-lg text-center"
            >
              <div className="flex items-center justify-center mb-2">
                {getStatusBadge(detectionData.disease, detectionData.confidence)}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Last updated: {detectionData.timestamp ? new Date(detectionData.timestamp).toLocaleString() : 'Just now'}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Auto-updating every 3 seconds
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Image Card */}
              <motion.div
                key={detectionData.image_url} // Force re-render on new image
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white gold-border rounded-xl p-6 shadow-lg"
              >
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  Detected Plant Image
                </h2>
                <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <img
                    src={detectionData.image_url || '/placeholder-plant.jpg'}
                    alt="Detected plant"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/600x400?text=Image+Not+Available';
                    }}
                  />
                </div>
              </motion.div>

              {/* Detection Details Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white gold-border rounded-xl p-6 shadow-lg"
              >
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                  Detection Results
                </h2>

                <div className="space-y-6">
                  {/* Disease Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Disease Detected
                    </label>
                    <div className="bg-gold-50 rounded-lg p-4">
                      <p className="text-xl font-bold text-gray-900 capitalize">
                        {detectionData.disease || 'No disease detected'}
                      </p>
                    </div>
                  </div>

                  {/* Confidence */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Confidence Level
                    </label>
                    <div className="bg-gold-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          {(detectionData.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${detectionData.confidence * 100}%` }}
                          transition={{ duration: 0.8 }}
                          className="gold-gradient h-3 rounded-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Solution */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-2">
                      Recommended Solution
                    </label>
                    <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                      <p className="text-gray-800 leading-relaxed">
                        {detectionData.solution || 'No specific solution available. Please consult with an agricultural expert.'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Refresh Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 text-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchDetection}
                disabled={loading}
                className="px-6 py-3 gold-gradient text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow disabled:opacity-50"
              >
                {loading ? 'Refreshing...' : 'Refresh Now'}
              </motion.button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default Detection;





