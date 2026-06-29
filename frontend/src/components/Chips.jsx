import { useState } from 'react';
import './Chips.css';

const categories = [
  'Hammasi',
  'Musiqa',
  'Murabbo',
  'Video O\'yinlar',
  'Hozir efirda',
  'Rep',
  'Futbol',
  'Harakat va sarguzasht',
  'Yaqinda nashr etilgan',
  'Ko\'rilgan',
  'Siz uchun yangi'
];

export default function Chips({ activeCategory, onCategoryChange }) {
  return (
    <div className="chips-container">
      <div className="chips-wrapper">
        {categories.map((category) => (
          <button
            key={category}
            className={`chip ${activeCategory === category ? 'chip--active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
