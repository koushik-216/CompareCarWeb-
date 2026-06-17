import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FaSearch, FaFilter } from 'react-icons/fa';

const SearchContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 2rem auto;
  position: relative;
`;

const SearchWrapper = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const SearchInputWrapper = styled.div`
  flex: 1;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #3182ce;
    box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #718096;
`;

const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 1.5rem;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  color: #2d3748;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f7fafc;
    border-color: #cbd5e0;
  }

  &[aria-expanded="true"] {
    background: #ebf8ff;
    border-color: #3182ce;
    color: #2b6cb0;
  }
`;

const FilterPanel = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  width: 300px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 1rem;
  margin-top: 0.5rem;
  z-index: 10;
  display: ${props => props.isOpen ? 'block' : 'none'};
`;

const FilterSection = styled.div`
  margin-bottom: 1.5rem;

  &:last-child {
    margin-bottom: 0;
  }
`;

const FilterTitle = styled.h4`
  margin: 0 0 0.75rem;
  color: #2d3748;
  font-size: 0.9rem;
  font-weight: 600;
`;

const FilterOptions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const FilterChip = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.selected ? '#3182ce' : 'white'};
  color: ${props => props.selected ? 'white' : '#2d3748'};
  border: 1px solid ${props => props.selected ? '#3182ce' : '#e2e8f0'};
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.selected ? '#2b6cb0' : '#f7fafc'};
  }
`;

const SuggestionsList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  margin-top: 0.5rem;
  padding: 0.5rem 0;
  max-height: 300px;
  overflow-y: auto;
  z-index: 10;
  display: ${props => props.isVisible ? 'block' : 'none'};
`;

const SuggestionItem = styled.li`
  padding: 0.75rem 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;

  &:hover {
    background: #f7fafc;
  }
`;

const CarInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const CarName = styled.span`
  color: #2d3748;
  font-weight: 500;
`;

const CarDetails = styled.span`
  color: #718096;
  font-size: 0.9rem;
`;

const CarPrice = styled.span`
  color: #2b6cb0;
  font-weight: 500;
`;

const SearchBar = ({ onCarSelect, carData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: [],
    price: [],
    brand: []
  });
  
  const searchRef = useRef(null);
  const filterRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setShowSuggestions(true);
  };

  const handleFilterToggle = () => {
    setShowFilters(!showFilters);
  };

  const toggleFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const filteredCars = carData.filter(car => {
    const matchesSearch = car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         car.model.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilters = (
      (filters.type.length === 0 || filters.type.includes(car.type)) &&
      (filters.brand.length === 0 || filters.brand.includes(car.make)) &&
      (filters.price.length === 0 || filters.price.some(range => {
        const [min, max] = range.split('-').map(Number);
        const price = Number(car.price.replace(/[^0-9.-]+/g, ""));
        return price >= min && price <= max;
      }))
    );

    return matchesSearch && matchesFilters;
  });

  return (
    <SearchContainer>
      <SearchWrapper>
        <SearchInputWrapper ref={searchRef}>
          <SearchIcon>
            <FaSearch />
          </SearchIcon>
          <SearchInput
            type="text"
            placeholder="Search cars by make or model..."
            value={searchTerm}
            onChange={handleSearch}
            onFocus={() => setShowSuggestions(true)}
          />
          <SuggestionsList isVisible={showSuggestions && filteredCars.length > 0}>
            {filteredCars.map(car => (
              <SuggestionItem
                key={car.id}
                onClick={() => {
                  onCarSelect(car.id);
                  setShowSuggestions(false);
                  setSearchTerm('');
                }}
              >
                <CarInfo>
                  <CarName>{car.make} {car.model}</CarName>
                  <CarDetails>{car.year} • {car.performance.power}</CarDetails>
                </CarInfo>
                <CarPrice>{car.price}</CarPrice>
              </SuggestionItem>
            ))}
          </SuggestionsList>
        </SearchInputWrapper>

        <div ref={filterRef}>
          <FilterButton
            onClick={handleFilterToggle}
            aria-expanded={showFilters}
          >
            <FaFilter />
            Filters
          </FilterButton>

          <FilterPanel isOpen={showFilters}>
            <FilterSection>
              <FilterTitle>Vehicle Type</FilterTitle>
              <FilterOptions>
                {['Sedan', 'SUV', 'Coupe', 'Electric'].map(type => (
                  <FilterChip
                    key={type}
                    selected={filters.type.includes(type)}
                    onClick={() => toggleFilter('type', type)}
                  >
                    {type}
                  </FilterChip>
                ))}
              </FilterOptions>
            </FilterSection>

            <FilterSection>
              <FilterTitle>Price Range</FilterTitle>
              <FilterOptions>
                {[
                  '0-3000000',
                  '3000000-6000000',
                  '6000000-10000000',
                  '10000000-999999999'
                ].map(range => (
                  <FilterChip
                    key={range}
                    selected={filters.price.includes(range)}
                    onClick={() => toggleFilter('price', range)}
                  >
                    ₹{(Number(range.split('-')[0])/100000).toFixed(1)}L - 
                    ₹{(Number(range.split('-')[1])/100000).toFixed(1)}L
                  </FilterChip>
                ))}
              </FilterOptions>
            </FilterSection>

            <FilterSection>
              <FilterTitle>Brand</FilterTitle>
              <FilterOptions>
                {['Tesla', 'BMW', 'Mercedes', 'Audi', 'Toyota', 'Honda'].map(brand => (
                  <FilterChip
                    key={brand}
                    selected={filters.brand.includes(brand)}
                    onClick={() => toggleFilter('brand', brand)}
                  >
                    {brand}
                  </FilterChip>
                ))}
              </FilterOptions>
            </FilterSection>
          </FilterPanel>
        </div>
      </SearchWrapper>
    </SearchContainer>
  );
};

export default SearchBar; 