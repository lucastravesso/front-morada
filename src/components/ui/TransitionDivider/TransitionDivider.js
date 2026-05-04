import React from 'react';
import './TransitionDivider.css';

const TransitionDivider = () => {
  return (
    <div className="transition-divider">
      <div className="transition-divider__container">
        <div className="transition-divider__pattern">
          <div className="transition-divider__circle transition-divider__circle--1"></div>
          <div className="transition-divider__circle transition-divider__circle--2"></div>
          <div className="transition-divider__circle transition-divider__circle--3"></div>
          <div className="transition-divider__circle transition-divider__circle--4"></div>
          <div className="transition-divider__circle transition-divider__circle--5"></div>
          <div className="transition-divider__circle transition-divider__circle--6"></div>
        </div>
        
        <div className="transition-divider__waves">
          <svg className="transition-divider__wave transition-divider__wave--1" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,56 C150,100 350,0 600,56 C850,112 1050,0 1200,56 L1200,120 L0,120 Z" fill="rgba(139, 92, 246, 0.05)"></path>
          </svg>
          <svg className="transition-divider__wave transition-divider__wave--2" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,56 C200,20 400,100 600,56 C800,12 1000,100 1200,56 L1200,120 L0,120 Z" fill="rgba(139, 92, 246, 0.08)"></path>
          </svg>
          <svg className="transition-divider__wave transition-divider__wave--3" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,56 C300,120 500,0 600,56 C700,112 900,0 1200,56 L1200,120 L0,120 Z" fill="rgba(139, 92, 246, 0.03)"></path>
          </svg>
        </div>
        
        <div className="transition-divider__dots">
          <div className="transition-divider__dot transition-divider__dot--1"></div>
          <div className="transition-divider__dot transition-divider__dot--2"></div>
          <div className="transition-divider__dot transition-divider__dot--3"></div>
          <div className="transition-divider__dot transition-divider__dot--4"></div>
          <div className="transition-divider__dot transition-divider__dot--5"></div>
          <div className="transition-divider__dot transition-divider__dot--6"></div>
          <div className="transition-divider__dot transition-divider__dot--7"></div>
          <div className="transition-divider__dot transition-divider__dot--8"></div>
        </div>
        
        <div className="transition-divider__line">
          <div className="transition-divider__line-segment"></div>
          <div className="transition-divider__line-segment"></div>
          <div className="transition-divider__line-segment"></div>
        </div>
      </div>
    </div>
  );
};

export default TransitionDivider;
