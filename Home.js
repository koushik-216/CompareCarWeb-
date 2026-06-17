import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const HomeContainer = styled.div`
  min-height: calc(100vh - 64px);
`;

const HeroSection = styled.div`
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
    url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
  background-size: cover;
  background-position: center;
  height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 0 1rem;
`;

const HeroContent = styled.div`
  max-width: 800px;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
`;

const CTAButton = styled(Link)`
  background-color: #007bff;
  color: white;
  padding: 1rem 2rem;
  border-radius: 5px;
  text-decoration: none;
  font-size: 1.2rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;

const FeaturedSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  text-align: center;
  margin-bottom: 3rem;
  font-size: 2.5rem;
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 0 1rem;
`;

const FeatureCard = styled.div`
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

const FeatureImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const FeatureContent = styled.div`
  padding: 1.5rem;
`;

const FeatureTitle = styled.h3`
  margin-bottom: 0.5rem;
`;

function Home() {
  const featuredCars = [
    {
      id: 1,
      name: "Tesla Model 3",
      description: "Electric sedan with cutting-edge technology",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    },
    {
      id: 2,
      name: "BMW M4",
      description: "High-performance luxury coupe",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    },
    {
      id: 3,
      name: "Mercedes-Benz S-Class",
      description: "Ultimate luxury sedan",
      image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
    }
  ];

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <Title>Find Your Perfect Car</Title>
          <Subtitle>Compare features, prices, and specifications to make an informed decision</Subtitle>
          <CTAButton to="/compare">Start Comparing</CTAButton>
        </HeroContent>
      </HeroSection>

      <FeaturedSection>
        <SectionTitle>Featured Cars</SectionTitle>
        <FeaturedGrid>
          {featuredCars.map((car) => (
            <FeatureCard key={car.id}>
              <FeatureImage src={car.image} alt={car.name} />
              <FeatureContent>
                <FeatureTitle>{car.name}</FeatureTitle>
                <p>{car.description}</p>
                <Link to={`/car/${car.id}`}>Learn More</Link>
              </FeatureContent>
            </FeatureCard>
          ))}
        </FeaturedGrid>
      </FeaturedSection>
    </HomeContainer>
  );
}

export default Home; 