import { motion } from 'framer-motion';
import { useState } from 'react';

const LiveStream = () => {
  const [ipAddress, setIpAddress] = useState('');
  const [streamUrl, setStreamUrl] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');

  const validateIP = (ip) => {
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) {
      return false;
    }
    const parts = ip.split('.');
    return parts.every(part => {
      const num = parseInt(part, 10);
      return num >= 0 && num <= 255;
    });
  };

  const handleConnect = () => {
    setError('');
    if (!ipAddress.trim()) {
      setError('Please enter an IP address');
      return;
    }

    if (!validateIP(ipAddress)) {
      setError('Please enter a valid IP address (e.g., 192.168.1.100)');
      return;
    }

    const url = `http://${ipAddress}/`;
    setStreamUrl(url);
    setIsConnected(true);
  };

  const handleReconnect = () => {
    setIsConnected(false);
    setStreamUrl('');
    setTimeout(() => {
      handleConnect();
    }, 500);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setStreamUrl('');
    setIpAddress('');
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
            Live Surveillance
          </h1>
          <p className="text-xl text-gray-600">
            Connect to your ESP32-CAM for real-time crop monitoring
          </p>
        </motion.div>

        {/* Connection Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white gold-border rounded-xl p-6 md:p-8 mb-8 shadow-lg"
        >
          <div className="max-w-2xl mx-auto">
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              ESP32-CAM IP Address
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={ipAddress}
                onChange={(e) => {
                  setIpAddress(e.target.value);
                  setError('');
                }}
                placeholder="192.168.1.100"
                className="flex-1 px-4 py-3 border-2 border-gold-300 rounded-lg focus:outline-none focus:border-gold-500 text-gray-900"
                disabled={isConnected}
              />
              <div className="flex gap-3">
                {!isConnected ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleConnect}
                    className="px-6 py-3 gold-gradient text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  >
                    Connect
                  </motion.button>
                ) : (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReconnect}
                      className="px-6 py-3 gold-gradient text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow"
                    >
                      Reconnect
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDisconnect}
                      className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow"
                    >
                      Disconnect
                    </motion.button>
                  </>
                )}
              </div>
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-red-600 text-sm"
              >
                {error}
              </motion.p>
            )}
            {isConnected && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-green-600 text-sm font-medium"
              >
                ✓ Connected to {ipAddress}
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Stream Display */}
        {isConnected && streamUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white gold-border rounded-xl p-4 md:p-6 shadow-lg"
          >
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              Live Stream
            </h2>
            <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
              <img
                src={streamUrl}
                alt="Live Stream"
                className="w-full h-full object-contain"
                onError={() => {
                  setError('Failed to load stream. Please check the IP address and ensure the ESP32-CAM is connected.');
                  setIsConnected(false);
                }}
              />
              {!streamUrl && (
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mx-auto mb-4"></div>
                    <p>Connecting to stream...</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Instructions */}
        {!isConnected && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white gold-border rounded-xl p-6 md:p-8 shadow-lg"
          >
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              How to Connect
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-gold-600 mr-3">1.</span>
                <span>Ensure your ESP32-CAM is powered on and connected to the same network</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-600 mr-3">2.</span>
                <span>Find the IP address assigned to your ESP32-CAM (check your router or serial monitor)</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-600 mr-3">3.</span>
                <span>Enter the IP address above and click Connect</span>
              </li>
              <li className="flex items-start">
                <span className="text-gold-600 mr-3">4.</span>
                <span>The live stream will appear automatically once connected</span>
              </li>
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LiveStream;





