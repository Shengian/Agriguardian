import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import LiveStream from './pages/LiveStream';
import Weather from './pages/Weather';
import Detection from './pages/Detection';

function App() {
  const [splashComplete, setSplashComplete] = useState(false);
  const [logoReady, setLogoReady] = useState(false);

  const handleSplashComplete = () => {
    setSplashComplete(true);
  };

  const handleLogoReady = () => {
    setLogoReady(true);
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        {!splashComplete && (
          <SplashScreen 
            onComplete={handleSplashComplete} 
            onLogoReady={handleLogoReady}
          />
        )}
      </AnimatePresence>
      
      {splashComplete && (
        <>
          <Navbar logoReady={logoReady} />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/live-stream" element={<LiveStream />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/detection" element={<Detection />} />
            </Routes>
          </motion.main>
        </>
      )}
    </Router>
  );
}

export default App;




