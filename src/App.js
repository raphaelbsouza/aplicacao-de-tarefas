import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddTask from './pages/AddTask';

function App() {
  return (
    <Router>
      <TaskProvider>
        <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-task" element={<AddTask />} />
          </Routes>
        </div>
      </TaskProvider>
    </Router>
  );
}

export default App;
