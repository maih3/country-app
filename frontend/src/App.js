import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import SearchInput from './components/SearchInput';
import CountryList from './components/CountryList';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCountries = useCallback(async (search = '') => {
    setLoading(true);
    try {
      const url = search
        ? `/api/countries?search=${encodeURIComponent(search)}`
        : '/api/countries';
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch countries');
      }
      
      const data = await response.json();
      setCountries(data);
    } catch (error) {
      console.error('Error fetching countries:', error);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchCountries();
  }, [fetchCountries]);

  // Search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchCountries(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, fetchCountries]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌍 Country Search</h1>
        <p className="App-subtitle">Search through 31 countries</p>
      </header>
      
      <main className="App-main">
        <SearchInput 
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search countries..."
        />
        
        {loading && (
          <div className="Loading">Loading...</div>
        )}
        
        <CountryList countries={countries} searchTerm={searchTerm} />
      </main>
    </div>
  );
}

export default App;

