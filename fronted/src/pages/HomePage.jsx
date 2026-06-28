import React from 'react';

// Import all the components
import Header from '../components/Header';
import Hero from '../components/Hero';
import TrendingProducts from '../components/TrendingProducts';
import Services from '../components/Services';
import Reviews from '../components/Reviews';
import Footer from '../components/Footer';

function HomePage() {
  return (
    // <> is a "fragment" to wrap all the components
    <>
      <Header />
      <Hero />
      <TrendingProducts />
      <Services />
      <Reviews />
      <Footer />
    </>
  );
}

export default HomePage;