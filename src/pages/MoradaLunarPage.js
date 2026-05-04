import React from 'react';
import { Header, Footer } from '../components/layout';
import { Hero, Sections } from '../components/ui';
import TransitionDivider from '../components/ui/TransitionDivider/TransitionDivider';
import './MoradaLunarPage.css';

const MoradaLunarPage = () => {
  return (
    <div className="morada-lunar-page">
      <Header />
      <main className="morada-lunar-page__main">
        <Hero />
        <TransitionDivider />
        <Sections />
      </main>
      <Footer />
    </div>
  );
};

export default MoradaLunarPage;
