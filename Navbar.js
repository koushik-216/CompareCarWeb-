import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaSearch, FaCar } from 'react-icons/fa';

const Nav = styled.nav`
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  color: #2d3748;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  span {
    color: #3182ce;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  color: #4a5568;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #2b6cb0;
  }
`;

const SearchContainer = styled.div`
  position: relative;
  width: 300px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 0.5rem 1rem 0.5rem 2.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 20px;
  font-size: 0.9rem;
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

const SearchResults = styled.div`
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow-y: auto;
  display: ${props => props.show ? 'block' : 'none'};
  z-index: 1000;
`;

const SearchResultItem = styled.div`
  padding: 0.75rem 1rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #f7fafc;
  }
`;

const CarInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const CarName = styled.span`
  color: #2d3748;
  font-weight: 500;
`;

const CarDetails = styled.span`
  color: #718096;
  font-size: 0.8rem;
`;

const CarPrice = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
`;

const PriceMain = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  color: #2563eb;
`;

const PriceUSD = styled.span`
  font-size: 0.85rem;
  color: #64748b;
`;

const Navbar = ({ carData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCars = carData
    ? carData.filter(car => 
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleCarSelect = (carId) => {
    navigate(`/car/${carId}`);
    setShowResults(false);
    setSearchTerm('');
  };

  return (
    <Nav>
      <NavContainer>
        <Logo to="/">
          <FaCar />
          Compare<span>Wheels</span>
        </Logo>

        <NavLinks>
          <SearchContainer ref={searchRef}>
            <SearchIcon>
              <FaSearch />
            </SearchIcon>
            <SearchInput
              type="text"
              placeholder="Search cars..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
            />
            <SearchResults show={showResults && filteredCars.length > 0}>
              {filteredCars.map(car => (
                <SearchResultItem
                  key={car.id}
                  onClick={() => handleCarSelect(car.id)}
                >
                  <CarInfo>
                    <CarName>{car.make} {car.model}</CarName>
                    <CarDetails>{car.year} • {car.performance.power}</CarDetails>
                  </CarInfo>
                  <CarPrice>
                    <PriceMain>{car.priceInrCompact}</PriceMain>
                    <PriceUSD>{car.price}</PriceUSD>
                  </CarPrice>
                </SearchResultItem>
              ))}
            </SearchResults>
          </SearchContainer>

          <NavLink to="/">Home</NavLink>
          <NavLink to="/compare">Compare</NavLink>
        </NavLinks>
      </NavContainer>
    </Nav>
  );
};

export default Navbar; 