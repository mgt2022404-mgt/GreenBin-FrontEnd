
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import SubmitRequest from './pages/SubmitRequest';
import ViewRequests from './pages/ViewRequests';
import AdminPage from './pages/AdminPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/submit" element={<SubmitRequest />} />
        <Route path="/view" element={<ViewRequests />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/about" element={<AboutPage />} />

      </Routes>
    </div>
  );
}

export default App;
