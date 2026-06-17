import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
`;

const CarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
`;

const BackButton = styled(Link)`
  background-color: #007bff;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  text-decoration: none;
  
  &:hover {
    background-color: #0056b3;
  }
`;

const CarImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 2rem;
`;

const DetailsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const DetailCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const DetailTitle = styled.h3`
  margin-bottom: 1rem;
  color: #333;
`;

const SpecList = styled.ul`
  list-style: none;
  padding: 0;
`;

const SpecItem = styled.li`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

const BestForTag = styled.span`
  background-color: #007bff;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 0.9rem;
  margin: 5px;
  display: inline-block;
`;

function CarDetails() {
  const { id } = useParams();

  const carData = {
    1: {
      name: 'Tesla Model 3',
      image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$39,990',
      performance: {
        acceleration: '0-60 mph in 5.8s',
        topSpeed: '140 mph',
        power: '283 hp',
        range: '263 miles'
      },
      features: [
        'Autopilot',
        '15" Touchscreen',
        'Glass Roof',
        'Wireless Charging'
      ],
      specifications: {
        length: '184.8"',
        width: '72.8"',
        height: '56.8"',
        weight: '3,582 lbs'
      },
      fuelEconomy: {
        city: 'N/A (Electric)',
        highway: 'N/A (Electric)',
        combined: '134 MPGe'
      },
      safetyRating: {
        overallRating: '5/5',
        crashTest: '5/5',
        rolloverRating: '5/5',
        safetyFeatures: [
          'Automatic Emergency Braking',
          'Lane Departure Warning',
          'Blind Spot Monitoring',
          'Forward Collision Warning'
        ]
      },
      comfort: {
        seatingCapacity: '5',
        seatMaterial: 'Vegan Leather',
        frontSeats: 'Heated, 12-way Power Adjustable',
        rearSeats: 'Heated, 60/40 Split Folding',
        climate: 'Dual Zone Automatic'
      },
      bestFor: [
        'Environmental Consciousness',
        'Low Operating Costs',
        'Tech Enthusiasts'
      ]
    },
    2: {
      name: 'BMW M4',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$71,900',
      performance: {
        acceleration: '0-60 mph in 3.8s',
        topSpeed: '155 mph',
        power: '473 hp',
        range: 'N/A'
      },
      features: [
        'M Sport Differential',
        'Carbon Fiber Roof',
        'Adaptive M Suspension',
        'M Drive Professional'
      ],
      specifications: {
        length: '189.1"',
        width: '74.3"',
        height: '54.8"',
        weight: '3,830 lbs'
      },
      fuelEconomy: {
        city: '16 mpg',
        highway: '23 mpg',
        combined: '19 mpg'
      },
      safetyRating: {
        overallRating: '4/5',
        crashTest: '4/5',
        rolloverRating: '4/5',
        safetyFeatures: [
          'Active Driving Assistant',
          'Frontal Collision Warning',
          'Lane Departure Warning',
          'Active Blind Spot Detection'
        ]
      },
      comfort: {
        seatingCapacity: '4',
        seatMaterial: 'Merino Leather',
        frontSeats: 'M Sport Seats, Heated, 14-way Power',
        rearSeats: 'Individual Sport Seats',
        climate: 'Three-zone Automatic'
      },
      bestFor: [
        'Performance Enthusiasts',
        'Luxury Sport Experience',
        'Dynamic Driving'
      ]
    },
    3: {
      name: 'Mercedes-Benz S-Class',
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$94,250',
      performance: {
        acceleration: '0-60 mph in 4.9s',
        topSpeed: '130 mph',
        power: '429 hp',
        range: 'N/A'
      },
      features: [
        'AIRMATIC® Air Suspension',
        'E-ACTIVE Body Control',
        'MBUX Infotainment System',
        'Executive Rear Seats'
      ],
      specifications: {
        length: '208.2"',
        width: '76.9"',
        height: '59.2"',
        weight: '4,740 lbs'
      },
      fuelEconomy: {
        city: '19 mpg',
        highway: '28 mpg',
        combined: '22 mpg'
      },
      safetyRating: {
        overallRating: '5/5',
        crashTest: '5/5',
        rolloverRating: '4/5',
        safetyFeatures: [
          'PRE-SAFE®',
          'Active Distance Assist DISTRONIC®',
          'Active Steering Assist',
          'Evasive Steering Assist'
        ]
      },
      comfort: {
        seatingCapacity: '5',
        seatMaterial: 'Nappa Leather',
        frontSeats: 'Heated/Ventilated, Multi-Contour with Massage',
        rearSeats: 'Reclining, Heated/Ventilated with Massage',
        climate: 'Four-zone Automatic'
      },
      bestFor: [
        'Luxury Comfort',
        'Executive Transport',
        'Advanced Technology'
      ]
    },
    4: {
      name: 'Porsche 911',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$101,200',
      performance: {
        acceleration: '0-60 mph in 3.2s',
        topSpeed: '182 mph',
        power: '443 hp',
        range: 'N/A'
      },
      features: [
        'Sport Chrono Package',
        'Active Suspension Management',
        'Rear-Axle Steering',
        'Sport Exhaust System'
      ],
      specifications: {
        length: '177.9"',
        width: '72.9"',
        height: '51.1"',
        weight: '3,354 lbs'
      },
      fuelEconomy: {
        city: '18 mpg',
        highway: '25 mpg',
        combined: '21 mpg'
      },
      safetyRating: {
        overallRating: '4/5',
        crashTest: '4/5',
        rolloverRating: '5/5',
        safetyFeatures: [
          'Porsche Active Safe',
          'Lane Keep Assist',
          'Night Vision Assist',
          'Adaptive Cruise Control'
        ]
      },
      comfort: {
        seatingCapacity: '4',
        seatMaterial: 'Leather',
        frontSeats: 'Sport Seats Plus, 18-way Adaptive',
        rearSeats: 'Small Rear Seats',
        climate: 'Dual-zone Automatic'
      },
      bestFor: [
        'Sports Car Enthusiasts',
        'Track Performance',
        'Iconic Design'
      ]
    },
    5: {
      name: 'Toyota RAV4 Hybrid',
      image: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$29,575',
      performance: {
        acceleration: '0-60 mph in 7.4s',
        topSpeed: '120 mph',
        power: '219 hp (combined)',
        range: '580 miles'
      },
      features: [
        'Toyota Safety Sense 2.0',
        'All-Wheel Drive',
        'Apple CarPlay/Android Auto',
        'Smart Key System'
      ],
      specifications: {
        length: '180.9"',
        width: '73.0"',
        height: '67.0"',
        weight: '3,710 lbs'
      },
      fuelEconomy: {
        city: '41 mpg',
        highway: '38 mpg',
        combined: '40 mpg'
      },
      safetyRating: {
        overallRating: '5/5',
        crashTest: '5/5',
        rolloverRating: '4/5',
        safetyFeatures: [
          'Pre-Collision System',
          'Dynamic Radar Cruise Control',
          'Lane Tracing Assist',
          'Road Sign Assist'
        ]
      },
      comfort: {
        seatingCapacity: '5',
        seatMaterial: 'SofTex®',
        frontSeats: 'Heated, 8-way Power Adjustable',
        rearSeats: '60/40 Split Reclining Fold-Flat',
        climate: 'Dual-zone Automatic'
      },
      bestFor: [
        'Fuel Efficiency',
        'Family Use',
        'Daily Commuting'
      ]
    },
    6: {
      name: 'Audi RS e-tron GT',
      image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$142,400',
      performance: {
        acceleration: '0-60 mph in 3.1s',
        topSpeed: '155 mph',
        power: '637 hp',
        range: '232 miles'
      },
      features: [
        'Matrix LED Headlights',
        'Adaptive Air Suspension',
        'quattro All-Wheel Drive',
        'Boost Mode'
      ],
      specifications: {
        length: '196.4"',
        width: '77.3"',
        height: '55.6"',
        weight: '5,139 lbs'
      },
      fuelEconomy: {
        city: 'N/A (Electric)',
        highway: 'N/A (Electric)',
        combined: '118 MPGe'
      },
      safetyRating: {
        overallRating: '5/5',
        crashTest: '5/5',
        rolloverRating: '5/5',
        safetyFeatures: [
          'Audi Pre Sense',
          '360° Camera System',
          'Traffic Sign Recognition',
          'Intersection Assist'
        ]
      },
      comfort: {
        seatingCapacity: '5',
        seatMaterial: 'Nappa Leather',
        frontSeats: 'Sport Seats Pro, 18-way with Massage',
        rearSeats: 'Heated, 40/20/40 Split-Folding',
        climate: 'Four-zone Automatic'
      },
      bestFor: [
        'Luxury EV Performance',
        'Advanced Technology',
        'Premium Comfort'
      ]
    },
    7: {
      name: 'Honda Civic Type R',
      image: 'https://images.unsplash.com/photo-1594955374815-b0d99f0c19c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80',
      price: '$38,500',
      performance: {
        acceleration: '0-60 mph in 5.0s',
        topSpeed: '169 mph',
        power: '315 hp',
        range: 'N/A'
      },
      features: [
        'Limited Slip Differential',
        'Adaptive Damper System',
        'Drive Mode Selector',
        'Brembo Brakes'
      ],
      specifications: {
        length: '180.9"',
        width: '74.4"',
        height: '55.4"',
        weight: '3,188 lbs'
      },
      fuelEconomy: {
        city: '22 mpg',
        highway: '28 mpg',
        combined: '24 mpg'
      },
      safetyRating: {
        overallRating: '5/5',
        crashTest: '5/5',
        rolloverRating: '5/5',
        safetyFeatures: [
          'Honda Sensing Suite',
          'Collision Mitigation Braking',
          'Adaptive Cruise Control',
          'Lane Keeping Assist'
        ]
      },
      comfort: {
        seatingCapacity: '4',
        seatMaterial: 'Suede-Effect Fabric',
        frontSeats: 'Sport Seats with High Bolstering',
        rearSeats: '60/40 Split Fold-Down',
        climate: 'Dual-zone Automatic'
      },
      bestFor: [
        'Hot Hatch Enthusiasts',
        'Daily Performance',
        'Value for Money'
      ]
    }
  };

  const car = carData[id];

  if (!car) {
    return (
      <Container>
        <h2>Car not found</h2>
        <BackButton to="/">Back to Home</BackButton>
      </Container>
    );
  }

  return (
    <Container>
      <CarHeader>
        <h1>{car.name}</h1>
        <BackButton to="/">Back to Home</BackButton>
      </CarHeader>

      <CarImage src={car.image} alt={car.name} />

      <DetailsGrid>
        <DetailCard>
          <DetailTitle>Performance</DetailTitle>
          <SpecList>
            <SpecItem>
              <span>Acceleration</span>
              <span>{car.performance.acceleration}</span>
            </SpecItem>
            <SpecItem>
              <span>Top Speed</span>
              <span>{car.performance.topSpeed}</span>
            </SpecItem>
            <SpecItem>
              <span>Power</span>
              <span>{car.performance.power}</span>
            </SpecItem>
            <SpecItem>
              <span>Range</span>
              <span>{car.performance.range}</span>
            </SpecItem>
          </SpecList>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Fuel Economy</DetailTitle>
          <SpecList>
            <SpecItem>
              <span>City</span>
              <span>{car.fuelEconomy.city}</span>
            </SpecItem>
            <SpecItem>
              <span>Highway</span>
              <span>{car.fuelEconomy.highway}</span>
            </SpecItem>
            <SpecItem>
              <span>Combined</span>
              <span>{car.fuelEconomy.combined}</span>
            </SpecItem>
          </SpecList>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Safety Rating</DetailTitle>
          <SpecList>
            <SpecItem>
              <span>Overall Rating</span>
              <span>{car.safetyRating.overallRating}</span>
            </SpecItem>
            <SpecItem>
              <span>Crash Test</span>
              <span>{car.safetyRating.crashTest}</span>
            </SpecItem>
            <SpecItem>
              <span>Rollover Rating</span>
              <span>{car.safetyRating.rolloverRating}</span>
            </SpecItem>
          </SpecList>
          <DetailTitle style={{ marginTop: '1rem' }}>Safety Features</DetailTitle>
          <SpecList>
            {car.safetyRating.safetyFeatures.map((feature, index) => (
              <SpecItem key={index}>{feature}</SpecItem>
            ))}
          </SpecList>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Comfort & Convenience</DetailTitle>
          <SpecList>
            <SpecItem>
              <span>Seating Capacity</span>
              <span>{car.comfort.seatingCapacity}</span>
            </SpecItem>
            <SpecItem>
              <span>Seat Material</span>
              <span>{car.comfort.seatMaterial}</span>
            </SpecItem>
            <SpecItem>
              <span>Front Seats</span>
              <span>{car.comfort.frontSeats}</span>
            </SpecItem>
            <SpecItem>
              <span>Rear Seats</span>
              <span>{car.comfort.rearSeats}</span>
            </SpecItem>
            <SpecItem>
              <span>Climate Control</span>
              <span>{car.comfort.climate}</span>
            </SpecItem>
          </SpecList>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Key Features</DetailTitle>
          <SpecList>
            {car.features.map((feature, index) => (
              <SpecItem key={index}>{feature}</SpecItem>
            ))}
          </SpecList>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Best For</DetailTitle>
          <div style={{ textAlign: 'center' }}>
            {car.bestFor.map((tag, index) => (
              <BestForTag key={index}>{tag}</BestForTag>
            ))}
          </div>
        </DetailCard>

        <DetailCard>
          <DetailTitle>Specifications</DetailTitle>
          <SpecList>
            <SpecItem>
              <span>Length</span>
              <span>{car.specifications.length}</span>
            </SpecItem>
            <SpecItem>
              <span>Width</span>
              <span>{car.specifications.width}</span>
            </SpecItem>
            <SpecItem>
              <span>Height</span>
              <span>{car.specifications.height}</span>
            </SpecItem>
            <SpecItem>
              <span>Weight</span>
              <span>{car.specifications.weight}</span>
            </SpecItem>
          </SpecList>
        </DetailCard>
      </DetailsGrid>
    </Container>
  );
}

export default CarDetails; 