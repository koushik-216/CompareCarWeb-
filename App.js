import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CarComparison from './components/CarComparison';
import CarDetails from './components/CarDetails';
import Footer from './components/Footer';
import styled from 'styled-components';
import './App.css';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
  padding-top: 1rem;
`;

// Import car data from CarComparison component
import { carData } from './data/carData';

function App() {
  return (
    <Router>
      <AppContainer>
        <Navbar carData={carData} />
        <MainContent>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/compare" element={<CarComparison />} />
            <Route path="/car/:id" element={<CarDetails />} />
          </Routes>
        </MainContent>
        <Footer />
      </AppContainer>
    </Router>
  );
}

export default App; 