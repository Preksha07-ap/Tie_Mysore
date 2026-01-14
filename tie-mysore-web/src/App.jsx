import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Placeholder Pages
import Home from './pages/Home';
import VideoLibrary from './pages/VideoLibrary';
import VideoDetail from './pages/VideoDetail';
import Events from './pages/Events';
import Profiles from './pages/Profiles';
import About from './pages/About';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/videos" element={<VideoLibrary />} />
            <Route path="/video/:id" element={<VideoDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/profiles" element={<Profiles />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
