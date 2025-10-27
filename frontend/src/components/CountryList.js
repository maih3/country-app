import React from 'react';
import './CountryList.css';

function CountryList({ countries, searchTerm }) {
  const highlightMatch = (country) => {
    if (!searchTerm) return country;
    
    const index = country.toLowerCase().indexOf(searchTerm.toLowerCase());
    if (index === -1) return country;
    
    const before = country.substring(0, index);
    const match = country.substring(index, index + searchTerm.length);
    const after = country.substring(index + searchTerm.length);
    
    return (
      <>
        {before}
        <span className="highlight">{match}</span>
        {after}
      </>
    );
  };

  if (countries.length === 0 && !searchTerm) {
    return (
      <div className="Empty-state">
        <p>No countries found</p>
      </div>
    );
  }

  if (countries.length === 0 && searchTerm) {
    return (
      <div className="Empty-state">
        <p>No countries match "{searchTerm}"</p>
      </div>
    );
  }

  return (
    <div className="CountryList">
      <div className="CountryList-header">
        <p className="CountryList-count">
          {countries.length} {countries.length === 1 ? 'country' : 'countries'} found
        </p>
      </div>
      <ul className="CountryList-items">
        {countries.map((country, index) => (
          <li key={index} className="CountryList-item">
            {highlightMatch(country)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CountryList;

