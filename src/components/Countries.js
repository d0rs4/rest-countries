import React, { useState, useEffect } from "react";
import axios from "axios";
import CountryCard from "./CountryCard";
import "../styles/Countries.css";

function Countries() {
  const [countries, setCountries] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://restcountries.com/v3.1/all");
      const countryData = response.data;
      const countryInfo = countryData.map((country) => ({
        name: country.name.common,
        population: country.population,
        region: country.region,
        capital: country.capital?.[0],
        flag: country.flags.svg,
      }));
      setCountries(countryInfo);
    };

    fetchData();
  }, []);

  const handleSearchInput = (event) => {
    setSearchInput(event.target.value);
  };

  const handleRegionChange = (event) => {
    setSelectedRegion(event.target.value);
  };

  const filteredCountries = countries.filter(
    (country) =>
      (selectedRegion === "All" || country.region === selectedRegion) &&
      country.name
        .toLowerCase()
        .split(" ")
        .some((word) => word.startsWith(searchInput.toLowerCase()))
  );

  const regions = Array.from(
    new Set(countries.map((country) => country.region))
  );
  const sortedRegions = [...regions].sort();
  return (
    <div className="mt-n homepage-item">
      <div className="p-10">
        <div className="filters ptb-50">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Search for a country"
              value={searchInput}
              onChange={handleSearchInput}
            />
          </div>
          <div>
            <select value={selectedRegion} onChange={handleRegionChange}>
              <option value="All">All Regions</option>
              {sortedRegions.map((region, index) => (
                <option key={index} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="cards">
          {filteredCountries.map((country, index) => (
            <div key={index} className="card">
              <CountryCard country={country} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Countries;
