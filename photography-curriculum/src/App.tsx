import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Curriculum from './pages/Curriculum';
import History from './pages/History';
import Resources from './pages/Resources';
import ProjectIdeas from './pages/ProjectIdeas';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-surface">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/history" element={<History />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/projects" element={<ProjectIdeas />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
