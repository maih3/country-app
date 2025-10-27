import React from 'react';
import './SearchInput.css';

function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="SearchInput-container">
      <input
        type="text"
        className="SearchInput"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoFocus
      />
      <span className="SearchInput-icon">🔍</span>
    </div>
  );
}

export default SearchInput;

