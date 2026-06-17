import React, { useState } from 'react';
import styled from 'styled-components';
import { Tooltip } from '@mui/material';
import { IoMdClose } from 'react-icons/io';
import { FaSort, FaFilter, FaInfoCircle } from 'react-icons/fa';
import SearchBar from './SearchBar';
import { carData } from '../data/carData';

const ComparisonContainer = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  
  @media (max-width: 768px) {
    padding: 0 0.5rem;
  }
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 2rem;
  color: #2d3748;
  font-size: 2.5rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ComparisonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${props => props.columns}, 1fr);
  gap: 20px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 10px;
  }
`;

const CarCard = styled.div`
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
  
  h3 {
    margin: 0 0 15px;
    color: #2d3748;
    font-size: 1.5em;
    font-weight: 600;
  }
  
  img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    margin-bottom: 20px;
    transition: transform 0.2s ease;
    
    &:hover {
      transform: scale(1.02);
    }
  }
`;

const SpecRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  span:first-child {
    color: #718096;
    font-size: 0.95em;
  }
  
  span:last-child {
    font-weight: 600;
    color: #2d3748;
  }
`;

const CarSelector = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  transition: box-shadow 0.2s ease;
  
  &:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  margin-bottom: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  color: #2d3748;
  background-color: white;
  transition: border-color 0.2s ease;
  cursor: pointer;
  
  &:hover {
    border-color: #cbd5e0;
  }
  
  &:focus {
    border-color: #4299e1;
    outline: none;
    box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.15);
  }
`;

const ComparisonTable = styled.div`
  margin-top: 2rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 1rem;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }

  &:nth-child(odd) {
    background: #f9f9f9;
  }
`;

const Label = styled.div`
  font-weight: bold;
`;

const Value = styled.div`
  text-align: center;
`;

const ComparisonSection = styled.div`
  margin-top: 3rem;
  padding: 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const SectionTitle = styled.h3`
  grid-column: 1 / -1;
  margin: 20px 0 15px;
  color: #2d3748;
  font-size: 1.4em;
  font-weight: 600;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 10px;
`;

const BestForTag = styled.span`
  display: inline-block;
  background-color: #ebf8ff;
  color: #2b6cb0;
  padding: 6px 12px;
  margin: 4px;
  border-radius: 20px;
  font-size: 0.9em;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #bee3f8;
    transform: translateY(-1px);
  }
`;

const LoadingSpinner = styled.div`
  display: inline-block;
  width: 50px;
  height: 50px;
  border: 3px solid #f0f0f0;
  border-radius: 50%;
  border-top-color: #4299e1;
  animation: spin 1s ease-in-out infinite;
  margin: 2rem auto;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
`;

const RemoveButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);

  &:hover {
    background: #ff4444;
    color: white;
    transform: scale(1.1);
  }
`;

const ToolbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ToolbarButton = styled.button`
  background: white;
  border: 1px solid #e2e8f0;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f8fafc;
    border-color: #cbd5e0;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const CategoryToggle = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const ToggleButton = styled.button`
  background: ${props => props.active ? '#3182ce' : 'white'};
  color: ${props => props.active ? 'white' : '#2d3748'};
  border: 1px solid #e2e8f0;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.active ? '#2c5282' : '#f8fafc'};
  }
`;

const DifferenceHighlight = styled.span`
  background: ${props => props.type === 'positive' ? '#c6f6d5' : props.type === 'negative' ? '#fed7d7' : 'transparent'};
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
`;

const CarComparison = () => {
  const [selectedCars, setSelectedCars] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState(null);
  const [activeCategories, setActiveCategories] = useState(['performance', 'price', 'fuel', 'features']);
  const [filterPrice, setFilterPrice] = useState(null);

  const handleCarSelection = async (carId) => {
    if (!carId) return;
    
    setIsLoading(true);
    try {
      // Simulating API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (selectedCars.includes(carId)) {
        setSelectedCars(selectedCars.filter(id => id !== carId));
      } else if (selectedCars.length < 3) {
        setSelectedCars([...selectedCars, carId]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveCar = (carId) => {
    setSelectedCars(selectedCars.filter(id => id !== carId));
  };

  const handleClearAll = () => {
    setSelectedCars([]);
  };

  const handleSortChange = () => {
    if (!sortBy) {
      setSortBy('price-low');
    } else if (sortBy === 'price-low') {
      setSortBy('price-high');
    } else {
      setSortBy(null);
    }
  };

  const toggleCategory = (category) => {
    if (activeCategories.includes(category)) {
      setActiveCategories(activeCategories.filter(c => c !== category));
    } else {
      setActiveCategories([...activeCategories, category]);
    }
  };

  const getCarDetails = (carId) => {
    return carData.find(car => car.id === carId) || null;
  };

  const getSortedCars = () => {
    if (!sortBy) return selectedCars;
    
    return [...selectedCars].sort((a, b) => {
      const carA = getCarDetails(a);
      const carB = getCarDetails(b);
      const priceA = Number(carA.price.replace(/[^0-9.-]+/g, ""));
      const priceB = Number(carB.price.replace(/[^0-9.-]+/g, ""));
      
      return sortBy === 'price-low' ? priceA - priceB : priceB - priceA;
    });
  };

  const getValueDifference = (value, baseValue) => {
    if (!baseValue || !value) return null;
    const diff = value - baseValue;
    return diff > 0 ? 'positive' : diff < 0 ? 'negative' : 'neutral';
  };

  return (
    <ComparisonContainer>
      <Title>Car Comparison Tool</Title>
      
      <SearchBar 
        onCarSelect={handleCarSelection}
        carData={carData}
      />

      {isLoading ? (
        <LoadingContainer>
          <LoadingSpinner />
        </LoadingContainer>
      ) : selectedCars.length > 0 ? (
        <ComparisonGrid columns={selectedCars.length}>
          {getSortedCars().map((carId, index) => {
            const car = getCarDetails(carId);
            if (!car) return null;

            return (
              <CarCard key={car.id}>
                <RemoveButton onClick={() => handleRemoveCar(car.id)}>
                  <IoMdClose />
                </RemoveButton>

                <h3>{car.make} {car.model} {car.year}</h3>
                <img src={car.image} alt={`${car.make} ${car.model}`} />
                
                {activeCategories.includes('price') && (
                  <ComparisonSection>
                    <SectionTitle>Price</SectionTitle>
                    <SpecRow>
                      <span>Ex-Showroom Price</span>
                      <Tooltip title="Ex-showroom price, excluding taxes and registration">
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {car.priceInr}
                          <FaInfoCircle style={{ opacity: 0.6 }} />
                        </span>
                      </Tooltip>
                    </SpecRow>
                    <SpecRow>
                      <span>USD Price</span>
                      <span>{car.price}</span>
                    </SpecRow>
                  </ComparisonSection>
                )}

                {activeCategories.includes('performance') && (
                  <ComparisonSection>
                    <SectionTitle>Performance</SectionTitle>
                    <SpecRow>
                      <span>Power Output</span>
                      <span>{car.performance.power}</span>
                    </SpecRow>
                    <SpecRow>
                      <span>Acceleration</span>
                      <span>{car.performance.acceleration}</span>
                    </SpecRow>
                    <SpecRow>
                      <span>Top Speed</span>
                      <span>{car.performance.topSpeed}</span>
                    </SpecRow>
                    {car.performance.range !== 'N/A' && (
                      <SpecRow>
                        <span>Range</span>
                        <span>{car.performance.range}</span>
                      </SpecRow>
                    )}
                  </ComparisonSection>
                )}

                {activeCategories.includes('fuel') && (
                  <ComparisonSection>
                    <SectionTitle>Fuel Economy</SectionTitle>
                    <SpecRow>
                      <span>City</span>
                      <span>{car.fuelEconomy.city}</span>
                    </SpecRow>
                    <SpecRow>
                      <span>Highway</span>
                      <span>{car.fuelEconomy.highway}</span>
                    </SpecRow>
                    <SpecRow>
                      <span>Combined</span>
                      <span>{car.fuelEconomy.combined}</span>
                    </SpecRow>
                  </ComparisonSection>
                )}

                {activeCategories.includes('features') && (
                  <ComparisonSection>
                    <SectionTitle>Best For</SectionTitle>
                    {car.bestFor.map((feature, index) => (
                      <BestForTag key={index}>{feature}</BestForTag>
                    ))}
                  </ComparisonSection>
                )}
              </CarCard>
            );
          })}
        </ComparisonGrid>
      ) : (
        <ComparisonSection>
          <SectionTitle>Select cars to start comparing</SectionTitle>
          <p style={{ textAlign: 'center', color: '#718096' }}>
            Search and select 1-3 cars to compare their features
          </p>
        </ComparisonSection>
      )}
    </ComparisonContainer>
  );
};

export default CarComparison; 