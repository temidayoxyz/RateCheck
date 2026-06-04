import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import LandingPage from './components/LandingPage';
import RateCheckApp from './components/RateCheckApp';

export default function App() {
  const [showApp, setShowApp] = useState(false);

  return (
    <ThemeProvider>
      {showApp ? (
        <RateCheckApp onBack={() => setShowApp(false)} />
      ) : (
        <LandingPage onStart={() => setShowApp(true)} />
      )}
    </ThemeProvider>
  );
}

