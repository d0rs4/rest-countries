import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/CountryDetails.css";
import { IonIcon } from "@ionic/react";
import { arrowBackOutline } from "ionicons/icons";

function CountryDetails() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `https://restcountries.com/v3.1/name/${name}`
      );
      const countryData = response.data[0];
      const countryInfo = {
        flag: countryData.flags.svg,
        name: countryData.name.common,
        nativeName: countryData.name.nativeName?.["en"],
        population: countryData.population.toLocaleString(),
        region: countryData.region,
        subregion: countryData.subregion,
        capital: countryData.capital?.[0],
        topLevelDomain: countryData.tld?.[0],
        currencies: Object.values(countryData.currencies)
          .map((currency) => currency.name)
          .join(", "),
        languages: Object.values(countryData.languages)
          .map((language) => language.name)
          .join(", "),
        borders: countryData.borders,
      };
      setCountry(countryInfo);

      if (countryData.borders.length) {
        const borderNames = await Promise.all(
          countryData.borders.map(async (border) => {
            const borderResponse = await axios.get(
              `https://restcountries.com/v3.1/alpha/${border}`
            );
            return borderResponse.data[0].name.common;
          })
        );
        setBorderCountries(borderNames);
      }
    };
    fetchData();
  }, [name]);

  if (!country) {
    return <div>Loading...</div>;
  }
  console.log(borderCountries);
  return (
    <div className="detail-page">
      <div className="detail mt-n">
        <div className="ptb-50">
          <Link to="/">
            <button type="button" className="btn">
              <IonIcon icon={arrowBackOutline} />
              <span> Back</span>
            </button>
          </Link>
        </div>
        <div className="detail-wrapper">
          <div>
            <img src={country.flag} alt={`${country.name} flag`} />
          </div>
          <div className="detail-text">
            <h1>{country.name}</h1>
            <div className="detail-info">
              <div>
                <div className="pb-5">
                  <strong>Native Name:</strong> {country.nativeName}
                </div>
                <div className="pb-5">
                  <strong>Population:</strong> {country.population}
                </div>
                <div className="pb-5">
                  <strong>Region:</strong> {country.region}
                </div>
                <div className="pb-5">
                  <strong>Sub Region:</strong> {country.subregion}
                </div>
                <div className="pb-5">
                  <strong>Capital:</strong> {country.capital}
                </div>
              </div>
              <div>
                <div className="pb-5">
                  <strong>Top Level Domain:</strong> {country.topLevelDomain}
                </div>
                <div className="pb-5">
                  <strong>Currencies:</strong> {country.currencies}
                </div>
                <div className="pb-5">
                  <strong>Languages:</strong> {country.languages}
                </div>
              </div>
            </div>
            <div>
              <strong>Border countries:</strong>{" "}
              {borderCountries.map((border) => (
                <Link to={`/countries/${border}`} key={border}>
                  <button type="button">{border}</button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CountryDetails;
