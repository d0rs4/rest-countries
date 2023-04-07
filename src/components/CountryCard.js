import React from "react";
import { Link } from "react-router-dom";
import "../styles/CountryCard.css";

function CountryCard({ country }) {
  return (
    <Link to={`/countries/${country.name}`} className="card">
      <div className="card-wrapper">
        <div className="iimg">
          <img src={country.flag} alt={`${country.name} flag`} />
        </div>
        <div className="text">
          <div className="bold-text pb-15">{country.name}</div>
          <div className="pb-5">
            <span className="semi-bold-text">Population:</span>
            {country.population}
          </div>
          <div className="pb-5">
            <span className="semi-bold-text">Region:</span> {country.region}
          </div>
          <div>
            <span className="semi-bold-text">Capital:</span> {country.capital}
          </div>
        </div>
      </div>
    </Link>
  );
}
export default CountryCard;
