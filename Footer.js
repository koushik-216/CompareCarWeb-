import React from 'react';
import styled from 'styled-components';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const FooterContainer = styled.footer`
  background-color: #0B4C5F;
  color: #ffffff;
  padding: 3rem 2rem;
  width: 100%;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: #ffffff;
    font-size: 1.2rem;
    margin-bottom: 1.5rem;
    font-weight: 600;
  }

  p {
    color: #B8D4E3;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  a {
    color: #ffffff;
    font-size: 1.5rem;
    transition: color 0.2s ease;

    &:hover {
      color: #E74C3C;
    }
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;

  li {
    margin-bottom: 0.8rem;

    a {
      color: #B8D4E3;
      text-decoration: none;
      transition: color 0.2s ease;

      &:hover {
        color: #ffffff;
      }
    }
  }
`;

const BottomBar = styled.div`
  max-width: 1200px;
  margin: 2rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #B8D4E3;
  font-size: 0.9rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
`;

const FooterNav = styled.nav`
  display: flex;
  gap: 1.5rem;

  a {
    color: #B8D4E3;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #ffffff;
    }
  }

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>CompareWheels</h3>
          <p>Your ultimate destination for comparing cars and making informed decisions about your next vehicle purchase.</p>
          <SocialLinks>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube />
            </a>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <h3>Quick Links</h3>
          <FooterLinks>
            <li><a href="/">Home</a></li>
            <li><a href="/browse">Browse Cars</a></li>
            <li><a href="/compare">Compare</a></li>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <h3>Car Categories</h3>
          <FooterLinks>
            <li><a href="/category/sedans">Sedans</a></li>
            <li><a href="/category/suvs">SUVs</a></li>
            <li><a href="/category/coupes">Coupes</a></li>
            <li><a href="/category/wagons">Wagons</a></li>
          </FooterLinks>
        </FooterSection>

        <FooterSection>
          <h3>Contact Us</h3>
          <p>Car Lounge216<br />Automobile City, AC 12345</p>
          <p>Phone:888-888-8888<br />Email: info@CompareWheels.com</p>
        </FooterSection>
      </FooterContent>

      <BottomBar>
        <div>© 2025 CompareWheels. All rights reserved.</div>
        <FooterNav>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms of Use</a>
          <a href="/sitemap">Sitemap</a>
        </FooterNav>
      </BottomBar>
    </FooterContainer>
  );
};

export default Footer; 