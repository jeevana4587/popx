import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MobileLayout from './components/mobile-layout';
import LandingScreen from './pages/landing-screen';
import LoginScreen from './pages/login-screen';
import SignupScreen from './pages/signup-screen';
import Profile from './pages/profile';

export default function App() {
  return (
    <Router>
      <MobileLayout>
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<SignupScreen />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </MobileLayout>
    </Router>
  );
}